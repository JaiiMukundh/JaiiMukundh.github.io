import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SCENARIO_DATA } from '../harbor/scenarios.js';
import { scrambleText } from './textMotion.js';

gsap.registerPlugin(ScrollTrigger);

export function initHeroMotion(scrollSystem) {
  const hero = document.querySelector('.hero');
  const shell = hero?.querySelector('.hero-shell');
  const report = hero?.querySelector('.report');
  const voyage = hero?.querySelector('.voyage');

  const workSection = document.getElementById('work');

  if (!hero || !shell) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let lastFrac = -1;

  function applyFraction(fraction) {
    if (Math.abs(lastFrac - fraction) < 0.0005) return;
    lastFrac = fraction;

    const fixed = reduced.matches || window.innerHeight <= 520;
    const diving=!fixed&&hero.dataset.webglStatus==='active'&&innerHeight>=680;
    const depth=diving?Math.max(0,(fraction-.57)/.43):0;
    hero.dataset.dive=depth;
    hero.style.setProperty('--dive',depth);
    workSection?.style.setProperty('--entry',diving?Math.min(1,Math.max(0,(depth-.83)/.15)):1);
    if(diving)fraction=Math.min(1,fraction/.54);
    const arrived = fixed || fraction >= 0.56;
    hero.classList.toggle('arrived', arrived);
    if (report) report.inert = !arrived || depth>.08;
    if (voyage) voyage.inert = arrived || fraction >= 0.22;

    hero.style.setProperty('--sail', fraction.toFixed(4));
    hero.dispatchEvent(new CustomEvent('sail', { detail: fraction }));


  }

  window.addEventListener('resize',()=>{
    lastFrac=-1;
    applyFraction(reduced.matches?1:Math.max(0,Math.min(1,-hero.getBoundingClientRect().top/Math.max(1,hero.offsetHeight-shell.offsetHeight))));
  });
  if (reduced.matches) {
    applyFraction(1);
  } else {
    ScrollTrigger.create({
      trigger: hero,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => applyFraction(self.progress),
    });
    applyFraction(0);
  }

  const followLink = hero.querySelector('.voyage a[href="#arrival"]');
  if (followLink) {
    followLink.addEventListener('click', (e) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      scrollSystem.scrollTo('#arrival');
    });
  }

  const skipWork = hero.querySelector('.voyage a[href="#work"]');
  if (skipWork) {
    skipWork.addEventListener('click', (e) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      scrollSystem.scrollTo('#work');
    });
  }

  // Scenario Switcher (ShipmentDelay / FacilityHalt / NoEvent)
  const port = document.querySelector('.port');
  const controls = port?.querySelector('.scenarios');
  const captionQuote = port?.querySelector('.caption p');
  const captionLabel = port?.querySelector('.caption strong');

  if (port && controls) {
    controls.hidden = false;
    const buttons = Array.from(controls.querySelectorAll('button'));
    buttons.forEach((btn, i) => {
      btn.addEventListener('click', () => {
        const sc = SCENARIO_DATA[i];
        if (!sc) return;
        buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        if (captionQuote) captionQuote.innerHTML = `“${sc.headline}”`;
        if (captionLabel) scrambleText(captionLabel, sc.key, 420);
        port.dataset.example = String(i);
        port.dispatchEvent(new Event('scenario'));

        if (!reduced.matches && captionQuote) {
          gsap.fromTo(
            captionQuote,
            { clipPath: 'inset(0 100% 0 0)', opacity: 0.2, y: 8 },
            { clipPath: 'inset(0 0% 0 0)', opacity: 1, y: 0, duration: 0.48, ease: 'power3.out' }
          );
        }
      });
    });
  }
}
