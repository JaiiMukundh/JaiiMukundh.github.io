import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function createScrollSystem(onTick) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let lenis = null;

  function initLenis() {
    if (reduced.matches || lenis) return;
    lenis = new Lenis({
      duration: 1.12,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.92,
      touchMultiplier: 1.0,
    });
    lenis.on('scroll', ScrollTrigger.update);
  }

  function destroyLenis() {
    if (!lenis) return;
    lenis.destroy();
    lenis = null;
  }

  initLenis();

  gsap.ticker.add((timeSec) => {
    const ms = timeSec * 1000;
    if (lenis) lenis.raf(ms);
    if (onTick) onTick(performance.now());
  });
  gsap.ticker.lagSmoothing(0);

  reduced.addEventListener('change', () => {
    if (reduced.matches) destroyLenis();
    else initLenis();
    ScrollTrigger.refresh();
  });

  function scrollTo(target, offset = 0) {
    const el = typeof target === 'string' ? document.querySelector(target) : target;
    if (!el) return;
    if (lenis && !reduced.matches) {
      lenis.scrollTo(el, { offset, duration: 1.15 });
    } else {
      el.scrollIntoView({ behavior: reduced.matches ? 'instant' : 'smooth' });
    }
  }

  function pause() {
    if (lenis) lenis.stop();
  }

  function resume() {
    if (lenis) lenis.start();
  }

  function seek(el,offset){
    if(lenis)lenis.scrollTo(el,{offset,immediate:true});
    else window.scrollTo({top:el.getBoundingClientRect().top+scrollY+offset,behavior:"instant"});
  }
  return { seek, scrollTo, pause, resume, reduced };
}
