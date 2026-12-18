import { DIVE_FRACTION, voyageTiming } from './voyageTiming.js';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
const clamp = value => Math.max(0, Math.min(1, value));
const SVG = 'http://www.w3.org/2000/svg';

// Each chapter arrives through a different opening. The page never slides:
// the section is already pinned in the viewport, and the veil over it is what
// moves, dissolves or parts as the wheel turns. Research opens directly from
// the final container tunnel frame with no intermediate veil.
const TRANSITIONS = [
  { type: 'direct', code: '01 · Research', name: 'Research', accent: '#99c7de' },
  { type: 'pixel', code: '02 · Selected work', name: 'Selected work', accent: '#7dcdc6' },
  { type: 'iris', code: '03 · Experience', name: 'Experience', accent: '#91d0b5' },
  { type: 'curtain', code: '04 · Profile', name: 'Profile', accent: '#9fbbec' },
  { type: 'wipe', code: '05 · Contact', name: 'Contact', accent: '#9ec7df' },
];

function createMask(id) {
  const svg = document.createElementNS(SVG, 'svg');
  const clip = document.createElementNS(SVG, 'clipPath');
  const path = document.createElementNS(SVG, 'path');
  svg.setAttribute('width', '0');
  svg.setAttribute('height', '0');
  svg.setAttribute('aria-hidden', 'true');
  svg.classList.add('chapter-mask-definition');
  clip.id = 'chapter-mask-' + id;
  clip.setAttribute('clipPathUnits', 'userSpaceOnUse');
  clip.append(path);
  svg.append(clip);
  document.body.append(svg);
  return { path, url: `url("#${clip.id}")` };
}

function pixelPath(progress, width, height, reverse) {
  const columns = Math.max(2, Math.ceil(width / 52));
  const rows = Math.ceil(height / 48);
  const w = width / columns;
  const h = height / rows;
  let path = '';
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < columns; col++) {
      const direction = (reverse ? columns - 1 - col : col) / (columns - 1);
      const variation = ((col * 37 + row * 17 + col * row * 5) % 83) / 83;
      if (progress < .76 * direction + .23 * variation) continue;
      path += `M${(col * w).toFixed(2)} ${(row * h).toFixed(2)}h${(w + .24).toFixed(2)}v${(h + .24).toFixed(2)}H${(col * w).toFixed(2)}Z`;
    }
  }
  return path;
}

export function initStages() {
  const main = document.querySelector('main');
  const hero = main?.querySelector('.hero');
  const source = hero ? [...main.querySelectorAll(':scope > .section')] : [];
  if (!hero || !source.length) {
    return { destination: () => null, draw: () => {}, sections: source };
  }

  // The pinned chapter deck is a desktop/tablet experience. Phones, short
  // landscape windows and reduced-motion readers keep the ordinary document.
  const media = matchMedia('(prefers-reduced-motion: no-preference) and (min-width: 900px) and (min-height: 560px)');
  const chapters = source.map((section, i) => {
    const transition = TRANSITIONS[i % TRANSITIONS.length];
    return { section, transition, scene: null, veil: null, mask: null, p: -1, live: null, veiled: null };
  });

  let enabled = false;
  let deck = null;
  let stage = null;
  let meter = null;
  let meterCode = null;
  let meterCount = null;
  let view = 0;
  let turn = 0;
  let closeSpan = 0;
  let openSpan = 0;
  let queued = 0;
  let activeIndex = -1;
  // Rest stops for the chapter journey. The hero sails straight through the
  // tunnel and the circular reveal into Research; then the journey rests on:
  //   Research open → "Selected work" title veil → Work open → "Experience"
  //   title veil → Experience open → … → Contact open.
  // Each wheel gesture steps to exactly one stop and then waits for a fresh
  // gesture, so the closed title screen and the open chapter both hold still.
  let stops = [];
  let openStops = [];
  let heroEndStop = 0;
  let deckTop = 0;
  let maxScroll = 0;
  let stepping = false;
  let stepRaf = 0;
  let stepFrom = 0, stepTo = 0, stepStartTime = 0, stepDuration = 0;
  let wheelBurst = 0, wheelDir = 0, wheelReset = 0;
  let wheelLocked = false, wheelUnlock = 0;
  let touchStart = null;
  // While inside an open chapter, wheel input belongs to the chapter's own
  // scrollable content. This quiet timer stops trackpad momentum from the end
  // of that content chaining straight into the next chapter transition.
  let innerGestureUntil = 0;
  // The title card between two chapters is held fully closed for a beat so it
  // can actually be read before the next chapter opens.
  const STEP_HOLD_MS = 1100;

  function build() {
    if (deck) return;
    deck = document.createElement('div');
    deck.className = 'chapter-deck';
    stage = document.createElement('div');
    stage.className = 'chapter-stage';
    deck.append(stage);
    hero.after(deck);

    chapters.forEach((chapter, i) => {
      const scene = document.createElement('div');
      scene.className = 'chapter-scene';
      scene.dataset.chapter = String(i);
      scene.style.setProperty('--chapter-index', String(i));
      scene.style.setProperty('--veil-accent', chapter.transition.accent);

      if (chapter.transition.type === 'direct') {
        scene.append(chapter.section);
      } else {
        const veil = document.createElement('div');
        veil.className = 'chapter-veil veil-' + chapter.transition.type;
        veil.setAttribute('aria-hidden', 'true');
        veil.innerHTML = `<div class="veil-copy"><span class="veil-index">${String(i + 1).padStart(2, '0')}</span><span class="veil-name">${chapter.transition.name}</span><span class="veil-rule"></span></div>`;
        scene.append(chapter.section, veil);
        chapter.veil = veil;
      }
      stage.append(scene);

      chapter.scene = scene;
      if (chapter.transition.type === 'pixel') {
        chapter.mask = createMask('chapter-' + i);
      }
    });

    meter = document.createElement('div');
    meter.className = 'chapter-meter';
    meter.setAttribute('aria-hidden', 'true');
    meter.innerHTML = '<span class="chapter-meter-code"></span><span class="chapter-meter-count"></span>';
    meterCode = meter.firstElementChild;
    meterCount = meter.lastElementChild;
    document.body.append(meter);
    main.classList.add('has-chapter-deck');
  }

  function teardown() {
    if (!deck) return;
    cancelStep();
    stops = [];
    openStops = [];
    maxScroll = 0;
    heroEndStop = 0;
    touchStart = null;
    for (const chapter of chapters) {
      if (chapter.transition.type==='direct') directStyle(chapter,1);
      chapter.section.style.removeProperty('translate');
      chapter.section.style.removeProperty('clip-path');
      chapter.section.style.removeProperty('mask-image');
      chapter.section.style.removeProperty('-webkit-mask-image');
      chapter.section.inert = false;
      chapter.section.removeAttribute('aria-hidden');
      main.append(chapter.section);
    }
    deck.remove();
    meter?.remove();
    for (const chapter of chapters) {
      chapter.mask?.path.parentElement?.parentElement?.remove();
      chapter.mask = null;
      chapter.scene = null;
      chapter.veil = null;
      chapter.p = -1;
      chapter.live = null;
      chapter.veiled = null;
    }
    deck = null;
    stage = null;
    meter = null;
    meterCode = null;
    meterCount = null;
    activeIndex = -1;
    hero.inert = false;
    hero.dataset.stageOccluded = '0';
    hero.classList.remove('is-handoff');
    main.style.removeProperty('--chapter-turn');
    main.style.removeProperty('--chapter-hold');
    main.classList.remove('has-chapter-deck');
  }

  // Match the projected first page, then carry it into the reader.
  // Measure once per handoff, before applying any screen-space motion.
  function directStyle(chapter, p) {
    const section=chapter.section;
    const paper=section.querySelector('#publication-page');
    if (!paper) {
      section.style.opacity=String(p);
      return;
    }
    if (p<=0 || p>=1) {
      section.style.opacity=String(p);
      section.style.removeProperty('--cover-reveal');
      paper.style.removeProperty('transform');
      chapter.match=null;
      return;
    }
    if(section.classList.contains('book-open')){
      section.style.opacity=String(p);
      section.style.removeProperty('--cover-reveal');
      paper.style.removeProperty('transform');
      chapter.match=null;
      return;
    }
    if(!chapter.match){
      const rect=paper.getBoundingClientRect();
      const height=Math.min(innerHeight*.73,innerWidth*.99);
      chapter.match={x:(innerWidth-rect.width)/2-rect.x,
        y:(innerHeight-rect.height)/2-rect.y,scale:height/Math.max(rect.height,1)};
    }
    const {x,y,scale}=chapter.match;
    const t=clamp((p-.24)/.76);
    const remain=1-t*t*(3-2*t);
    section.style.opacity=String(clamp(p*2.45));
    section.style.setProperty('--cover-reveal',String(clamp((p-.35)*1.65)));
    paper.style.transform=`translate(${x*remain}px,${y*remain}px) scale(${1+(scale-1)*remain})`;
  }

  function veilStyle(chapter, p) {
    const veil = chapter.veil;
    if (!veil) return;
    const width = window.innerWidth;
    const height = window.innerHeight;
    veil.style.setProperty('--reveal', p.toFixed(4));
    const open = p >= .999;
    veil.style.visibility = open ? 'hidden' : 'visible';
    if (open) {
      veil.style.maskImage = 'none';
      veil.style.webkitMaskImage = 'none';
      veil.style.clipPath = 'inset(100%)';
      return;
    }

    if (chapter.transition.type === 'circle' || chapter.transition.type === 'iris') {
      const radius = (p * 118).toFixed(2);
      const gradient = `radial-gradient(circle at 50% 46%, transparent 0 ${radius}%, #000 ${radius}% 100%)`;
      veil.style.maskImage = gradient;
      veil.style.webkitMaskImage = gradient;
      veil.style.clipPath = 'none';
    } else if (chapter.transition.type === 'wipe') {
      veil.style.maskImage = 'none';
      veil.style.webkitMaskImage = 'none';
      veil.style.clipPath = 'none';
      // A transform sweep on a static diagonal edge stays on the compositor.
      veil.style.setProperty('--wipe', (p * 140).toFixed(3) + 'vw');
    } else if (chapter.transition.type === 'curtain') {
      const e = p * p * (3 - 2 * p);
      const centerAlpha = Math.max(0, 1 - e / 0.16).toFixed(3);
      const clearSpan = Math.max(0, (e - 0.10) * 58);
      const edgeSpan = e * 68;
      const lOut = Math.max(0, 50 - edgeSpan).toFixed(2);
      const lIn = Math.max(0, 50 - clearSpan).toFixed(2);
      const rIn = Math.min(100, 50 + clearSpan).toFixed(2);
      const rOut = Math.min(100, 50 + edgeSpan).toFixed(2);
      const gradient = `linear-gradient(90deg, #000 0%, #000 ${lOut}%, rgba(0,0,0,${centerAlpha}) ${lIn}%, rgba(0,0,0,${centerAlpha}) ${rIn}%, #000 ${rOut}%, #000 100%)`;
      veil.style.maskImage = gradient;
      veil.style.webkitMaskImage = gradient;
      veil.style.clipPath = 'none';
    } else {
      if (p <= 0.001) {
        veil.style.clipPath = 'none';
      } else if (p >= 0.999) {
        veil.style.clipPath = 'inset(100%)';
      } else {
        chapter.mask.path.setAttribute('d', pixelPath(1 - p, width, height, (Number(chapter.scene.dataset.chapter) % 2) === 0));
        veil.style.clipPath = chapter.mask.url;
      }
      veil.style.maskImage = 'none';
      veil.style.webkitMaskImage = 'none';
    }
  }

  function draw() {
    queued = 0;
    if (!enabled || !deck) return;
    const y = window.scrollY;
    const top = deckTop;
    const mounted = y >= top - 1.5;
    const stageActive = mounted;
    stage.classList.toggle('is-active', stageActive);
    if (hero.inert !== stageActive) hero.inert = stageActive;
    hero.classList.toggle('is-handoff', stageActive);
    let nextActive = -1;

    for (let i = 0; i < chapters.length; i++) {
      const chapter = chapters[i];
      const boundary = top + i * turn;
      if (chapter.transition.type === 'direct') {
        const p = clamp((y - boundary) / Math.max(1, openSpan));
        if (p !== chapter.p) {
          chapter.p = p;
          directStyle(chapter, p);
        }
        if (mounted && y >= boundary) nextActive = i;
        continue;
      }
      // The incoming chapter's veil closes over the outgoing section, then
      // parts to reveal the new chapter at its boundary.
      let p;
      if (y < boundary) {
        p = clamp((boundary - y) / Math.max(1, closeSpan));
      } else {
        p = clamp((y - boundary) / Math.max(1, openSpan));
      }
      if (stageActive && p !== chapter.p) {
        chapter.p = p;
        veilStyle(chapter, p);
      }
      if (mounted && y >= boundary) nextActive = i;
    }
    hero.dataset.stageOccluded = (stageActive && (chapters[0]?.p ?? 0) >= 0.999) ? '1' : '0';

    if (nextActive !== activeIndex) {
      activeIndex = nextActive;
      chapters.forEach((chapter, i) => {
        const live = i === activeIndex;
        if (chapter.live === live) return;
        chapter.live = live;
        chapter.veiled = null;
        chapter.scene?.classList.toggle('is-live', live);
        chapter.scene?.classList.remove('is-veiled');
        chapter.section.inert = !live;
        if (live) chapter.section.removeAttribute('aria-hidden');
        else chapter.section.setAttribute('aria-hidden', 'true');
      });
      if (meter && activeIndex >= 0) {
        const transition = chapters[activeIndex].transition;
        meterCode.textContent = transition.code;
        meterCount.textContent = String(activeIndex + 1).padStart(2, '0') + ' / ' + String(chapters.length).padStart(2, '0');
        // The meter floats over every chapter, so it borrows that chapter's
        // quiet ink instead of keeping whichever tone was set last.
        const ink = getComputedStyle(chapters[activeIndex].section).getPropertyValue('--quiet').trim();
        if (ink) meter.style.setProperty('--quiet', ink);
      }
    }
    if (meter) {
      meter.classList.toggle('is-visible', activeIndex > 0 || (activeIndex === 0 && chapters[0].p >= 0.85));
    }
    // While a transition veil still covers the active chapter (including the
    // resting title card between chapters) its content stays inert, so clicks
    // and keyboard focus cannot reach controls hidden behind the veil.
    if (activeIndex >= 0) {
      const active = chapters[activeIndex];
      const veiled = active.p < .995;
      if (active.veiled !== veiled) {
        active.veiled = veiled;
        active.section.inert = veiled;
        active.scene?.classList.toggle('is-veiled', veiled);
      }
    }
  }

  function schedule() {
    // Steps already draw every frame; a scroll event during one would only
    // queue the same work twice.
    if (stepping) return;
    if (!queued) queued = requestAnimationFrame(draw);
  }

  // ---- Stop-to-stop journey controller ------------------------------------
  // Every transition ends on a rest stop. Input during a step is swallowed,
  // and after a step the wheel must go quiet before a fresh gesture can move
  // on, so trackpad inertia cannot chain through several chapters at once.
  function armWheelLock(ms = 340) {
    wheelLocked = true;
    clearTimeout(wheelUnlock);
    wheelUnlock = setTimeout(() => {
      wheelLocked = false;
      wheelBurst = 0;
      wheelDir = 0;
    }, ms);
  }

  function cancelStep() {
    if (stepRaf) cancelAnimationFrame(stepRaf);
    stepRaf = 0;
    stepping = false;
    clearTimeout(wheelUnlock);
    wheelLocked = false;
    wheelBurst = 0;
    wheelDir = 0;
    hero.classList.remove('in-transit');
    if (deck) main.classList.remove('is-stepping');
  }

  function easeStep(t) {
    return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function animateStep(target, isReverse = false) {
    cancelStep();
    const from = window.scrollY;
    const distance = Math.abs(target - from);
    if (distance < 2) return;
    stepping = true;
    armWheelLock(isReverse ? 0 : 60000);
    stepFrom = from;
    stepTo = target;
    stepStartTime = performance.now();
    const singleChapter = Math.abs(distance - turn) < 3;
    const dive = hero.dataset.webglStatus==='active' && !isReverse && from < heroEndStop && target > heroEndStop
      ? voyageTiming(from, target, heroEndStop * DIVE_FRACTION, heroEndStop)
      : null;
    // Close onto the title card, hold it, then open the next chapter. Reverse
    // steps stay brisk: the reader is already looking at the earlier chapter.
    const closeMs = 620, openMs = 820;
    const holdMs = !isReverse && singleChapter && !dive ? STEP_HOLD_MS : 0;
    stepDuration = holdMs
      ? closeMs + holdMs + openMs
      : isReverse
        ? Math.max(460, Math.min(1050, 420 + distance * 0.22))
        : Math.max(880, Math.min(1750, 880 + distance * .62));
    if (dive) stepDuration = dive.duration;
    hero.classList.toggle('in-transit', Boolean(dive));
    main.classList.add('is-stepping');
    let lastScroll = -Infinity;
    const frame = now => {
      if (!stepping) return;
      const elapsed = now - stepStartTime;
      const t = Math.min(1, elapsed / stepDuration);
      // Ease into the fully covered frame, hold the title card, then open
      // without another input.
      const split = isReverse ? openSpan/turn : 1-openSpan/turn;
      let progress;
      if (holdMs) {
        const holdEnd = closeMs + holdMs;
        progress = elapsed < closeMs
          ? split*easeStep(elapsed/closeMs)
          : elapsed < holdEnd
            ? split
            : split+(1-split)*easeStep((elapsed-holdEnd)/openMs);
      } else {
        progress = t < .44 ? split*easeStep(t/.44)
          : split+(1-split)*easeStep((t-.44)/.56);
      }
      const position = dive ? dive.position(elapsed) : stepFrom + (stepTo - stepFrom) * (singleChapter ? progress : easeStep(t));
      // While the title card is held the position is constant: skip the
      // scroll, ScrollTrigger and draw work so the hold cannot stutter.
      if (Math.abs(position - lastScroll) > .01) {
        lastScroll = position;
        window.scrollTo(0, position);
        ScrollTrigger.update();
        draw();
      }
      if (t < 1) {
        stepRaf = requestAnimationFrame(frame);
      } else {
        stepRaf = 0;
        stepping = false;
        hero.classList.remove('in-transit');
        main.classList.remove('is-stepping');
        window.scrollTo(0, stepTo);
        ScrollTrigger.update();
        draw();
        if (!isReverse) armWheelLock();
        else { clearTimeout(wheelUnlock); wheelLocked = false; }
      }
    };
    stepRaf = requestAnimationFrame(frame);
  }

  function nextStopFor(y, dir) {
    if (!stops.length) return null;
    if (dir > 0) {
      for (const stop of stops) {
        if (stop > y + 1.5) return stop;
      }
      return null;
    }
    if (y <= 2) return null;
    // Reverse to the previous open chapter or the harbor.
    const reverseStops = [0, ...openStops];
    let target = 0;
    for (const stop of reverseStops) {
      if (stop < y - 1.5) target = stop;
      else break;
    }
    return target;
  }

  function canScrollNode(node, dir) {
    if (dir > 0) return node.scrollTop + node.clientHeight < node.scrollHeight - 1;
    return node.scrollTop > 1;
  }

  function isScrollRegion(node) {
    const style = getComputedStyle(node);
    const overflow = style.overflowY;
    return (overflow === 'auto' || overflow === 'scroll' || overflow === 'overlay') &&
      node.scrollHeight > node.clientHeight + 1;
  }

  // Wheel input inside an open chapter belongs to that chapter's own content.
  // The nearest scroll container under the pointer wins; when the pointer is
  // elsewhere, the chapter's primary scroll region still receives the gesture
  // so reading can continue without the deck stepping to the next chapter.
  const PRIMARY_SCROLLERS = '.lab-panel:not([hidden]), .case-copy, .positions, .case-details-body, .paper-dialog-body';
  function scrollRegion(target, dir) {
    if (activeIndex < 0) return null;
    const chapter = chapters[activeIndex];
    if (!chapter || (chapter.p ?? 0) < .995) return null;
    const section = chapter.section;
    let node = target instanceof Element ? target : null;
    let exhausted = null;
    while (node && node !== section) {
      if (section.contains(node) && isScrollRegion(node)) {
        if (canScrollNode(node, dir)) return node;
        exhausted = exhausted || node;
      }
      node = node.parentElement;
    }
    for (const candidate of section.querySelectorAll(PRIMARY_SCROLLERS)) {
      if (isScrollRegion(candidate) && canScrollNode(candidate, dir)) return candidate;
    }
    return exhausted;
  }

  function handleWheel(event) {
    if (!enabled || event.ctrlKey || !media.matches || document.querySelector('dialog[open]')) return;
    if (hero.classList.contains('show-cargo')) return;
    const raw = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? view : 1);
    const dir = Math.sign(raw);
    if (!dir) return;
    const now = performance.now();
    const region = scrollRegion(event.target, dir);
    if (region) {
      if (canScrollNode(region, dir)) {
        // Pointer over the region keeps native scrolling; elsewhere route the
        // wheel delta into the region so the chapter still scrolls.
        if (event.target instanceof Node && region.contains(event.target)) {
          innerGestureUntil = now + 320;
          return;
        }
        event.preventDefault();
        region.scrollTop += raw;
        innerGestureUntil = now + 320;
        return;
      }
      // At the end of the chapter content: swallow the rest of this gesture
      // (trackpad momentum) so it cannot chain into a chapter transition.
      if (now < innerGestureUntil) {
        event.preventDefault();
        innerGestureUntil = now + 320;
        return;
      }
    }
    if (!stops.length) return;
    const y = window.scrollY;
    const last = stops[stops.length - 1];
    const inZone = y <= last + 2;

    if (stepping || (dir > 0 && wheelLocked)) {
      if (inZone && !(dir < 0 && y <= 2)) {
        event.preventDefault();
        if (dir > 0) armWheelLock();
      }
      return;
    }

    if (dir < 0) {
      if (y <= 2) return;
      event.preventDefault();
      clearTimeout(wheelUnlock);
      wheelLocked = false;
      const target = nextStopFor(y, -1);
      if (target !== null) animateStep(target, true);
      return;
    }

    if (y >= last - 1.5) {
      event.preventDefault();
      return;
    }

    event.preventDefault();
    if (dir !== wheelDir) { wheelDir = dir; wheelBurst = 0; }
    wheelBurst += Math.abs(raw);
    clearTimeout(wheelReset);
    wheelReset = setTimeout(() => { wheelBurst = 0; wheelDir = 0; }, 170);
    if (wheelBurst < 3) return;
    wheelBurst = 0;
    const target = nextStopFor(y, 1);
    if (target !== null) animateStep(target);
  }

  function handleStepKey(event) {
    if (event.key==='Escape' && stepping) {cancelStep();return;}
    if (!enabled || !media.matches || stepping || document.querySelector('dialog[open]')) return;
    if (hero.classList.contains('show-cargo')) return;
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;
    const target = event.target;
    const interactive = target?.closest?.('a, button, summary, input, select, textarea, [role="button"], [contenteditable]');
    const tag = target?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target?.isContentEditable) return;
    let dir = 0;
    if (event.key === 'PageDown') dir = 1;
    else if (event.key === 'PageUp') dir = -1;
    else if (!interactive) {
      if (event.key === 'ArrowDown') dir = 1;
      else if (event.key === 'ArrowUp') dir = -1;
      else if (event.key === ' ') dir = event.shiftKey ? -1 : 1;
    }
    if (!dir) return;
    // Keyboard scrolling inside a chapter's own scroll region comes first,
    // exactly like the wheel, so arrows can read a long case or paper panel.
    const activeSection = activeIndex >= 0 ? chapters[activeIndex].section : null;
    const keyRegion = activeSection && target instanceof Node && activeSection.contains(target)
      ? scrollRegion(target, dir) : null;
    if (keyRegion && canScrollNode(keyRegion, dir)) return;
    const y = window.scrollY;
    const last = stops[stops.length - 1];
    if (dir < 0 && y <= 2) return;
    if (y > last + 2) return;
    const next = nextStopFor(y, dir);
    if (next === null) return;
    event.preventDefault();
    animateStep(next);
  }

  function handleTouchStart(event) {
    if (!enabled || !media.matches || stepping || wheelLocked || event.touches.length !== 1) return;
    if (hero.classList.contains('show-cargo')) return;
    if (event.target?.closest?.('a, button, summary, input, select, textarea, label, [role="button"]')) return;
    touchStart = { x: event.touches[0].clientX, y: event.touches[0].clientY };
  }

  function handleTouchMove(event) {
    if (!touchStart || !enabled || stepping || !media.matches || event.touches.length !== 1) return;
    const dx = event.touches[0].clientX - touchStart.x;
    const dy = event.touches[0].clientY - touchStart.y;
    if (Math.abs(dy) < 30 || Math.abs(dx) > Math.abs(dy)) return;
    const dir = dy < 0 ? 1 : -1;
    const y = window.scrollY;
    const last = stops[stops.length - 1];
    if (dir > 0 && y >= last - 1.5) return;
    if (dir < 0 && y <= 2) return;
    const next = nextStopFor(y, dir);
    if (next === null) return;
    event.preventDefault();
    touchStart = null;
    animateStep(next);
  }

  function handleTouchEnd() {
    touchStart = null;
  }

  function measure() {
    cancelStep();
    const nextEnabled = media.matches;
    if (nextEnabled && !deck) build();
    if (!nextEnabled) {
      enabled = false;
      teardown();
      return;
    }
    enabled = true;
    view = window.innerHeight;
    const oldTurn = turn;
    const oldTop = deck.getBoundingClientRect().top + window.scrollY;
    const oldLocal = oldTurn ? (window.scrollY - oldTop) / oldTurn : 0;
    turn = Math.round(Math.max(560, view * 1.04));
    closeSpan = Math.round(turn * .26);
    openSpan = Math.round(turn * .62);
    // Keep the sticky hero shell pinned behind the deck while Research opens
    // directly over the final container interior frame.
    const hold = Math.round(view * .03);
    const deckOverlap = view + openSpan + hold + 24;
    deck.style.marginTop = -deckOverlap + 'px';
    main.style.setProperty('--chapter-turn', turn + 'px');
    main.style.setProperty('--chapter-hold', (openSpan + 2 * hold + 24) + 'px');
    deck.style.height = (turn * (chapters.length - 1) + openSpan + view) + 'px';
    const top = deck.getBoundingClientRect().top + window.scrollY;
    deckTop = top;
    maxScroll = Math.max(0, document.documentElement.scrollHeight - view);
    heroEndStop = Math.max(0, Math.min(maxScroll, Math.round(top - hold)));
    openStops = [];
    stops = [];
    const clampStop = value => Math.max(0, Math.min(maxScroll, Math.round(value)));
    for (let i = 0; i < chapters.length; i++) {
      const boundary = top + i * turn;
      const open = Math.min(maxScroll, Math.ceil(boundary + openSpan + 2));
      openStops.push(open);
      stops.push(open);
    }
    stops = [...new Set(stops.map(clampStop))].sort((a, b) => a - b);
    if (oldTurn && window.scrollY >= oldTop && oldLocal >= 0 && oldLocal < chapters.length) {
      window.scrollTo(0, top + oldLocal * turn);
    }
    for (const chapter of chapters) { chapter.p = -1; chapter.veiled = null; chapter.match = null; }
    activeIndex = -1;
    draw();
  }

  function destination(node) {
    if (!enabled || !node || !deck) return null;
    const chapter = chapters.find(entry => entry.section.contains(node));
    if (!chapter) return null;
    const index = chapters.indexOf(chapter);
    return openStops[index] ?? null;
  }

  const jumpToHash = () => {
    cancelStep();
    const node = document.getElementById(location.hash.slice(1));
    const y = destination(node);
    if (y !== null) {
      window.scrollTo(0, y);
      draw();
    }
  };

  main.addEventListener('focusin', event => {
    if (!enabled) return;
    const chapter = chapters.find(entry => entry.section.contains(event.target));
    if (!chapter || chapter.live) return;
    const y = destination(event.target);
    if (y !== null) {
      cancelStep();
      window.scrollTo(0, y);
      draw();
    }
  });

  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    const anchor = event.target.closest('a[href^="#"]');
    if (!anchor || anchor.matches('[data-atlas-select]')) return;
    const node = document.getElementById(anchor.hash.slice(1));
    const y = destination(node);
    if (y === null) return;
    event.preventDefault();
    cancelStep();
    if (location.hash !== anchor.hash) history.pushState(null, '', anchor.hash);
    window.scrollTo(0, y);
    draw();
    node.focus({ preventScroll: true });
  });

  addEventListener('wheel', handleWheel, { passive: false });
  addEventListener('keydown', handleStepKey);
  addEventListener('touchstart', handleTouchStart, { passive: true });
  addEventListener('touchmove', handleTouchMove, { passive: false });
  addEventListener('touchend', handleTouchEnd, { passive: true });
  addEventListener('touchcancel', handleTouchEnd, { passive: true });
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', measure, { passive: true });
  addEventListener('hashchange', jumpToHash);
  media.addEventListener('change', measure);
  const sizes = new ResizeObserver(measure);
  sizes.observe(hero);
  chapters.forEach(({ section }) => sizes.observe(section));
  measure();
  if (location.hash) requestAnimationFrame(jumpToHash);
  return {
    destination,
    draw,
    sailHero: () => {
      if (!enabled || !stops.length) return false;
      animateStep(stops[0]);
      return true;
    },
    sections: source,
  };
}
