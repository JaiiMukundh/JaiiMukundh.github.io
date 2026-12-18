// Cargo stays fastened to the deck while the project manifest is open.
export function cargoIndex(hero) {
  const toggle=hero.querySelector('.cargo-toggle');
  const panel=hero.querySelector('.cargo-index');
  const projects=[...document.querySelectorAll('[data-atlas-select]')];

  let open=false;
  projects.forEach(link=>{
    const button=document.createElement('button');
    button.type='button';
    button.innerHTML=link.innerHTML;
    button.addEventListener('click',()=>{
      setOpen(false);
      link.click();
      link.focus({preventScroll:true});
    });
    panel.append(button);
  });
  function setOpen(next) {
    open=next;
    hero.classList.toggle('show-cargo',open);
    panel.inert=!open;
    toggle.setAttribute('aria-expanded',String(open));
    toggle.textContent=open?'Close projects ×':'Explore cargo ↗';
  }
  hero.querySelector('canvas').addEventListener('webglcontextlost',()=>setOpen(false));
  toggle.hidden=false;
  toggle.addEventListener('click',()=>setOpen(!open));
  hero.addEventListener('sail',e=>{if(open&&e.detail>.09)setOpen(false)});
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&open){setOpen(false);toggle.focus();}
  });
}
