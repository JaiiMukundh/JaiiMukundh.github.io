import gsap from 'gsap';

export function initCursor() {
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!fine.matches || reduced.matches) return;

  const cursor = document.createElement('div');
  cursor.className = 'custom-cursor';
  cursor.setAttribute('aria-hidden', 'true');
  document.body.appendChild(cursor);

  const moveX = gsap.quickTo(cursor, 'x', { duration: 0.24, ease: 'power3.out' });
  const moveY = gsap.quickTo(cursor, 'y', { duration: 0.24, ease: 'power3.out' });

  window.addEventListener(
    'pointermove',
    (e) => {
      cursor.classList.add('is-active');
      moveX(e.clientX);
      moveY(e.clientY);
    },
    { passive: true }
  );

  document.addEventListener('pointerleave', () => cursor.classList.remove('is-active'));

  const interactiveSelector = 'a, button, summary, [data-magnetic]';
  document.addEventListener('pointerover', (e) => {
    const target = e.target.closest(interactiveSelector);
    if (target) cursor.classList.add('is-hover');
  });
  document.addEventListener('pointerout', (e) => {
    const target = e.target.closest(interactiveSelector);
    if (target) cursor.classList.remove('is-hover');
  });

  // Subtle tactile magnetic pull on buttons & controls
  document.querySelectorAll('.menu-toggle, .freeze, .scenarios button, .copy-email-btn, .btn-solid, .btn-line').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const dx = ((e.clientX - r.left) / r.width - 0.5) * 8;
      const dy = ((e.clientY - r.top) / r.height - 0.5) * 6;
      gsap.to(el, { x: dx, y: dy, duration: 0.28, ease: 'power2.out' });
    });
    el.addEventListener('pointerleave', () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.4, ease: 'elastic.out(1, 0.5)' });
    });
  });
}
