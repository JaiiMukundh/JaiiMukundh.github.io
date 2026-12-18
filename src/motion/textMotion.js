import gsap from 'gsap';

// Keep labels legible even when the controls are used in quick succession.
export function scrambleText(el, text) {
  if (el) el.textContent = text;
}

export function rollMetric(el) {
  if (!el) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const raw = (el.dataset.rawMetric || el.textContent || '').trim();
  el.dataset.rawMetric = raw;
  if (reduced) {
    el.textContent = raw;
    return;
  }
  const m = raw.match(/^([^0-9.-]*)([0-9]+(?:\.[0-9]+)?)(.*)$/);
  if (!m) return;
  const [, prefix, numStr, suffix] = m;
  const target = parseFloat(numStr);
  const decimals = (numStr.split('.')[1] || '').length;
  const proxy = { val: 0 };
  el._metricTween?.kill();
  el._metricTween = gsap.to(proxy, {
    val: target,
    duration: 0.85,
    ease: 'expo.out',
    onUpdate: () => {
      el.textContent = `${prefix}${proxy.val.toFixed(decimals)}${suffix}`;
    },
    onComplete: () => {
      el.textContent = raw;
    },
  });
}

export function initTextMotion() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reduced.matches) return;

  // The chapter deck supplies the section transitions. Here we only type in
  // the hero role line once, so nothing already on screen has to scroll into
  // place before it can be read.
  const heroMeta = document.querySelector('.hero-role');
  if (heroMeta) {
    gsap.fromTo(
      heroMeta,
      { clipPath: 'inset(0 100% 0 0)', x: -16, opacity: 0 },
      { clipPath: 'inset(0 0% 0 0)', x: 0, opacity: 1, duration: 0.85, ease: 'power4.out', delay: 0.04 }
    );
  }
}
