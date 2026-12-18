import gsap from 'gsap';
import { DIVE_FRACTION, SAIL_END_FRACTION, voyageTiming } from './voyageTiming.js';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SCENARIO_DATA } from '../harbor/scenarios.js';
import { scrambleText } from './textMotion.js';

gsap.registerPlugin(ScrollTrigger);

export function initHeroMotion(scrollSystem, stages) {
  const hero = document.querySelector('.hero');
  const shell = hero?.querySelector('.hero-shell');
  const report = hero?.querySelector('.report');
  const voyage = hero?.querySelector('.voyage');

  if (!hero || !shell) return;

  const tallEnough = matchMedia('(min-height: 521px)');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let lastFrac = -1;
  let sailRaf = 0;

  function applyFraction(fraction) {
    if (lastFrac === fraction) return;
    lastFrac = fraction;

    const fixed = reduced.matches;
    const diving=!fixed&&hero.dataset.webglStatus==='active'&&tallEnough.matches;
    const depth=diving?Math.min(1,Math.max(0,(fraction-DIVE_FRACTION)/(1-DIVE_FRACTION))):0;
    hero.dataset.dive=depth;
    hero.style.setProperty('--dive',depth);
    if(diving)fraction=Math.min(1,fraction/SAIL_END_FRACTION);
    const arrived = fixed || fraction >= (diving ? .88 : .56);
    hero.classList.toggle('arrived', arrived);
    if (report) report.inert = !arrived || depth>.08;
    if (voyage) voyage.inert = arrived || fraction >= 0.22;

    hero.style.setProperty('--sail', fraction.toFixed(4));
    hero.dispatchEvent(new CustomEvent('sail', { detail: fraction }));
  }

  // Keep native page scrolling. Smooth only the camera and hoist clock,
  // so a mouse wheel detent cannot jump straight through a pickup.
  let target=0, playhead=0, moving=false;
  function advance(_,elapsed){
    const dt=Math.min(50,elapsed)*.001;
    const diff=target-playhead;
    const rate=1.35;
    playhead+=Math.sign(diff)*Math.min(rate*dt,Math.abs(diff)*(1-Math.exp(-13*dt)));
    if(Math.abs(target-playhead)<.00008){
      playhead=target;
      moving=false;
      gsap.ticker.remove(advance);
    }
    applyFraction(playhead);
  }
  function seek(value,snap=false){
    target=reduced.matches?1:value;
    const stepping=document.querySelector('main')?.classList.contains('is-stepping');
    if(snap||sailRaf||stepping||reduced.matches||document.hidden||hero.getBoundingClientRect().bottom<=0){
      gsap.ticker.remove(advance);
      moving=false;
      applyFraction(playhead=target);
    }else if(!moving){
      moving=true;
      gsap.ticker.add(advance,false,true);
    }
  }
  const trigger=ScrollTrigger.create({
    trigger:hero,start:'top top',end:()=>{
      const hold=parseFloat(getComputedStyle(hero).getPropertyValue('--chapter-hold'))||0;
      return '+='+Math.max(1,hero.offsetHeight-shell.offsetHeight-hold);
    },
    onUpdate:self=>seek(self.progress)
  });
  function syncSize(){
    lastFrac=-1;
    seek(trigger.progress,true);
  }
  reduced.addEventListener('change',syncSize);
  window.addEventListener('resize',syncSize);
  syncSize();

  // "Follow the ship" plays the whole crossing as one slow, eased sail: out of
  // the harbour, dock, tunnel dive, and straight through the circular reveal
  // onto the open Research chapter. Any wheel, touch or key input hands control
  // back to the reader immediately.
  function stopSail(){
    if(sailRaf){cancelAnimationFrame(sailRaf);sailRaf=0;hero.classList.remove('in-transit')}
  }
  function sailTo(target){
    stopSail();
    const start=window.scrollY;
    const distance=target-start;
    if(reduced.matches||Math.abs(distance)<2){
      window.scrollTo(0,target);
      return;
    }
    const diveEnd = trigger.end;
    const diveStart = trigger.start + (diveEnd - trigger.start) * DIVE_FRACTION;
    const timing = voyageTiming(start, target, diveStart, diveEnd);
    hero.classList.add('in-transit');
    const t0=performance.now();
    const frame=now=>{
      const elapsed = now - t0;
      window.scrollTo(0,timing.position(elapsed));
      ScrollTrigger.update();
      stages?.draw?.();
      if(elapsed<timing.duration)sailRaf=requestAnimationFrame(frame);
      else{stopSail();window.scrollTo(0,target);ScrollTrigger.update();stages?.draw?.();}
    };
    sailRaf=requestAnimationFrame(frame);
  }
  for(const type of ['wheel','touchstart','pointerdown','keydown']){
    window.addEventListener(type,e=>{ if(!e.target.closest?.('.transit-skip')) stopSail(); },{passive:true});
  }
  hero.querySelector('.transit-skip')?.addEventListener('click', stopSail);
  const followLink = hero.querySelector('.voyage a[href="#arrival"]');
  if (followLink) {
    followLink.addEventListener('click', (e) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      if (stages?.sailHero?.()) return;
      const paper = document.getElementById('publication');
      let target = stages?.destination ? stages.destination(paper) : null;
      if (target === null) {
        const max = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        target = paper
          ? Math.min(max, paper.getBoundingClientRect().top + window.scrollY)
          : (typeof trigger.end === 'number' && trigger.end > 0 ? trigger.end : null);
      }
      if (target === null) return;
      sailTo(target);
    });
  }

  const skipToPaper = hero.querySelector('.voyage a[href="#publication"]');
  if (skipToPaper) {
    skipToPaper.addEventListener('click', (e) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      scrollSystem.scrollTo('#publication');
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
