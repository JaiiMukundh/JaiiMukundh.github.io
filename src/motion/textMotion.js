import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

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
  el._metricTween=gsap.to(proxy, {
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

function splitElementChars(el) {
  if (!el || el.dataset.splitReady === 'true') {
    return el ? Array.from(el.querySelectorAll('.k-char')) : [];
  }
  el.dataset.splitReady = 'true';

  const chars = [];
  const walk = (node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      let text = node.textContent;
      if (!text || !text.trim()) return;
      if (node === el.firstChild) text = text.replace(/^\s+/, '');
      if (node === el.lastChild) text = text.replace(/\s+$/, '');
      text = text.replace(/\s+/g, ' ');
      const frag = document.createDocumentFragment();
      const tokens = text.split(/(\s+)/);
      tokens.forEach((tok) => {
        if (/^\s+$/.test(tok)) {
          frag.appendChild(document.createTextNode(tok));
          return;
        }
        const wordWrap = document.createElement('span');
        wordWrap.className = 'k-word';
        for (const ch of tok) {
          const mask = document.createElement('span');
          mask.className = 'k-mask';
          const span = document.createElement('span');
          span.className = 'k-char';
          span.textContent = ch;
          mask.appendChild(span);
          wordWrap.appendChild(mask);
          chars.push(span);
        }
        frag.appendChild(wordWrap);
      });
      node.replaceWith(frag);
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      Array.from(node.childNodes).forEach(walk);
    }
  };

  Array.from(el.childNodes).forEach(walk);
  return chars;
}

export function initTextMotion() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reduced.matches) return;

  // Launch the lettering from a common vanishing point, then release each
  // letter on its own trajectory as the camera approaches the deck.
  const heroMeta = document.querySelector('.hero-role');
  const glyphs = gsap.utils.toArray('.signature path');
  const hero = document.querySelector('.hero');
  if (glyphs.length) {
    const intro = { progress: 0 };
    const pose = () => {
      const scroll = Number(hero.style.getPropertyValue('--sail') || 0);
      glyphs.forEach((path, i) => {
        const start = Math.abs(i-6)*.055;
        const enter = Math.max(0,1-(intro.progress-start)/.66);
        const exit = gsap.utils.clamp(0,1,(scroll-.016-i*.007)/.17);
        const a = Math.min(1,enter)**4;
        const b = exit*exit;
        const dx = (i-6)*(-54*a+45*b);
        const y = a*(i%2 ? 84:-84)-b*(95+i*4);
        path.style.transform = 'translate('+dx+'px,'+y+'px) rotate('+(a*(i-6)*4-b*10)+'deg) scaleY('+(1-a*.94+b*.58)+')';
        path.style.opacity = 1-Math.max(a,b);
      });
    };
    hero.addEventListener('sail',pose);
    gsap.to(intro,{progress:1,duration:1.55,ease:'none',onUpdate:pose});
    pose();
  }
  if (heroMeta) {
    gsap.fromTo(
      heroMeta,
      { clipPath: 'inset(0 100% 0 0)', x: -16, opacity: 0 },
      { clipPath: 'inset(0 0% 0 0)', x: 0, opacity: 1, duration: 0.85, ease: 'power4.out', delay: 0.04 }
    );
  }

  // Give every section its own typesetting rhythm. The paper title stays in
  // whole words so line breaks and long model names survive narrow screens.
  const entrances = {
    'work-heading': {yPercent: i => i%2 ? -112 : 112, rotationX: -78, scaleY: 1.42},
    'exp-heading': {scaleX: .18, rotationY: 88, xPercent: -50},
    'pub-heading': {clipPath: 'inset(0 100% 0 0)', y: 6},
    'about-heading': {rotation: i=>i%2 ? 25 : -25, yPercent:110},
    'contact-heading': {yPercent: 105, scaleY: .25, skewX: -24}
  };
  document.querySelectorAll('[data-kinetic]').forEach((heading) => {
    const original = heading.textContent.trim();
    const chars = splitElementChars(heading);
    if (!chars.length) return;
    heading.setAttribute('aria-label',original);
    const paper=heading.id==='pub-heading';
    const items=paper?heading.querySelectorAll('.k-word'):chars;
    const trigger={ trigger:heading, start:'top 92%', once:true };
    gsap.from(items, {
      ...entrances[heading.id],
      duration:paper?.52:.92,
      stagger:{amount:paper?.55:.34,from:heading.id==='exp-heading'?'center':'start'},
      ease:paper?'power3.inOut':'expo.out',
      scrollTrigger:trigger
    });

  });

  // 4. Experience Counter-Parallax Columns & Architectural Ink Wipes
  document.querySelectorAll('.exp-row').forEach((row) => {
    const meta = row.querySelector('.exp-meta');
    const detail = row.querySelector('.exp-detail');
    if (meta && detail) {
      gsap.fromTo(
        meta,
        { y: 24 },
        {
          y: -18,
          ease: 'none',
          scrollTrigger: { trigger: row, start: 'top 92%', end: 'bottom 20%', scrub: 0.5 },
        }
      );
      gsap.fromTo(
        detail,
        { clipPath: 'inset(0 18% 0 0)', opacity: 0.2 },
        {
          clipPath: 'inset(0 0% 0 0)',
          opacity: 1,
          ease: 'power2.out',
          scrollTrigger: { trigger: row, start: 'top 86%', end: 'top 42%', scrub: 0.45 },
        }
      );
    }
  });

  // 5. Staggered Blade Reveals for Content Groups
  document.querySelectorAll('[data-stagger]').forEach((group) => {
    const children = Array.from(group.children);
    if (!children.length) return;
    gsap.fromTo(
      children,
      { y: 32, clipPath: 'inset(0 0 28% 0)', opacity: 0 },
      {
        y: 0,
        clipPath: 'inset(0 0 0% 0)',
        opacity: 1,
        duration: 0.72,
        stagger: 0.09,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: group,
          start: 'top 88%',
          once: true,
        },
      }
    );
  });

}
