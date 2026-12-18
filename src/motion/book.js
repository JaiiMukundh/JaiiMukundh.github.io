// Unfold the manuscript in place. Keep the page selection shared with the
// methods panel and the magnified reader, including the last unpaired page.
export function createBook({publication, stage, sheet, controls, url, select, zoom}) {
  const book=document.createElement('div');
  book.className='book';
  book.hidden=true;
  const leaves=[0,1].map(()=>{
    const button=document.createElement('button');
    button.type='button';
    button.className='leaf';
    button.innerHTML='<img alt="">';
    button.addEventListener('click',()=>{
      select(Number(button.dataset.page));
      zoom();
    });
    book.append(button);
    return button;
  });
  sheet.after(book);
  const toggle=document.createElement('button');
  toggle.type='button';
  toggle.className='book-toggle';
  controls.after(toggle);
  const motion=matchMedia('(prefers-reduced-motion: no-preference)');
  let opened=false, first=1;
  // Keep the old spread under a two-sided sheet. Both faces share a
  // hinge and the same clock, so the gutter stays closed at ninety degrees.
  function copyLeaf(index) {
    const clone=leaves[index].cloneNode(true);
    clone.inert=true;
    clone.setAttribute('aria-hidden','true');
    clone.classList.add('turning');
    clone.classList.toggle('right',index===1);
    return clone;
  }
  function turn(oldPages,forward,initial) {
    book.querySelectorAll('.turning').forEach(el=>el.remove());
    const side=forward?1:0;
    const dir=forward?-1:1;
    const base=initial?null:oldPages[1-side];
    const front=initial?copyLeaf(0):oldPages[side];
    front.classList.toggle('right',side===1);
    const back=copyLeaf(1-side);
    if(base)book.append(base);
    book.append(front,back);
    const timing={duration:initial?860:690,easing:'cubic-bezier(.32,.04,.21,1)',fill:'both'};
    const hinge=(el,a,b)=>el.animate([
      {transform:'rotateY('+a+'deg)',filter:'brightness(1)'},
      {transform:'rotateY('+((a+b)/2)+'deg)',filter:'brightness(.65)'},
      {transform:'rotateY('+b+'deg)',filter:'brightness(1)'}
    ],timing);
    const outside=hinge(front,0,dir*180);
    const inside=hinge(back,-dir*180,0);
    if(outside.startTime!==null)inside.startTime=outside.startTime;
    inside.onfinish=()=>{base?.remove();front.remove();back.remove();};
  }
  function display(page,initial=false) {
    const old=first;
    first=2*Math.floor((page-1)/2)+1;
    toggle.textContent=opened?'Close book':'Open book';
    toggle.setAttribute('aria-expanded',String(opened));
    if(!opened)return;
    const moving=motion.matches&&(initial||old!==first);
    const previous=moving&&!initial?[copyLeaf(0),copyLeaf(1)]:null;
    for(const [i,leaf] of leaves.entries()){
      const n=first+i;
      leaf.disabled=n>7;
      leaf.dataset.page=n;
      leaf.setAttribute('aria-label',n>7?'End of paper':'Enlarge page '+n);
      const img=leaf.firstElementChild;
      img.hidden=n>7;
      if(n<=7)img.src=url(n);
    }
    if(moving)turn(previous,first>old||initial,initial);
  }
  function setOpen(value,page){
    opened=value;
    publication.classList.toggle('book-open',opened);
    sheet.hidden=opened;
    book.hidden=!opened;
    display(page,opened);
    if(opened)toggle.focus({preventScroll:true});
    if(!stage.closest('.chapter-deck')){
      // Wait until the smaller title has reflowed before aligning the spread.
      requestAnimationFrame(()=>publication.scrollIntoView({block:'start',behavior:'instant'}));
    }
  }
  return {display,setOpen,get opened(){return opened},get first(){return first},toggle};
}
