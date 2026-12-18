import {boundary} from './india.js';

export function initRoute(){
  const section=document.querySelector('#experience'),list=section.querySelector('.exp-list');
  list.removeAttribute('data-stagger');
  const jobs=[...list.children];
  const cities=[['Bengaluru',77.59,12.97],['Manipal',74.79,13.35]];
  const [[bx,by],[mx,my]]=cities.map(([,x,y])=>[(x-68)*18,(38-y)*20]);
  section.classList.add('route-ready');list.className='route-records';
  const layout=document.createElement('div');layout.className='india-layout';
  layout.innerHTML=`<figure class="india">
    <svg viewBox="-58 -5 676 669" role="img" aria-label="India with a line connecting Manipal on the west coast of Karnataka to Bengaluru inland">
      <defs>
        <pattern id="graticule" width="90" height="100" patternUnits="userSpaceOnUse"><path d="M90 0H0V100" stroke="#b4dfff" stroke-opacity=".14" fill="none"/></pattern>
        <linearGradient id="land" x2=".7" y2="1"><stop stop-color="#6ca8fc"/><stop offset="1" stop-color="#1847cd"/></linearGradient>
      </defs>
      <path fill="url(#graticule)" d="M-58 -5H618V664H-58Z"/>
      <g class="india-land">
        <path d="${boundary}" fill="url(#land)" stroke="#a8d8ff" stroke-width="1.2" vector-effect="non-scaling-stroke"/>
        <text x="196" y="287" class="nation">INDIA</text>
        <path class="itinerary" d="M${bx} ${by} Q149 470 ${mx} ${my}" fill="none" stroke="#fff" stroke-width="2.6" vector-effect="non-scaling-stroke"/>
      </g>
      <g class="india-label" transform="translate(${bx} ${by})"><path d="M0 0L40 27H69"/><circle r="7"/><text x="78" y="36">Bengaluru</text></g>
      <g class="india-label" transform="translate(${mx} ${my})"><path d="M0 0L-28 -29H-48"/><circle r="7"/><text text-anchor="end" x="-54" y="-21">Manipal</text></g>
    </svg>
    <figcaption>India · <a href="https://github.com/datameet/maps/tree/master/Country" target="_blank" rel="noopener noreferrer">DataMeet boundaries ↗</a></figcaption></figure>
    <div class="positions"><div class="cities" role="group" aria-label="Experience by city"><button>All India</button>${cities.slice(0, jobs.length).map(([name])=>`<button>${name}</button>`).join('')}</div></div>`;
  layout.lastElementChild.append(list);
  section.querySelector('.wrap').append(layout);
  const buttons=[...layout.querySelectorAll('button')];
  const labels=[...layout.querySelectorAll('.india-label')];
  const land=layout.querySelector('.india-land');
  function pick(n){
    buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));
    jobs.forEach((job,i)=>{job.hidden=n!==0&&n!==i+1;job.className='route-record'});
    const scale=n?3.7:1,x=n?278-(bx+mx)*.5*scale:0,y=n?330-(by+my)*.5*scale:0;
    land.style.transform='translate('+x+'px,'+y+'px) scale('+scale+')';
    labels.forEach((label,i)=>{
      label.style.transform='translate('+(x+scale*(i?mx:bx))+'px,'+(y+scale*(i?my:by))+'px)';
      label.classList.toggle('muted',n!==0&&i+1!==n);
    });
  }
  buttons.forEach((b,i)=>b.onclick=()=>pick(i));
  labels.forEach((g,i)=>{ if(i<jobs.length) g.onclick=()=>pick(i+1); else g.style.cursor='default'; });
  pick(0);
}
