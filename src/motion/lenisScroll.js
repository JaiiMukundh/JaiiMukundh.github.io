import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Native scrolling keeps wheel/touch input one-to-one with the viewport.
// We only keep the scroll helper API for in-page links and chapter controls.
export function createScrollSystem(onTick, stages) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let locked = false;

  window.addEventListener('scroll', () => ScrollTrigger.update(), { passive: true });

  gsap.ticker.add(() => {
    if (onTick) onTick(performance.now());
  });
  gsap.ticker.lagSmoothing(0);

  reduced.addEventListener('change', () => {
    ScrollTrigger.refresh();
  });

  function targetInfo(target, offset) {
    const el = typeof target === 'string' ? document.querySelector(target) : target;
    if (!el) return null;
    const chapterTop = stages.destination(el);
    const top = chapterTop ?? (el.getBoundingClientRect().top + window.scrollY);
    return { top: Math.max(0, top + offset), inChapter: chapterTop !== null };
  }

  function scrollTo(target, offset = 0) {
    const destination = targetInfo(target, offset);
    if (!destination) return;
    window.scrollTo({
      top: destination.top,
      behavior: reduced.matches || destination.inChapter ? 'instant' : 'smooth',
    });
    stages.draw();
  }

  function pause() {
    if (locked) return;
    locked = true;
    document.documentElement.style.overflow = 'hidden';
  }

  function resume() {
    if (!locked) return;
    locked = false;
    document.documentElement.style.overflow = '';
  }

  function seek(el, offset = 0) {
    const destination = targetInfo(el, offset);
    if (!destination) return;
    window.scrollTo({ top: destination.top, behavior: 'instant' });
    stages.draw();
  }

  return { seek, scrollTo, pause, resume, reduced };
}
