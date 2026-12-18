import { build, context } from 'esbuild';
import { statSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(__dirname, '..');
const args = new Set(process.argv.slice(2));
const shouldMinify = args.has('--minify');
const shouldWatch = args.has('--watch');

const options = {
  entryPoints: [resolve(__dirname, 'main.js')],
  outfile: resolve(__dirname, 'lab.bundle.js'),
  bundle: true,
  format: 'iife',
  platform: 'browser',
  target: ['es2020'],
  minify: shouldMinify,
  sourcemap: false,
  logLevel: 'info',
  nodePaths: [resolve(repoRoot, 'node_modules')],
  banner: {
    js: '/* Maritime Asset Lab — standalone showcase bundle (does not touch main app) */',
  },
};

if (shouldWatch) {
  const ctx = await context(options);
  await ctx.watch();
  console.log('Watching asset-lab/ for changes...');
} else {
  const result = await build(options);
  if (result.errors.length > 0) {
    process.exit(1);
  }
  const bytes = statSync(options.outfile).size;
  const kb = (bytes / 1024).toFixed(1);
  console.log(`Built asset-lab/lab.bundle.js (${kb} KB, minify=${shouldMinify})`);
}
