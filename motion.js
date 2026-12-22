/* CARGO EXPRESS — motion FX layer: terminal dust, comic focus lines, speed lines and the port-to-rail premiere */
(() => {
  const clamp = (n, a = 0, b = 1) => Math.max(a, Math.min(b, n));
  const smooth = n => { n = clamp(n); return n * n * (3 - 2 * n); };
  const glide = n => 1 - Math.pow(1 - clamp(n), 4);
  const NS = 'http://www.w3.org/2000/svg';
  const el = (tag, attrs = {}) => {
    const node = document.createElementNS(NS, tag);
    for (const k in attrs) node.setAttribute(k, attrs[k]);
    return node;
  };
  function prng(seed) {
    let s = seed >>> 0;
    return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  }

  /* ---------- warm golden-hour dust motes drifting off the terminal ---------- */
  function createDrift(canvas) {
    if (!canvas) return { resize() {}, setPaused() {}, burst() {} };
    const ctx = canvas.getContext('2d');
    const colors = ['#ffd27a', '#f7b267', '#fff2dc', '#f2b33d', '#ffe6b8'];
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0, h = 0, dpr = 1, motes = [], raf = 0, last = 0, paused = false;
    const rand = (a, b) => a + Math.random() * (b - a);
    const target = () => (w < 700 ? 8 : 14);
    function make(initial = false, temp = false) {
      const s = rand(1.3, 3.6);
      return {
        x: initial ? rand(0, w) : rand(-60, w * .7),
        y: initial ? rand(0, h) : rand(h * .3, h + 40),
        s, vx: rand(10, 30) * (s / 2.4), vy: rand(-16, -4) * (s / 2.4),
        sway: rand(.4, .9), swayAmp: rand(8, 26), ph: rand(0, 6.28),
        a: rand(.18, .62), c: colors[Math.floor(rand(0, colors.length))], temp
      };
    }
    function reset() { motes = Array.from({ length: target() }, () => make(true)); }
    function resize() {
      dpr = Math.min(1.5, window.devicePixelRatio || 1);
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!motes.length) reset();
      else {
        const n = target();
        while (motes.length < n) motes.push(make(true));
        if (motes.length > n + 4) motes = motes.slice(-(n + 4));
      }
    }
    function draw(m, t) {
      const x = m.x, y = m.y + Math.sin(t * .001 * m.sway + m.ph) * m.swayAmp;
      ctx.globalAlpha = m.a * .28;
      ctx.fillStyle = m.c;
      ctx.beginPath();
      ctx.arc(x, y, m.s * 2.4, 0, 6.2832);
      ctx.fill();
      ctx.globalAlpha = m.a;
      ctx.beginPath();
      ctx.arc(x, y, m.s, 0, 6.2832);
      ctx.fill();
    }
    function tick(t) {
      if (paused || reduced || document.hidden) { raf = 0; return; }
      if (!last) last = t;
      const dt = Math.min(.05, (t - last) / 1000);
      last = t;
      ctx.clearRect(0, 0, w, h);
      for (let i = motes.length - 1; i >= 0; i--) {
        const m = motes[i];
        m.y += m.vy * dt;
        m.x += (m.vx + Math.sin(t * .001 * m.sway + m.ph) * 10) * dt;
        if (m.y < -50 || m.x > w + 90 || m.x < -90) {
          if (m.temp) { motes.splice(i, 1); continue; }
          Object.assign(m, make(false));
        }
        draw(m, t);
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(tick);
    }
    function start() {
      if (reduced || paused || raf || document.hidden) return;
      last = 0; raf = requestAnimationFrame(tick);
    }
    function setPaused(v) {
      paused = v;
      if (paused) {
        if (raf) cancelAnimationFrame(raf);
        raf = 0; ctx.clearRect(0, 0, w, h);
      } else start();
    }
    function burst() {
      if (reduced) return;
      for (let i = 0; i < 16; i++) {
        const m = make(true, true);
        m.x = rand(w * .55, w + 80);
        m.y = rand(0, h);
        m.vx = rand(-560, -280); m.vy = rand(-36, 36);
        m.s = rand(1.8, 4.6); m.a = rand(.25, .68);
        motes.push(m);
      }
      start();
    }
    document.addEventListener('visibilitychange', () => { if (!document.hidden && !paused) start(); });
    resize(); reset(); start();
    return { resize, setPaused, burst };
  }

  /* ---------- comic focus lines (radial) ---------- */
  function drawBurst(host, { count = 48, cx = .5, cy = .46, seed = 11, opacity = .28 } = {}) {
    if (!host) return;
    host.innerHTML = '';
    const rnd = prng(seed);
    const svg = el('svg', { viewBox: '0 0 1000 620', preserveAspectRatio: 'none', 'aria-hidden': 'true' });
    const px = cx * 1000, py = cy * 620;
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 + rnd() * .09;
      const inner = 170 + rnd() * 230;
      const outer = 1250;
      const spread = .007 + rnd() * .03;
      const p1 = [px + Math.cos(a - spread) * outer, py + Math.sin(a - spread) * outer];
      const p2 = [px + Math.cos(a + spread) * outer, py + Math.sin(a + spread) * outer];
      const p3 = [px + Math.cos(a) * inner, py + Math.sin(a) * inner];
      const poly = el('polygon', {
        points: `${p1[0].toFixed(0)},${p1[1].toFixed(0)} ${p2[0].toFixed(0)},${p2[1].toFixed(0)} ${p3[0].toFixed(0)},${p3[1].toFixed(0)}`,
        fill: 'currentColor',
        opacity: (opacity * (.35 + rnd() * .9)).toFixed(2)
      });
      svg.appendChild(poly);
    }
    host.appendChild(svg);
  }

  /* ---------- diagonal speed streaks ---------- */
  function drawStreaks(host, { count = 18, seed = 5 } = {}) {
    if (!host) return;
    host.innerHTML = '';
    const rnd = prng(seed);
    const svg = el('svg', { viewBox: '0 0 1600 900', preserveAspectRatio: 'none', 'aria-hidden': 'true' });
    for (let i = 0; i < count; i++) {
      const y = rnd() * 980 - 40;
      const len = 260 + rnd() * 720;
      const x = -200 + rnd() * 1300;
      const line = el('line', {
        x1: x.toFixed(0), y1: y.toFixed(0), x2: (x + len).toFixed(0), y2: (y + len * .09).toFixed(0),
        stroke: 'currentColor', 'stroke-width': (2 + rnd() * 8).toFixed(1),
        'stroke-linecap': 'round', opacity: (.12 + rnd() * .3).toFixed(2)
      });
      svg.appendChild(line);
    }
    host.appendChild(svg);
  }

  /* ---------- premiere : container terminal -> departing freight express ---------- */
  function createPremiere(root) {
    if (!root) return { paint() {}, reset() {} };
    const layers = {
      sky: root.querySelector('.pr-sky'),
      bridge: root.querySelector('.pr-bridge'),
      train: root.querySelector('.pr-train'),
      fore: root.querySelector('.pr-fore'),
      back: root.querySelector('.pr-streaks-back'),
      front: root.querySelector('.pr-streaks-front')
    };
    const bars = [...root.querySelectorAll('.pr-bar')];
    const hud = [...root.querySelectorAll('.pr-hud, .pr-caption')];
    const title = root.querySelector('.pr-title');
    const stamp = root.querySelector('.pr-stamp');
    const wipes = [...root.querySelectorAll('.pr-wipe i')];
    const flash = root.querySelector('.pr-flash');

    const pan = (node, xvw, ypx = 0) => {
      if (node) node.style.transform = `translate3d(${xvw.toFixed(3)}vw,${ypx.toFixed(2)}px,0)`;
    };

    function paint(f) {
      f = clamp(f);
      const e = smooth(clamp((f - .02) / .9));
      /* sky : gentle push-in, transform only */
      if (layers.sky) layers.sky.style.transform = `translate3d(0,0,0) scale(${(1.07 - .07 * e).toFixed(4)})`;
      /* parallax layers (all transform-only) */
      pan(layers.bridge, 26 - 52 * e);
      pan(layers.back, 32 - 70 * e);
      pan(layers.fore, 48 - 96 * e);
      /* express locomotive : snappy pass from right to left */
      const t = clamp((f - .015) / .86);
      const te = t * .8 + t * t * .2;
      const trainX = 72 - 177 * te;
      const bounce = Math.sin(f * 95) * 1.4 * (1 - e * .35);
      pan(layers.train, trainX, bounce);
      pan(layers.front, 50 - 100 * e);
      /* letterbox bars slide in */
      const bar = smooth(clamp(f / .06));
      bars.forEach((b, i) => { b.style.transform = `translate3d(0,${((i ? 1 : -1) * (1 - bar) * 101).toFixed(2)}%,0)`; });
      /* HUD */
      const hudIn = smooth(clamp((f - .03) / .06));
      const hudOut = 1 - smooth(clamp((f - .79) / .06));
      const hudOpacity = (hudIn * hudOut).toFixed(3);
      for (const h of hud) h.style.opacity = hudOpacity;
      /* title impact */
      const u = glide((f - .60) / .12);
      title.style.opacity = clamp((f - .60) / .08).toFixed(3);
      title.style.transform = `translate3d(${((1 - u) * -5).toFixed(2)}vw,0,0) scale(${(1.08 - .08 * u).toFixed(3)})`;
      const su = clamp((f - .735) / .045);
      stamp.style.opacity = su.toFixed(2);
      stamp.style.transform = `rotate(-9deg) scale(${(2.2 - 1.2 * glide((f - .735) / .08)).toFixed(3)})`;
      /* impact flash */
      flash.style.opacity = (Math.max(0, 1 - Math.abs(f - .625) / .045) * .82).toFixed(3);
      /* final panel wipe to navy */
      const starts = [.83, .85, .87];
      wipes.forEach((w, i) => {
        const p = glide((f - starts[i]) / (1 - starts[i]));
        w.style.transform = `translate3d(${((1 - p) * 118).toFixed(2)}vw,0,0) skewX(-11deg)`;
      });
    }
    return { paint, reset() { paint(0); } };
  }

  /* ---------- boot ---------- */
  const drift = createDrift(document.getElementById('drift'));
  const premiereRoot = document.getElementById('premiere');
  const premiere = createPremiere(premiereRoot);
  if (premiereRoot) premiere.reset();

  /* prepare static decorative SVG layers */
  drawBurst(document.querySelector('.intro-lines'), { count: 52, cx: .5, cy: .48, seed: 9, opacity: .3 });
  drawBurst(document.querySelector('.slash-lines'), { count: 36, cx: 1.08, cy: .42, seed: 31, opacity: .4 });
  drawStreaks(document.querySelector('.hero-speed'), { count: 14, seed: 3 });

  /* subtle pointer parallax on the hero scene, rAF-throttled */
  const world = document.getElementById('world');
  if (world && matchMedia('(pointer:fine)').matches) {
    let px = '', py = '', queued = false;
    const apply = () => {
      queued = false;
      world.style.setProperty('--px', px);
      world.style.setProperty('--py', py);
    };
    addEventListener('pointermove', ev => {
      if (document.body.classList.contains('is-paused') || document.body.dataset.view !== '0') return;
      const x = ev.clientX / innerWidth - .5, y = ev.clientY / innerHeight - .5;
      px = (x * -16).toFixed(1) + 'px';
      py = (y * -10).toFixed(1) + 'px';
      if (!queued) { queued = true; requestAnimationFrame(apply); }
    }, { passive: true });
  }

  window.FX = { drift, premiere, clamp, smooth, glide, reduced: matchMedia('(prefers-reduced-motion: reduce)').matches };
})();
