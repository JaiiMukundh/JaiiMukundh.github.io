import gsap from 'gsap';

export function initToolkit() {
  const filterBar = document.getElementById('toolkit-filters');
  const rows = Array.from(document.querySelectorAll('[data-tech-systems]'));
  const status = document.getElementById('toolkit-status');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!filterBar || !rows.length) return;

  const buttons = Array.from(filterBar.querySelectorAll('button[data-filter]'));

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.filter;
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));

      // First: capture current bounding positions for smooth FLIP glide
      const firstRects = new Map();
      rows.forEach((r) => {
        if (!r.hidden) firstRects.set(r, r.getBoundingClientRect().top);
      });

      let visibleCount = 0;
      const appearing = [];
      rows.forEach((row) => {
        const systems = (row.dataset.techSystems || '').split(/\s+/);
        const match = target === 'all' || systems.includes(target);
        const wasHidden = row.hidden;
        row.classList.toggle('is-dimmed', !match);
        row.hidden = target !== 'all' && !match;
        if (match) {
          visibleCount++;
          if (wasHidden) appearing.push(row);
        }
      });

      // Last + Invert + Play
      if (!reduced.matches) {
        rows.forEach((row, idx) => {
          if (row.hidden) return;
          const prevTop = firstRects.get(row);
          if (prevTop !== undefined) {
            const dy = prevTop - row.getBoundingClientRect().top;
            if (Math.abs(dy) > 1) {
              gsap.fromTo(
                row,
                { y: dy },
                { y: 0, duration: 0.52, ease: 'expo.out', clearProps: 'transform' }
              );
            }
          } else if (appearing.includes(row)) {
            gsap.fromTo(
              row,
              { opacity: 0, x: -18, clipPath: 'inset(0 100% 0 0)' },
              {
                opacity: 1,
                x: 0,
                clipPath: 'inset(0 0% 0 0)',
                duration: 0.44,
                delay: (idx % 4) * 0.04,
                ease: 'power3.out',
              }
            );
          }
        });
      }

      if (status) {
        status.textContent = target === 'all'
          ? `Showing all ${rows.length} stack components`
          : `Showing ${visibleCount} components used in ${btn.textContent.trim()}`;
      }
    });
  });
}
