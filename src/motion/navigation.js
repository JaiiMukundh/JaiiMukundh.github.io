import gsap from 'gsap';

const CHAPTER_BRIEFS = {
  home: {
    code: '00 · Crossing',
    title: 'Port Approach & Event Extraction',
    summary: 'Follow the ship into port or open its cargo to jump to a project.',
  },
  work: {
    code: '01 · Selected Work',
    title: 'Selected projects',
    summary: 'Event extraction, HengSeng time-series checks, Azure AKS MLOps, Exam booking, and RouteSentinel.',
  },
  experience: {
    code: '02 · Experience',
    title: 'FORMCEPT & MIST',
    summary: 'Deep learning and language model engineering internship alongside backend security work.',
  },
  publication: {
    code: '03 · Research',
    title: 'IEEE AIEI 2027 Paper',
    summary: 'Read the paper and compare the base models with the fine-tuned pipeline.',
  },
  about: {
    code: '04 · Profile',
    title: 'MIT Manipal & IIT Madras',
    summary: 'My degrees, both résumés, and where I’ve used each tool.',
  },
  contact: {
    code: '05 · Contact',
    title: 'Open to Internships',
    summary: 'Backend engineering, cloud infrastructure, and applied machine learning roles.',
  },
};

export function initNavigation(scrollSystem) {
  const header = document.getElementById('nav');
  const menuToggle = document.getElementById('menu-toggle');
  const navOverlay = document.getElementById('nav-overlay');
  const navLinks = document.getElementById('nav-links');
  const pageMain = document.getElementById('main-content');
  const pageFooter = document.querySelector('.footer');

  const previewCode = document.getElementById('nav-preview-code');
  const previewTitle = document.getElementById('nav-preview-title');
  const previewBody = document.getElementById('nav-preview-body');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  const updatePreview = (id) => {
    const info = CHAPTER_BRIEFS[id] || CHAPTER_BRIEFS.home;
    if (previewCode) previewCode.textContent = info.code;
    if (previewTitle) previewTitle.textContent = info.title;
    if (previewBody) previewBody.textContent = info.summary;
  };

  const setOpen = (isOpen) => {
    if (!header || !menuToggle || !navOverlay) return;
    header.classList.toggle('open', isOpen);
    document.body.classList.toggle('menu-open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    const lbl = menuToggle.querySelector('.menu-label');
    if (lbl) lbl.textContent = isOpen ? 'Close' : 'Menu';
    navOverlay.setAttribute('aria-hidden', String(!isOpen));

    if (pageMain) pageMain.inert = isOpen;
    if (pageFooter) pageFooter.inert = isOpen;

    if (isOpen) {
      scrollSystem.pause();
      if (!reduced.matches) {
        gsap.fromTo(
          navOverlay.querySelectorAll('.nav-links > a'),
          { y: 26, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.42, stagger: 0.045, ease: 'power3.out', delay: 0.06 }
        );
      }
      navLinks?.querySelector('a')?.focus({ preventScroll: true });
    } else {
      scrollSystem.resume();
    }
  };

  if (menuToggle && navOverlay) {
    menuToggle.addEventListener('click', () => setOpen(!header.classList.contains('open')));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && header.classList.contains('open')) {
        setOpen(false);
        menuToggle.focus();
      }
    });
    header.addEventListener('keydown', (e) => {
      if (e.key !== 'Tab' || !header.classList.contains('open')) return;
      const focusables = [menuToggle, ...navOverlay.querySelectorAll('a[href], button:not([disabled])')];
      const first = focusables[0], last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  }

  const overlayAnchors = Array.from(document.querySelectorAll('#nav-links a[href^="#"]'));
  overlayAnchors.forEach((anchor) => {
    const id = anchor.getAttribute('href').slice(1);
    anchor.addEventListener('mouseenter', () => updatePreview(id));
    anchor.addEventListener('focus', () => updatePreview(id));
    anchor.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      setOpen(false);
      const section=document.getElementById(id);
      if (location.hash!==anchor.hash) history.pushState(null,'',anchor.hash);
      section?.focus({preventScroll:true});
      scrollSystem.scrollTo(section);
    });
  });

  const sections = ['home', 'work', 'experience', 'publication', 'about', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        const best = entries
          .filter((en) => en.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!best) return;
        const activeId = best.target.id;
        overlayAnchors.forEach((a) =>
          a.setAttribute('aria-current', a.getAttribute('href') === `#${activeId}` ? 'page' : 'false')
        );
        updatePreview(activeId);
      },
      { rootMargin: '-28% 0px -56% 0px', threshold: [0, 0.25, 0.5] }
    );
    sections.forEach((s) => obs.observe(s));
  }

  const progressBar = document.getElementById('reading-progress');
  const syncProgress = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const frac = max > 0 ? Math.max(0, Math.min(1, window.scrollY / max)) : 0;
    if (progressBar) progressBar.style.setProperty('--read-progress', frac.toFixed(4));
  };
  window.addEventListener('scroll', syncProgress, { passive: true });
  window.addEventListener('resize', syncProgress);
  syncProgress();
}
