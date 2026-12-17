// Each project opens directly onto a result or a small, labelled local example.
export function initProjects(scroll){
  const links=[...document.querySelectorAll('[data-atlas-select]')];
  const cases=links.map(a=>document.querySelector(a.hash));
  const bar=document.querySelector('.project-index');
  let active=-1;
  function highlight(i){
    if(active===i)return;
    active=i;
    links.forEach((a,j)=>j===i?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));
    const a=links[i];
    bar.scrollLeft+=a.getBoundingClientRect().left-bar.getBoundingClientRect().left+(a.offsetWidth-bar.clientWidth)/2;
  }
  links.forEach((a,i)=>a.addEventListener('click',e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
    e.preventDefault();
    if(location.hash!==a.hash)history.pushState(null,'',a.hash);
    scroll.seek(cases[i],-bar.parentElement.offsetHeight);
    cases[i].focus({preventScroll:true});highlight(i);
  }));
  function move(n){links[(active+n+links.length)%links.length].click()}
  for(const [cls,n] of [['back',-1],['forward',1]]){
    const b=document.querySelector('.project-'+cls);b.hidden=false;b.onclick=()=>move(n);
  }
  bar.onkeydown=e=>{
    if(['ArrowLeft','ArrowRight'].includes(e.key)){
      e.preventDefault();move(e.key==='ArrowLeft'?-1:1);links[active].focus({preventScroll:true})
    }
  };
  function update(){
    const i=cases.findLastIndex(a=>a.getBoundingClientRect().top<innerHeight*.38);
    highlight(Math.max(0,i));
  }
  addEventListener('scroll',update,{passive:true});
  const inserts=[
    `<small>Sample report · choose a phrase</small><blockquote>“<button>Heavy fog</button> <button>delayed</button> the vessel’s arrival by <span style="white-space:nowrap"><button>six hours</button>.”</span></blockquote><output></output>`,
    `<small>Next-session forecast error · MAPE</small><strong></strong><div class="choice"><button>Price alone</button><button>With sentiment</button></div><output></output>`,
    `<small>Azure Kubernetes · test results</small><div class="choice"><button>Delete a pod</button><button>60 requests/s</button><button>Data drift</button></div><strong></strong><output></output>`,
    `<small>Booking example · one seat</small><strong>Seat 01</strong><button class="run">Send both requests ↗</button><output>Two requests waiting.</output>`,
    `<small>Sample invoice · check the claim</small><label>Invoice amount <b>₹18,000</b></label><label>Generated amount <b>₹<input type="number" aria-label="Generated amount in rupees" min="0" value="18600"></b></label><output></output><button class="run">Use invoice amount ↗</button>`
  ];
  const panels=cases.map((el,i)=>{
    const text=document.createElement('div');
    text.className='case-copy';
    text.append(...el.children);
    const sample=document.createElement('div');
    sample.className='sample';
    sample.innerHTML=inserts[i];
    sample.querySelector('output').setAttribute('aria-live','polite');
    el.append(text,sample);
    return sample;
  });
  function choices(i,results,start=0){
    const panel=panels[i],buttons=panel.querySelectorAll('button');
    buttons.forEach((b,j)=>b.onclick=()=>{
      buttons.forEach((x,k)=>x.setAttribute('aria-pressed',String(k===j)));
      const [value,detail]=results[j];
      if(value)panel.querySelector('strong').textContent=value;
      panel.querySelector('output').textContent=detail;
    });
    buttons[start].click();
  }
  choices(0,[['','Cause  /  Heavy fog'],['','Event  /  Shipment delay'],['','Duration  /  6 hours']],1);
  choices(1,[['2.715%','Baseline forecast error.'],['2.654%','0.061 percentage points lower. The 95% interval includes zero.']],1);
  choices(2,[['~10 s','Kubernetes replaced the deleted pod. No requests dropped.'],['2 → 6','The service scaled from two replicas to six with no errors.'],['0.835','ROC-AUC after recovery, up from 0.671 under synthetic drift.']]);
  const booking=panels[3],run=booking.querySelector('button');
  let booked=false;
  run.onclick=()=>{
    booked=!booked;
    booking.querySelector('strong').textContent=booked?'Full':'Seat 01';
    booking.querySelector('output').textContent=booked?'A booked the seat. B found no seats left.':'Two requests waiting.';
    run.textContent=booked?'Reset example ↺':'Send both requests ↗';
  };
  const audit=panels[4],amount=audit.querySelector('input');
  function verify(){
    const delta=amount.valueAsNumber-18000;
    audit.querySelector('output').textContent=!Number.isFinite(delta)||!amount.validity.valid?'Enter a whole number of rupees.':delta?'Rejected · ₹'+Math.abs(delta).toLocaleString('en-IN')+(delta>0?' over':' under')+' the invoice amount.':'Amount verified against the invoice.';
  }
  amount.oninput=verify;verify();
  audit.querySelector('button').onclick=()=>{amount.value=18000;verify()};
  update();
  const initial=links.find(a=>a.hash===location.hash);
  if(initial)requestAnimationFrame(()=>initial.click());
}
