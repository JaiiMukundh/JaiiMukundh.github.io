/* CARGO EXPRESS — chapter state machine, gesture navigation, transitions and demos */
const $ = s => document.querySelector(s);
const sections = [...document.querySelectorAll('main > section')];
const body = document.body, dialog = $('dialog'), pause = $('#pause'), step = $('#step'), sample = $('#sample');
const intro = $('#intro'), gate = $('#slashgate'), premiere = $('#premiere');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let paused = reduced.matches, view = 0, current = 0, page = 1, frame = 0;
let last = 0, run = null;

const chapters = [
  { name: 'Home', code: '00', stamp: 'ORIGIN', stampNote: 'PORT TERMINAL', note: 'Loaded at the port terminal — where every shipment begins.' },
  { name: 'Research', code: '01', stamp: 'APPROVED', stampNote: 'IEEE AIEI 2027', note: 'How small language models turn supply-chain news into structured events.' },
  { name: 'Projects', code: '02', stamp: 'DISPATCHED', stampNote: 'CARGO MANIFEST', note: 'Four systems for extracting events, serving predictions, booking seats and auditing freight.' },
  { name: 'About', code: '03', stamp: 'VERIFIED', stampNote: 'FORMCEPT · 2026', note: 'My work at FORMCEPT and what I study at Manipal and IIT Madras.' },
  { name: 'Contact', code: '04', stamp: 'DELIVERED', stampNote: 'FINAL DESTINATION', note: 'Email, GitHub and LinkedIn — final delivery.' }
];
const labels = ['Next stop · Research', 'Next stop · Projects', 'Next stop · About', 'Next stop · Contact', 'Back to terminal'];
const clamp = n => Math.max(0, Math.min(1, n));
const smooth = n => { n = clamp(n); return n * n * (3 - 2 * n); };
const glide = n => 1 - Math.pow(1 - clamp(n), 4);

function animate(target, from, duration = 520) {
  if (!paused && target && target.animate) target.animate([from, { opacity: 1 }], { duration, easing: 'cubic-bezier(.19,.75,.2,1)' });
}

/* ---------- chapter surfaces ---------- */
function resetSection(s) {
  s.style.cssText = '';
  s.querySelectorAll(':scope > .copy, :scope > .art').forEach(el => { el.style.cssText = ''; });
}
function resetIntroStyles() {
  intro.querySelectorAll('.intro-num,.intro-sun,.intro-stamp,.intro-route,.intro-meta,.intro-copy > *').forEach(el => { el.style.cssText = ''; });
}
function fillIntro(i) {
  const c = chapters[i];
  intro.dataset.i = i;
  intro.querySelector('.intro-copy small').innerHTML = 'CARGO EXPRESS <span>·</span> CHAPTER ' + c.code + ' / 04';
  intro.querySelector('.intro-copy h2').textContent = c.name;
  intro.querySelector('.intro-copy p').textContent = c.note;
  intro.querySelector('.intro-num').textContent = c.code;
  const stamp = intro.querySelector('.intro-stamp');
  stamp.querySelector('b').textContent = c.stamp;
  stamp.querySelector('span').textContent = c.stampNote;
  intro.querySelector('.intro-route').innerHTML = chapters.map((ch, n) =>
    '<span' + (n === i ? ' class="on"' : '') + '><i></i><small>' + ch.code + '</small>' + ch.name + '</span>'
  ).join('');
}
const introEls = {
  sun: intro.querySelector('.intro-sun'),
  num: intro.querySelector('.intro-num'),
  small: intro.querySelector('.intro-copy small'),
  h2: intro.querySelector('.intro-copy h2'),
  p: intro.querySelector('.intro-copy p'),
  stamp: intro.querySelector('.intro-stamp'),
  route: intro.querySelector('.intro-route'),
  meta: intro.querySelector('.intro-meta')
};

/* ---------- motion / pause ---------- */
function motion() {
  pause.textContent = paused ? '▶ Play' : 'Ⅱ Pause';
  pause.setAttribute('aria-label', paused ? 'Play motion' : 'Pause motion');
  pause.title = 'Pause or resume the journey and ambient motion';
  body.classList.toggle('is-paused', paused);
}
pause.onclick = () => {
  paused = !paused;
  if (paused) { if (run) run.frozen = true; }
  else if (run) { run.frozen = false; run.stamp = performance.now(); }
  FX.drift.setPaused(paused);
  motion();
};

/* ---------- navigation ---------- */
function label(text, arrow = '↓') {
  if (step.dataset.label === text) return;
  step.dataset.label = text;
  step.innerHTML = '<span>' + arrow + '</span><small>' + text + '</small>';
}
function select(i) {
  view = i;
  body.dataset.view = i;
  document.querySelectorAll('nav button').forEach((b, n) => n === i ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'));
  $('#num').textContent = '0' + (i + 1) + ' / 05';
}
function cancelRun() {
  run = null;
  gate.hidden = true; gate.style.cssText = '';
  premiere.hidden = true;
  intro.hidden = true; intro.style.cssText = '';
  resetIntroStyles();
  body.dataset.phase = 'idle';
}
function go(i, fromNav = false) {
  if (dialog.open || i < 0 || i > 4) return;
  if (run && !fromNav) return;
  if (!run && view === i) return;
  if (paused || reduced.matches) { cancelRun(); rest(i); return; }
  if (run && fromNav) {
    cancelRun();
    sections.forEach((s, n) => { resetSection(s); s.hidden = n !== view; s.inert = true; });
  }
  const special = view === 0 && i === 1;
  const legs = [];
  if (special) legs.push(['premiere', 3450]);
  else legs.push(['slash', 520]);
  legs.push(['intro', special ? 1650 : 1500]);
  legs.push(['reveal', 780]);
  run = { i, legs, elapsed: 0, stamp: performance.now(), frozen: false, entered: false };
  step.disabled = true;
  sections.forEach(s => { s.inert = true; });
}
document.querySelectorAll('[data-to]').forEach(b => { b.onclick = () => go(+b.dataset.to, true); });
function advance() { go((view + 1) % 5); }
step.onclick = advance;

/* ---------- transition painting ---------- */
function paintGateIn(f) {
  const a = smooth(clamp(f / .55)), b = smooth(clamp((f - .1) / .58)), c = smooth(clamp((f - .18) / .6));
  gate.querySelector('.spa').style.transform = 'translate3d(' + ((1 - a) * 118).toFixed(2) + 'vw,0,0) skewX(-9deg)';
  gate.querySelector('.spb').style.transform = 'translate3d(' + (-(1 - b) * 118).toFixed(2) + 'vw,0,0) skewX(-9deg)';
  gate.querySelector('.spc').style.transform = 'translate3d(' + ((1 - c) * 118).toFixed(2) + 'vw,0,0) skewX(-9deg)';
  const lines = gate.querySelector('.slash-lines');
  lines.style.opacity = (.3 + .7 * smooth(f)).toFixed(2);
  const jump = clamp((f - .48) / .36);
  const code = gate.querySelector('.slash-code');
  code.style.opacity = smooth(jump).toFixed(2);
  code.style.transform = 'translate(-50%,-50%) scale(' + (.86 + .14 * glide(jump)).toFixed(3) + ') rotate(' + ((1 - jump) * -4).toFixed(2) + 'deg)';
  code.querySelector('strong').style.transform = 'translateY(' + ((1 - glide(jump)) * 30).toFixed(1) + 'px)';
}
function paintGateOut(f) {
  if (gate.hidden) return;
  const p = glide(clamp(f / .2));
  gate.querySelector('.spa').style.transform = 'translate3d(' + (-p * 118).toFixed(2) + 'vw,0,0) skewX(-9deg)';
  gate.querySelector('.spb').style.transform = 'translate3d(' + (p * 118).toFixed(2) + 'vw,0,0) skewX(-9deg)';
  gate.querySelector('.spc').style.transform = 'translate3d(' + (-p * 118).toFixed(2) + 'vw,0,0) skewX(-9deg)';
  gate.querySelector('.slash-code').style.opacity = (1 - clamp(f / .09)).toFixed(2);
  if (f > .22) gate.hidden = true;
}
function paintIntro(i, f) {
  const k = glide(clamp((f - .02) / .3));
  introEls.num.style.opacity = (k * .95).toFixed(3);
  introEls.num.style.transform = 'translate3d(' + ((1 - k) * 10).toFixed(2) + 'vw,' + ((1 - k) * 3).toFixed(2) + 'vh,0) scale(' + (1.16 - .16 * k).toFixed(3) + ')';
  const su = glide(clamp((f - .1) / .42));
  introEls.sun.style.transform = 'scale(' + (.55 + .45 * su).toFixed(3) + ')';
  introEls.sun.style.opacity = (.9 * su).toFixed(3);
  [introEls.small, introEls.h2, introEls.p].forEach((node, j) => {
    const u = glide(clamp((f - .08 - j * .065) / .3));
    node.style.opacity = u.toFixed(3);
    node.style.transform = 'translate3d(0,' + ((1 - u) * 26).toFixed(1) + 'px,0)';
  });
  const st = clamp((f - .36) / .05);
  const ss = 2.15 - 1.15 * glide(clamp((f - .36) / .1));
  introEls.stamp.style.opacity = st.toFixed(2);
  introEls.stamp.style.transform = 'rotate(-8deg) scale(' + ss.toFixed(3) + ')';
  const ru = glide(clamp((f - .3) / .35));
  introEls.route.style.opacity = ru.toFixed(3);
  introEls.route.style.transform = 'translate3d(0,' + ((1 - ru) * 16).toFixed(1) + 'px,0)';
  introEls.meta.style.opacity = (ru * .8).toFixed(3);
}
function paintReveal(i, f) {
  const s = sections[i];
  const a = smooth(clamp(f / .88)), b = glide(clamp((f - .08) / .92));
  const copy = s.querySelector(':scope > .copy'), art = s.querySelector(':scope > .art');
  if (i === 0) {
    intro.style.transform = 'translate3d(0,' + (-101 * a).toFixed(2) + '%,0)';
    intro.style.opacity = (1 - smooth(clamp(f / .7))).toFixed(3);
    s.style.transform = 'scale(' + (1.06 - .06 * b).toFixed(4) + ')';
    s.style.opacity = clamp(f / .35).toFixed(3);
  } else if (i === 1) {
    intro.style.transform = 'scale(' + (1 + a * .16).toFixed(3) + ')';
    intro.style.opacity = (1 - smooth(clamp(f / .7))).toFixed(3);
    s.style.transform = 'scale(' + (1.08 - .08 * b).toFixed(4) + ')';
    if (copy) copy.style.translate = '0 ' + ((1 - b) * 46).toFixed(1) + 'px';
    if (art) art.style.translate = ((1 - b) * 90).toFixed(1) + 'px 0';
  } else if (i === 2) {
    intro.style.transform = 'translate3d(' + (-101 * a).toFixed(2) + '%,0,0)';
    s.style.transform = 'translate3d(' + (100 * (1 - a)).toFixed(2) + '%,0,0)';
    if (art) art.style.translate = ((1 - glide(clamp((f - .4) / .6))) * 110).toFixed(1) + 'px 0';
  } else if (i === 3) {
    intro.style.transform = 'scale(' + (1 + a * 1.15).toFixed(3) + ')';
    intro.style.opacity = (1 - smooth(clamp(f / .68))).toFixed(3);
    s.style.transform = 'scale(' + (.88 + .12 * b).toFixed(4) + ')';
    if (copy) copy.style.translate = (-56 * (1 - b)).toFixed(1) + 'px 0';
    if (art) art.style.translate = (56 * (1 - b)).toFixed(1) + 'px 0';
  } else {
    intro.style.transform = 'translate3d(0,' + (-101 * a).toFixed(2) + '%,0)';
    intro.style.opacity = (1 - smooth(clamp(f / .8))).toFixed(3);
    s.style.transform = 'translateY(' + ((1 - b) * 18).toFixed(2) + '%)';
    s.style.opacity = clamp(f / .4).toFixed(3);
  }
  if (f >= 1) intro.style.opacity = 0;
}
function paint(phase, i, f) {
  if (phase === 'slash') paintGateIn(f);
  else if (phase === 'premiere') FX.premiere.paint(f);
  else if (phase === 'intro') { if (f < .3) paintGateOut(f); paintIntro(i, f); }
  else if (phase === 'reveal') paintReveal(i, f);
}
function enter(phase, i) {
  body.dataset.phase = phase;
  if (phase === 'slash') {
    const c = chapters[i];
    gate.hidden = false;
    gate.style.opacity = '1';
    gate.querySelector('.slash-code small').textContent = 'CARGO EXPRESS · CHAPTER ' + c.code;
    gate.querySelector('.slash-code strong').textContent = c.name.toUpperCase();
    gate.querySelector('.slash-code span').textContent = c.stamp + ' · CODE ' + c.code;
    intro.hidden = true;
    paint(phase, i, 0);
    label('Changing chapter', '→');
  } else if (phase === 'premiere') {
    premiere.hidden = false;
    FX.premiere.reset();
    FX.drift.burst();
    intro.hidden = true;
    label('In transit', '↘');
  } else if (phase === 'intro') {
    if (!premiere.hidden) premiere.hidden = true;
    select(i);
    fillIntro(i);
    intro.hidden = false;
    intro.style.opacity = '';
    intro.style.transform = '';
    resetIntroStyles();
    paint(phase, i, 0);
    label('Opening ' + chapters[i].name.toLowerCase(), '→');
  } else if (phase === 'reveal') {
    gate.hidden = true;
    const s = sections[i];
    sections.forEach((sec, n) => { if (n !== i) sec.hidden = true; });
    resetSection(s);
    s.hidden = false; s.inert = false;
    paint(phase, i, 0);
  }
}
let ignoreWheel = true, ignoreTouch = true;
function rest(i) {
  select(i);
  gate.hidden = true; gate.style.cssText = '';
  premiere.hidden = true;
  intro.hidden = true; intro.style.cssText = '';
  resetIntroStyles();
  sections.forEach((s, n) => {
    resetSection(s);
    s.hidden = n !== i;
    s.inert = n !== i;
  });
  step.disabled = false;
  label(labels[i], i === 4 ? '↑' : '↓');
  run = null;
  ignoreWheel = true;
  ignoreTouch = true;
  body.dataset.phase = 'idle';
}
function tick(now) {
  requestAnimationFrame(tick);
  if (document.hidden || dialog.open || (run && run.frozen)) {
    last = now;
    if (run && run.frozen) run.stamp = now;
    return;
  }
  if (now - last < 9) return;
  last = now;
  if (!run) return;
  const [phase, duration] = run.legs[0];
  if (!run.entered) { enter(phase, run.i); run.entered = true; run.stamp = now; }
  run.elapsed += now - run.stamp; run.stamp = now;
  const f = duration ? clamp(run.elapsed / duration) : 1;
  paint(phase, run.i, f);
  if (f === 1) {
    run.legs.shift(); run.entered = false; run.elapsed = 0;
    if (!run.legs.length) rest(run.i);
  }
}

/* ---------- gesture navigation : first distinct scroll / swipe is ignored, next one moves ---------- */
let lastWheel = -1e9, touchY = null;
addEventListener('wheel', e => {
  if (dialog.open || e.ctrlKey) return;
  e.preventDefault();
  const now = performance.now();
  const gap = now - lastWheel;
  lastWheel = now;
  if (run) return;
  const d = Math.sign(e.deltaY || e.deltaX);
  if (!d) return;
  if (gap > 180) {
    if (ignoreWheel) { ignoreWheel = false; return; }
    go(view + d);
  }
}, { passive: false });
addEventListener('touchstart', e => {
  touchY = (dialog.open || run || e.touches.length !== 1) ? null : e.touches[0].clientY;
}, { passive: true });
addEventListener('touchcancel', () => { touchY = null; });
addEventListener('touchend', e => {
  if (touchY === null || dialog.open || run) { touchY = null; return; }
  const d = touchY - e.changedTouches[0].clientY;
  touchY = null;
  if (Math.abs(d) < 42) return;
  if (ignoreTouch) { ignoreTouch = false; return; }
  go(view + Math.sign(d));
}, { passive: true });
addEventListener('keydown', e => {
  const key = e.key;
  if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', ' '].includes(key)) return;
  if (key === ' ' && e.target.closest('button,a')) return;
  if (dialog.open) {
    const d = /Left|Up/.test(key) ? -1 : 1;
    if (!e.repeat) turn(page + d);
    e.preventDefault();
    return;
  }
  if (e.repeat) { e.preventDefault(); return; }
  if (run) { e.preventDefault(); return; }
  const d = /Left|Up/.test(key) ? -1 : 1;
  if (view === 2 && /Left|Right/.test(key)) project(current + d);
  else go(view + d);
  e.preventDefault();
});

/* ---------- projects ---------- */
const items = [
  {
    code: 'CEX-01', title: 'Supply-chain event extraction', status: 'SHIPPED',
    tags: ['Qwen2.5-1.5B', 'LoRA / QLoRA', 'Outlines'],
    desc: 'I trained Qwen to pull supply-chain disruptions from news reports.',
    metric: '83.71% overall F1',
    url: 'https://github.com/formcept/whiteboard/tree/master/deep-learning/event-extraction'
  },
  {
    code: 'CEX-02', title: 'MLPlatform', status: 'DELIVERED',
    tags: ['Azure Kubernetes', 'ML serving', 'Failover'],
    desc: 'I took a credit-risk pod offline on Azure Kubernetes. Every prediction still came through.',
    metric: 'Recovery in about 10 seconds',
    url: 'https://github.com/JaiiMukundh/mlplatform'
  },
  {
    code: 'CEX-03', title: 'Exam booking portal', status: 'LOADING',
    tags: ['Concurrency', 'Seat locking', 'In progress'],
    desc: 'I’m building a booking system that handles two students requesting the last seat at the same time.',
    metric: 'In progress', url: ''
  },
  {
    code: 'CEX-04', title: 'RouteSentinel', status: 'SHIPPED',
    tags: ['Freight audit', 'LLM explanations', 'Pytest'],
    desc: 'RouteSentinel flags costly freight routes and checks each explanation against the invoice.',
    metric: '100 passing tests',
    url: 'https://github.com/JaiiMukundh/routesentinel-freighttiger'
  }
];
function project(n) {
  current = (n + 4) % 4;
  const p = items[current];
  const el = $('#project');
  el.innerHTML =
    '<div class="cargo-meta"><span class="cargo-code">' + p.code + '</span><span class="cargo-status st-' + p.status.toLowerCase() + '">' + p.status + '</span><span class="cargo-manifest">MANIFEST 0' + (current + 1) + ' / 04</span></div>' +
    '<h2 id="work-title">' + p.title + '</h2>' +
    '<p>' + p.desc + '</p>' +
    '<strong class="metric">' + p.metric + '</strong>' +
    '<div class="cargo-tags">' + p.tags.map(t => '<span>' + t + '</span>').join('') + '</div>' +
    (p.url ? '<div class="links"><a target="_blank" rel="noopener noreferrer" href="' + p.url + '">View on GitHub ↗</a></div>' : '');
  $('#count').textContent = '0' + (current + 1) + ' / 04';
  demo(current);
  animate(sample, { transform: 'translateY(-10%) rotateY(-38deg) scale(.96)', opacity: 0 });
  animate(el, { transform: 'translateX(-3%)', opacity: 0 });
}
$('#prev').onclick = () => project(current - 1);
$('#next').onclick = () => project(current + 1);
function demo(n) {
  sample.className = 'art' + (n === 2 ? ' ticket' : '');
  sample.dataset.code = items[n].code;
  sample.innerHTML = [
    '<small>NEWS CLIPPING · WIRE</small><q>A strike at Chennai port delayed three outbound vessels.</q><output>Extract the disruption</output><button>Run example ↗</button>',
    '<small>RECOVERY · SIMULATION</small><div class="pods"><b></b><b></b><b></b></div><output>3 pods online · Serving predictions</output><button>Take one offline ↗</button>',
    '<small>EXAM BOOKING · PROTOTYPE</small><strong>Seat 24A &nbsp; / &nbsp; Available</strong><output>One seat. Two requests.</output><button>Book both at once ↗</button>',
    '<small>FREIGHT AUDIT · EXAMPLE</small><svg viewBox="0 0 300 96" fill="none" stroke="currentColor" stroke-width="3"><path d="M12 75 Q80 -30 155 45 T288 16"/><path stroke-dasharray="4 6" d="M12 75 L288 16"/><circle cx="12" cy="75" r="6"/><circle cx="288" cy="16" r="6"/></svg><output>Invoice ₹24,000 · Benchmark ₹20,000</output><button>Check variance ↗</button>'
  ][n];
  const b = sample.querySelector('button');
  b.onclick = () => {
    if (b.dataset.done) { demo(n); return; }
    b.dataset.done = '1'; b.textContent = 'Reset ↺';
    if (paused) sample.classList.add('is-paused');
    if (!n) sample.querySelector('q').innerHTML = 'A <mark>strike at Chennai port</mark> delayed three outbound vessels.';
    if (n === 1) sample.querySelector('.pods b').classList.add('off');
    if (n === 2) { sample.querySelector('strong').textContent = 'Seat 24A / Reserved'; sample.classList.add('booked'); }
    if (n === 3) sample.classList.add('flagged');
    sample.querySelector('output').textContent = [
      'Strike · Chennai port · 3 vessels delayed',
      '2 online · Traffic rerouted · 0 drops',
      'First request confirmed. Second request declined.',
      '₹4,000 above benchmark · +20%'
    ][n];
    if (!paused && sample.animate) sample.animate([{ transform: sample.className.includes('ticket') ? 'rotate(0deg) scale(1)' : 'translateY(0) scale(1)' }, { transform: sample.className.includes('ticket') ? 'rotate(0deg) scale(1.025)' : 'translateY(-2px) scale(1.015)' }, { transform: sample.className.includes('ticket') ? 'rotate(0deg) scale(1)' : 'translateY(0) scale(1)' }], { duration: 300, easing: 'ease-out' });
  };
}
project(0);

/* ---------- paper reader ---------- */
const reader = $('#reader');
function turn(n) {
  if (n < 1 || n > 7) return;
  page = n;
  reader.firstElementChild.src = 'paper-pages/page-' + n + '.webp';
  reader.firstElementChild.alt = 'Page ' + n;
  reader.scrollTo(0, 0);
  $('#page').textContent = n + ' / 7';
  $('#back').disabled = n === 1;
  $('#forward').disabled = n === 7;
}
$('#zoom').onclick = () => {
  const zoomed = reader.classList.toggle('zoomed');
  $('#zoom').textContent = zoomed ? 'Fit' : 'Zoom';
};
$('#read').onclick = $('.manuscript').onclick = () => {
  reader.classList.remove('zoomed');
  $('#zoom').textContent = 'Zoom';
  turn(1);
  dialog.showModal();
};
$('#back').onclick = () => turn(page - 1);
$('#forward').onclick = () => turn(page + 1);
$('#close').onclick = () => dialog.close();
dialog.onclick = e => { if (e.target === dialog) dialog.close(); };
dialog.onwheel = e => {
  if (e.ctrlKey || reader.classList.contains('zoomed')) return;
  e.preventDefault();
  if (Math.abs(e.deltaY) > 12 && performance.now() > frame) { turn(page + Math.sign(e.deltaY)); frame = performance.now() + 500; }
};
$('#page').title = 'Scroll to turn pages';

/* ---------- contact copy ---------- */
const copyBtn = $('#copyMail');
copyBtn.onclick = async () => {
  const text = 'ajaiimukundh@gmail.com';
  let ok = false;
  try { await navigator.clipboard.writeText(text); ok = true; }
  catch (e) {
    const ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { ok = document.execCommand('copy'); } catch (err) {}
    ta.remove();
  }
  copyBtn.textContent = ok ? 'Copied ✓' : 'Copy failed';
  clearTimeout(copyBtn._t);
  copyBtn._t = setTimeout(() => { copyBtn.textContent = 'Copy email'; }, 1600);
};

/* ---------- clock + boot ---------- */
function clock() {
  $('time').textContent = new Date().toLocaleTimeString('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit' }) + ' IST';
}
clock(); setInterval(clock, 15000);

function resize() {
  FX.drift.resize();
}
addEventListener('resize', resize);

rest(0);
motion();
if (paused) FX.drift.setPaused(true);
resize();
requestAnimationFrame(tick);
