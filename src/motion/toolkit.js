export function initToolkit() {
  const filterBar = document.getElementById('toolkit-filters');
  const rows = Array.from(document.querySelectorAll('[data-tech-systems]'));
  const status = document.getElementById('toolkit-status');
  if (!filterBar || !rows.length) return;

  const toggle=document.querySelector('.tools-toggle');
  const profile=document.getElementById('about');
  const tools=document.getElementById('toolkit');
  toggle.addEventListener('click',()=>{
    const open=tools.hidden;
    tools.hidden=!open;
    toggle.setAttribute('aria-expanded',String(open));
    toggle.textContent=open?'← Education & résumés':'Tools by project ↗';
    profile.classList.toggle('view-tools',open);
    if(!profile.closest('.chapter-deck'))profile.scrollIntoView({block:'start'});
  });

  const buttons = Array.from(filterBar.querySelectorAll('button[data-filter]'));

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.filter;
      const filtering = target !== 'all';
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));

      let matchCount = 0;
      rows.forEach((row) => {
        const systems = (row.dataset.techSystems || '').split(/\s+/);
        const match = !filtering || systems.includes(target);
        row.hidden = filtering && !match;
        row.classList.toggle('is-matched', filtering && match);
        row.classList.toggle('is-dimmed', filtering && !match);
        if (match) matchCount++;
      });

      if (status) {
        status.textContent = filtering
          ? `Showing ${matchCount} of ${rows.length} groups used in ${btn.textContent.trim()}`
          : `Showing all ${rows.length} skill groups`;
      }
    });
  });
}
