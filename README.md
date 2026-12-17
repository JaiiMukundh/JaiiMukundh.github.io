# Jaii Mukundh A. · Portfolio

Personal portfolio site for Jaii Mukundh A., focused on backend and full-stack software, cloud infrastructure, applied ML, and IEEE AIEI 2027 research.

**Live:** https://jaiimukundh.github.io/

## Architecture & Build

Static GitHub Pages deployment from `index.html`, `styles.css`, `sections.css`, self-hosted SIL OFL-1.1 variable fonts in `fonts/`, and the bundled WebGL + motion engine `harbor.bundle.js`.

Source modules live in `src/`:
- `src/harbor/`: Procedural HDR/PMREM lighting (`env.js`), ACES + bloom post-processing (`post.js`), curved lofted ship (`ship.js`), instanced corrugated containers (`containers.js`), 8-wave Gerstner GLSL ocean & bow spray (`sea.js`), instanced lattice cranes & terminal (`terminal.js`), scenario state machine (`scenarios.js`), adaptive quality governor (`perf.js`), and `HarborEngine.js`.
- `src/motion/`: Lenis + GSAP ScrollTrigger sync (`lenisScroll.js`), spatial navigation & depth rail (`navigation.js`), opening crossing & SVG wordmark choreography (`heroMotion.js`), project selection and benchmarks (`projects.js`), IEEE AIEI 2027 research lab & 7-page folio reader (`research.js`), toolkit filters (`toolkit.js`), and contact controls (`closing.js`).

To rebuild `harbor.bundle.js` after editing `src/`:

```bash
npm install --no-save --no-package-lock three@0.187.0 gsap lenis esbuild
npx esbuild src/main.js --bundle --minify --target=es2022 --outfile=harbor.bundle.js
```

## Local preview

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Opening scene

The SVG wordmark in index.html uses individually drawn letters. The title motion and section choreography live in src/motion/textMotion.js. The sky and deck lighting in src/harbor/blueHour.js change with the approach. Explore cargo lifts five top-tier instances out of the ship with src/harbor/cargo.js. Each uses the regular project link for selection and history.

The HTTP build loads individual material maps and the HDR environment. Direct file opening uses assets/offline.js to avoid local texture access restrictions. Run `python3 assets/pack.py` after replacing any of the JPG or HDR assets. The WebP stills cover devices without WebGL.


## Projects and experience

The camera transition in `src/harbor/threshold.js` replaces one deck instance with an articulated container. Its hinges, bars, seals and interior fittings are grouped by material. The renderer skips frames when the harbor leaves the viewport or the tab is hidden.

The five project articles in `index.html` have permanent anchors from `#case-01` through `#case-05`. `src/motion/projects.js` adds the project index and local interactions. The forecast comparison and deployment readings use recorded results. The example sentence, booking and invoice controls demonstrate behavior locally.

The SVG in `src/motion/route.js` uses the [DataMeet India composite boundary](https://github.com/datameet/maps/tree/master/Country) (CC0), simplified to 0.026 degrees in `src/motion/india.js`. Both city coordinates and the boundary use the same projection. The curved line links the two work locations and does not represent a road route.

The contact section has a static CSS background. Its script handles email copying and the year. Only the harbor needs WebGL.

For browser checks, open the site over HTTP and directly from disk. Test the cargo links, project controls, map zoom, paper reader, toolkit filters and copy button. Check mobile widths, reduced motion and disabled WebGL.
