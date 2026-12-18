import { initStages } from './motion/stages.js';
import {initRoute} from './motion/route.js';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { mountHarborEngine } from './harbor/HarborEngine.js';
import { createScrollSystem } from './motion/lenisScroll.js';
import { initHeroMotion } from './motion/heroMotion.js';
import { initTextMotion } from './motion/textMotion.js';
import { initCursor } from './motion/cursor.js';
import { initProjects } from './motion/projects.js';
import { initResearch } from './motion/research.js';
import { initToolkit } from './motion/toolkit.js';
import { initClosingAndTypography } from './motion/closing.js';

function boot() {
  let harbor;
  try {
    harbor = mountHarborEngine();
  } catch (error) {
    console.warn('Using the still harbor view.', error);
    document.querySelector('.harbor canvas').hidden=true;
    document.querySelector('.cargo-toggle').hidden=true;
    document.querySelector('.freeze').hidden=true;
  }
  const stages=initStages();
  const scrollSystem = createScrollSystem((nowMs) => {
    if (harbor) harbor.tick(nowMs);
  }, stages);

  initHeroMotion(scrollSystem, stages);
  initRoute();
  initTextMotion();
  initCursor();
  initProjects(scrollSystem);
  initResearch();
  initToolkit();
  initClosingAndTypography();

  // Project switches, filter changes and page loads move the later chapters.
  // Recompute scrub ranges after the layout settles.
  let refresh;
  const dimensions = new ResizeObserver(() => {
    clearTimeout(refresh);
    refresh = setTimeout(() => ScrollTrigger.refresh(), 140);
  });
  [document.querySelector('.hero'),...stages.sections].forEach(el => dimensions.observe(el));
}

if (location.protocol === "file:" && !window.portfolioAssets) {
  window.addEventListener("load", boot, { once:true });
} else if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot, { once: true });
} else {
  boot();
}
