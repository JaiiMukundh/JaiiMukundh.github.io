/* Portfolio — cel-shaded supply-chain theme */
const $ = s => document.querySelector(s);
const sections = [...document.querySelectorAll('main > section')];
const body = document.body, dialog = $('dialog'), pause = $('#pause'), step = $('#step'), sample = $('#sample');
const intro = $('#intro'), gate = $('#slashgate'), premiere = $('#premiere');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let paused = reduced.matches, view = 0, current = 0, page = 1, frame = 0;
let run = null;

const chapters = [
  { name: 'Home', code: '00', stamp: 'HELLO', stampNote: 'BENGALURU, IN', note: 'Backend systems, applied ML, and supply-chain research.' },
  { name: 'Research', code: '01', stamp: 'ACCEPTED', stampNote: 'IEEE AIEI 2027', note: 'How small language models turn supply-chain news into structured events.' },
  { name: 'Projects', code: '02', stamp: 'SELECTED', stampNote: 'FOUR PROJECTS', note: 'Four projects across event extraction, prediction serving, booking and freight audits.' },
  { name: 'About', code: '03', stamp: 'BENGALURU', stampNote: 'MIT MANIPAL, IIT MADRAS', note: 'My studies at MIT Manipal and IIT Madras, and my time at FORMCEPT.' },
  { name: 'Contact', code: '04', stamp: 'SAY HELLO', stampNote: 'EMAIL, GITHUB, LINKEDIN', note: 'Email, GitHub and LinkedIn.' }
];
const labels = ['Next: Research', 'Next: Projects', 'Next: About', 'Next: Contact', 'Back home'];
const clamp = n => Math.max(0, Math.min(1, n));
const projectTransitions = new Map();
function animate(target, from, duration = 520) {
  projectTransitions.get(target)?.cancel();
  if (paused || reduced.matches || !target.animate || sections[2].hidden) return;
  const effect = target.animate([from, { opacity: 1, translate: '0 0', rotate: 'y 0deg', scale: 1 }],
    { duration, easing: easeOut });
  projectTransitions.set(target, effect);
  effect.onfinish = () => projectTransitions.delete(target);
}

/* ---------- chapter surfaces ---------- */
function fillIntro(i) {
  const c = chapters[i];
  intro.dataset.i = i;
  intro.querySelector('.intro-copy small').textContent = 'Chapter ' + c.code + ' of 04';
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
  pause.innerHTML = '<i class="motion-icon ' + (paused ? 'play' : 'pause') + '" aria-hidden="true"></i><span>' + (paused ? 'Play' : 'Pause') + '</span>';
  pause.setAttribute('aria-label', paused ? 'Play motion' : 'Pause motion');
  pause.title = 'Pause or resume transitions';
  body.classList.toggle('is-paused', paused);
}
pause.onclick = () => {
  paused = !paused;
  if (run) {
    run.stamp = null;
    for (const effect of run.effects) {
      if (paused && effect.playState === 'running') effect.pause();
      else if (!paused && effect.playState === 'paused') effect.play();
    }
  }
  FX.drift.setPaused(paused || !!run);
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
function go(i, fromNav = false) {
  if (dialog.open || i < 0 || i > 4) return;
  if (run && !fromNav) return;
  if (!run && view === i) return;
  if (paused || reduced.matches || !intro.animate) { rest(i); return; }
  if (run) {
    rest(view);
    if (view === i) return;
  }
  const special = view === 0 && i === 1;
  run = {i, special, effects: [], raf: 0, stamp: null};
  step.disabled = true;
  sections.forEach(s => { s.inert = true; });
  FX.drift.setPaused(true);
  if (special) startTrain();
  else if (i === 2) {
    // Fade the outgoing page to the site's navy, then keep Projects fixed
    // behind its title. Never blend two moving full-screen surfaces.
    body.dataset.phase = 'depart';
    after(tween(sections[view], {opacity: 1}, {opacity: 0}, 240, 0, easeBoth), startIntro);
  }
  else startGate(i);
}
document.querySelectorAll('[data-to]').forEach(b => { b.onclick = () => go(+b.dataset.to, true); });
function advance() { go((view + 1) % 5); }
step.onclick = advance;

/* ---------- chapter transitions ----------
   Start each group together on the document timeline. Only the train needs
   a JS frame loop. Finished poses stay in place until their layer is hidden. */
const easeOut = 'cubic-bezier(.22,.72,.22,1)';
const easeBoth = 'cubic-bezier(.42,0,.58,1)';
const panels = [...gate.querySelectorAll('.slash-panel')];
const code = gate.querySelector('.slash-code');
function tween(node, from, to, duration, delay = 0, easing = easeOut) {
  const animation = node.animate([from, to], { duration, delay, easing, fill: 'both' });
  run.effects.push(animation);
  return animation;
}
function after(animation, next) {
  const owner = run;
  animation.onfinish = () => { if (run === owner) next(owner.i); };
}
function stopEffects() {
  if (!run) return;
  cancelAnimationFrame(run.raf);
  for (const effect of run.effects) {
    effect.onfinish = null;
    effect.cancel();
  }
  run = null;
}

function startTrain() {
  body.dataset.phase = 'premiere';
  premiere.hidden = false;
  FX.premiere.reset();
  label('In transit', '↘');
  let elapsed = 0;
  const owner = run;
  function trainFrame(now) {
    if (run !== owner) return;
    if (!paused && !document.hidden) {
      elapsed += Math.max(0, now - (owner.stamp ?? now));
      owner.stamp = now;
      FX.premiere.paint(clamp(elapsed / 6000));
      if (elapsed >= 6000) { startIntro(owner.i); return; }
    } else owner.stamp = null;
    owner.raf = requestAnimationFrame(trainFrame);
  }
  owner.raf = requestAnimationFrame(trainFrame);
}

const panelPose = x => ({ transform: 'translate3d(' + x + 'vw,0,0) skewX(-9deg)' });
function startGate(i) {
  body.dataset.phase = 'slash';
  const c = chapters[i];
  code.querySelector('small').textContent = 'CHAPTER ' + c.code + ' / 04';
  code.querySelector('strong').textContent = c.name.toUpperCase();
  code.querySelector('span').textContent = c.stampNote;
  gate.hidden = false;
  label('Changing chapter', '→');
  panels.forEach((panel, j) => {
    tween(panel, panelPose(j === 1 ? -118 : 118), panelPose(0), 410, j * 62, easeBoth);
  });
  tween(gate.querySelector('.slash-lines'), {opacity: 0}, {opacity: 1}, 420);
  const title = tween(code,
    {opacity: 0, transform: 'translate(-50%,-50%) scale(.86) rotate(-4deg)'},
    {opacity: 1, transform: 'translate(-50%,-50%) scale(1) rotate(0deg)'}, 310, 270);
  tween(code.querySelector('strong'), {transform: 'translateY(30px)'}, {transform: 'translateY(0)'}, 310, 270);
  after(title, startIntro);
}

function openGate() {
  tween(code, {opacity: 1}, {opacity: 0}, 170);
  tween(gate.querySelector('.slash-lines'), {opacity: 1}, {opacity: 0}, 330);
  panels.forEach((panel, j) => {
    const exit = tween(panel, panelPose(0), panelPose(j === 1 ? 118 : -118), 400, (2-j)*35, easeBoth);
    if (j === 0) after(exit, () => { gate.hidden = true; });
  });
}

function startIntro(i) {
  body.dataset.phase = 'intro';
  premiere.hidden = true;
  select(i);
  fillIntro(i);
  intro.hidden = false;
  label('Opening ' + chapters[i].name.toLowerCase(), '→');
  if (!gate.hidden) openGate();
  sections.forEach((s, n) => { s.hidden = n !== i; });
  if (i === 2) {
    tween(introEls.num, {opacity: 0}, {opacity: .95}, 420, 120);
    tween(introEls.sun, {opacity: 0}, {opacity: .9}, 420, 120);
    tween(introEls.stamp, {opacity: 0, transform: 'rotate(-8deg)'},
      {opacity: 1, transform: 'rotate(-8deg)'}, 330, 350);
  } else {
    tween(introEls.num,
      {opacity: 0, transform: 'translate3d(10vw,3vh,0) scale(1.16)'},
      {opacity: .95, transform: 'translate3d(0,0,0) scale(1)'}, 570, 40);
    tween(introEls.sun, {opacity: 0, transform: 'scale(.55)'}, {opacity: .9, transform: 'scale(1)'}, 630, 150);
    tween(introEls.stamp,
      {opacity: 0, transform: 'rotate(-8deg) scale(2.15)'},
      {opacity: 1, transform: 'rotate(-8deg) scale(1)'}, 270, 540);
  }
  [introEls.small, introEls.h2, introEls.p].forEach((node, j) => {
    tween(node, {opacity: 0, transform: 'translateY(26px)'}, {opacity: 1, transform: 'translateY(0)'}, 470, 120 + j*95);
  });
  tween(introEls.route, {opacity: 0, transform: 'translateY(16px)'}, {opacity: 1, transform: 'translateY(0)'}, 525, 450);
  // Hold the completed card for reading before revealing the destination.
  const meta = tween(introEls.meta, {opacity: 0}, {opacity: .8}, 525, 450);
  meta.effect.updateTiming({endDelay: run.special ? 675 : 525});
  after(meta, reveal);
}

function reveal(i) {
  body.dataset.phase = 'reveal';
  const s = sections[i];
  const copy = s.querySelector(':scope > .copy');
  const art = s.querySelector(':scope > .art');
  const duration = 780;
  let destination;
  if (i === 2) {
    // Keep the navy background stationary. Bring in the text first,
    // then the example, without moving two viewport-sized layers.
    const layers = [
      [introEls.sun, .9], [introEls.num, .95], [introEls.meta, .8],
      [introEls.stamp, 1], [introEls.route, 1], [intro.querySelector('.intro-copy'), 1]
    ];
    for (const [layer, opacity] of layers) {
      tween(layer, {opacity}, {opacity: 0}, 240, 0, easeBoth);
    }
    tween(copy, {opacity: 0, translate: '0 8px'}, {opacity: 1, translate: '0 0'}, 390, 180);
    destination = tween(art, {opacity: 0}, {opacity: 1}, 380, 250);
  } else {
    const exit = ['-101%', '-9vh', '', '-8vh', '-101%'][i];
    tween(intro, {transform: 'translateY(0)', opacity: 1},
      {transform: 'translateY(' + exit + ')', opacity: 0}, 690, 0, easeBoth);
    destination = tween(s, {transform: 'translateY(2vh)'}, {transform: 'translateY(0)'}, duration);
    if (i === 1 || i === 3) {
      tween(copy, {translate: i === 1 ? '0 16px' : '-24px 0'}, {translate: '0 0'}, 710, 70);
      tween(art, {translate: i === 1 ? '32px 0' : '24px 0'}, {translate: '0 0'}, 710, 70);
    }
  }
  after(destination, rest);
}

let ignoreWheel = true, ignoreTouch = true;
function rest(i) {
  stopEffects();
  select(i);
  gate.hidden = premiere.hidden = intro.hidden = true;
  sections.forEach((s, n) => {
    s.hidden = n !== i;
    s.inert = n !== i;
  });
  step.disabled = false;
  label(labels[i], i === 4 ? '↑' : '↓');
  ignoreWheel = true;
  ignoreTouch = true;
  body.dataset.phase = 'idle';
  FX.drift.setPaused(paused);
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
  if (view === 2 && /Left|Right/.test(key)) {
    project(current + d);
    if (line.contains(e.target)) stations[current].focus();
  }
  else go(view + d);
  e.preventDefault();
});

/* ---------- projects ---------- */
const items = [
  {
    code: '01', kind: 'Research', title: 'Supply-chain event extraction',
    tags: ['Qwen2.5-1.5B', 'LoRA / QLoRA', 'Outlines'],
    desc: 'Fine-tuned Qwen2.5-1.5B to extract supply-chain disruptions from news reports, with schema-validated output.',
    metric: '83.71% overall F1',
    url: 'https://github.com/formcept/whiteboard/tree/master/deep-learning/event-extraction'
  },
  {
    code: '02', kind: 'Systems', title: 'MLPlatform',
    tags: ['Azure Kubernetes', 'ML serving', 'Failover'],
    desc: 'Took a credit-risk serving pod offline on Azure Kubernetes to test failover. Traffic rerouted and predictions stayed online.',
    metric: 'Recovery in about 10 seconds',
    url: 'https://github.com/JaiiMukundh/mlplatform'
  },
  {
    code: '03', kind: '', title: 'Exam booking portal',
    tags: ['Concurrency', 'Seat locking'],
    desc: 'An exam seat-booking system that handles concurrent requests for the same seat without double-booking.',
    metric: 'In progress', url: ''
  },
  {
    code: '04', kind: 'Applied ML', title: 'RouteSentinel',
    tags: ['Freight audit', 'LLM explanations', 'Pytest'],
    desc: 'Audits freight invoices, flags routes that cost more than benchmark, and checks LLM explanations against the invoice.',
    metric: '100 passing tests',
    url: 'https://github.com/JaiiMukundh/routesentinel-freighttiger'
  }
];
const line = $('.project-line');
const stations = [...line.querySelectorAll('button')];
stations.forEach((button, n) => {
  button.onclick = () => { if (current !== n) project(n); };
});
function project(n) {
  current = (n + 4) % 4;
  const p = items[current];
  const el = $('#project');
  el.innerHTML =
    '<h2 id="work-title">' + p.title + '</h2>' +
    '<p>' + p.desc + '</p>' +
    (p.metric ? '<strong class="metric">' + p.metric + '</strong>' : '') +
    '<div class="cargo-tags">' +
      (p.kind ? '<span class="cargo-kind">' + p.kind + '</span>' : '') +
      p.tags.map(t => '<span>' + t + '</span>').join('') +
    '</div>' +
    (p.url ? '<div class="links"><a target="_blank" rel="noopener noreferrer" href="' + p.url + '">View on GitHub ↗</a></div>' : '');
  line.style.setProperty('--station', current);
  stations.forEach((button, index) => {
    if (index === current) button.setAttribute('aria-current', 'step');
    else button.removeAttribute('aria-current');
  });
  demo(current);
  animate(sample, { translate: '0 -6%', rotate: 'y -22deg', scale: .96, opacity: 0 });
  animate(el, { translate: '-3% 0', opacity: 0 });
}

function demo(n) {
  sample.className = 'art' + (n === 2 ? ' ticket' : '');
  sample.dataset.code = items[n].code;
  sample.innerHTML = [
    '<small>Example headline</small><q>A strike at Chennai port delayed three outbound vessels.</q><output>Extract the disruption</output><button>Run example</button>',
    '<small>Failover test</small><div class="pods"><b></b><b></b><b></b></div><output>3 pods online. Serving predictions.</output><button>Take one offline</button>',
    '<small>Seat booking</small><strong>Seat 24A / Available</strong><output>One seat. Two requests.</output><button>Book both at once</button>',
    '<small>Freight invoice</small><svg viewBox="0 0 300 96" fill="none" stroke="currentColor" stroke-width="3"><path d="M12 75 Q80 -30 155 45 T288 16"/><path stroke-dasharray="4 6" d="M12 75 L288 16"/><circle cx="12" cy="75" r="6"/><circle cx="288" cy="16" r="6"/></svg><output>Invoice ₹24,000 vs benchmark ₹20,000</output><button>Check variance</button>'
  ][n];
  const b = sample.querySelector('button');
  b.onclick = () => {
    if (b.dataset.done) { demo(n); return; }
    b.dataset.done = '1'; b.textContent = 'Reset';
    if (paused) sample.classList.add('is-paused');
    if (!n) sample.querySelector('q').innerHTML = 'A <mark>strike at Chennai port</mark> delayed three outbound vessels.';
    if (n === 1) sample.querySelector('.pods b').classList.add('off');
    if (n === 2) { sample.querySelector('strong').textContent = 'Seat 24A / Reserved'; sample.classList.add('booked'); }
    if (n === 3) sample.classList.add('flagged');
    sample.querySelector('output').textContent = [
      'Strike at Chennai port. 3 vessels delayed.',
      '2 pods online, traffic rerouted, 0 dropped requests',
      'First request confirmed. Second request declined.',
      '₹4,000 above benchmark (+20%)'
    ][n];
    if (!paused && !reduced.matches && sample.animate) {
      sample.animate({scale: [1, n === 2 ? 1.025 : 1.015, 1]}, {duration: 300, easing: 'ease-in-out'});
    }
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
