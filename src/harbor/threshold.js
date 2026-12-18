import { createPassage, pageHeight, pageX } from './passage.js';
import * as T from 'three';

function rng(seed){
  return ()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
}
function canvas(w,h){
  const c=document.createElement('canvas');c.width=w;c.height=h;return c;
}
function tex(c,anisotropy=8){
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=anisotropy;return t;
}

// Neutral enamel grain: instance colours supply the actual paint.
function paint(seed){
  const S=768,c=canvas(S,S),g=c.getContext('2d');
  const random=rng(seed);
  const img=g.createImageData(S,S);
  const d=img.data;
  for(let i=0;i<d.length;i+=4){
    const v=206+random()*46;
    d[i]=v;d[i+1]=v;d[i+2]=v;d[i+3]=255;
  }
  g.putImageData(img,0,0);
  // Brushed streaks and chipped paint at the panel edges.
  for(let i=0;i<700;i++){
    g.fillStyle='rgba(8,22,48,'+(random()*.11)+')';
    g.fillRect(random()*S,random()*S,random()*4+1,random()*150+20);
  }
  for(let i=0;i<2200;i++){
    const edge=i%2;
    g.fillStyle=random()>.55?'rgba(20,25,38,.32)':'rgba(255,255,255,.42)';
    const y=edge?random()**4*48:S-random()**4*48;
    g.fillRect(random()*S,y,random()*15+1,random()*4.5+1);
  }
  return tex(c,8);
}

// High-resolution 2D-painted steel wall mapped onto the 3D interior. All of
// the lighting, grime, ribs and stencils are baked into the canvas so the
// container reads richly without adding real-time lights or extra polygons.
function interiorWallTexture(){
  const W=2048,H=720,c=canvas(W,H),g=c.getContext('2d');
  const random=rng(713);
  const bg=g.createLinearGradient(0,0,0,H);
  bg.addColorStop(0,'#102344');
  bg.addColorStop(.18,'#183564');
  bg.addColorStop(.56,'#1a396c');
  bg.addColorStop(.88,'#132a50');
  bg.addColorStop(1,'#0d1d38');
  g.fillStyle=bg;g.fillRect(0,0,W,H);

  const ribs=46,rw=W/ribs;
  for(let i=0;i<ribs;i++){
    const x=i*rw;
    const grd=g.createLinearGradient(x,0,x+rw,0);
    grd.addColorStop(0,'rgba(166,210,255,.18)');
    grd.addColorStop(.18,'rgba(142,194,255,.10)');
    grd.addColorStop(.45,'rgba(18,38,76,.08)');
    grd.addColorStop(.68,'rgba(7,16,34,.42)');
    grd.addColorStop(.84,'rgba(12,26,52,.22)');
    grd.addColorStop(1,'rgba(166,210,255,.14)');
    g.fillStyle=grd;g.fillRect(x,0,rw,H);
    g.fillStyle='rgba(196,228,255,.09)';
    g.fillRect(x+rw*.18,0,2,H);
  }

  for(const y of [132,356,588]){
    g.fillStyle='rgba(7,16,34,.52)';g.fillRect(0,y,W,3);
    g.fillStyle='rgba(148,198,255,.14)';g.fillRect(0,y+3,W,2);
    for(let x=24;x<W;x+=54){
      g.fillStyle='rgba(7,16,34,.48)';
      g.beginPath();g.arc(x,y+14,3.2,0,7);g.fill();
      g.fillStyle='rgba(180,218,255,.18)';
      g.beginPath();g.arc(x-1.2,y+12.6,1.5,0,7);g.fill();
    }
  }
  for(const x of [518,1036,1548]){
    g.fillStyle='rgba(7,16,34,.45)';g.fillRect(x,0,3,H);
    g.fillStyle='rgba(148,198,255,.12)';g.fillRect(x+3,0,2,H);
  }

  const wash=g.createLinearGradient(0,0,0,H);
  wash.addColorStop(0,'rgba(124,196,255,.26)');
  wash.addColorStop(.35,'rgba(124,196,255,.10)');
  wash.addColorStop(.75,'rgba(124,196,255,0)');
  g.fillStyle=wash;g.fillRect(0,0,W,H);

  g.save();
  g.globalAlpha=.28;
  g.fillStyle='#9ed4ff';
  g.font='800 86px "Arial Narrow", Arial, sans-serif';
  g.fillText('FCPT 347820 · 45G1',1130,262);
  g.font='700 38px monospace';
  g.fillText('MAX 30 480 KG   TARE 3 800 KG',1134,314);
  g.fillRect(1134,330,456,5);
  g.font='700 30px monospace';
  g.fillText('COASTAL CHANNEL TRANSIT',1134,372);
  g.restore();

  for(let i=0;i<360;i++){
    g.fillStyle=random()>.5?'rgba(6,14,28,.12)':'rgba(164,210,255,.04)';
    g.fillRect(random()*W,random()*H,1+random()*2,12+random()*75);
  }
  const edge=g.createLinearGradient(0,0,0,H);
  edge.addColorStop(0,'rgba(1,8,20,.78)');
  edge.addColorStop(.09,'rgba(4,12,26,.24)');
  edge.addColorStop(.18,'rgba(4,12,26,0)');
  edge.addColorStop(.82,'rgba(4,12,26,0)');
  edge.addColorStop(.93,'rgba(4,12,26,.25)');
  edge.addColorStop(1,'rgba(1,8,20,.8)');
  g.fillStyle=edge;g.fillRect(0,0,W,H);
  const ends=g.createLinearGradient(0,0,W,0);
  ends.addColorStop(0,'rgba(2,9,21,.52)');
  ends.addColorStop(.06,'rgba(2,9,21,0)');
  ends.addColorStop(.94,'rgba(2,9,21,0)');
  ends.addColorStop(1,'rgba(2,9,21,.52)');
  g.fillStyle=ends;g.fillRect(0,0,W,H);
  return tex(c,16);
}

function interiorCeilingTexture(){
  const W=1024,H=448,c=canvas(W,H),g=c.getContext('2d');
  const random=rng(311);
  g.fillStyle='#142b52';g.fillRect(0,0,W,H);
  const ribs=18,rh=H/ribs;
  for(let i=0;i<ribs;i++){
    const y=i*rh;
    const grd=g.createLinearGradient(0,y,0,y+rh);
    grd.addColorStop(0,'rgba(164,212,255,.16)');
    grd.addColorStop(.25,'rgba(124,184,248,.07)');
    grd.addColorStop(.62,'rgba(8,20,42,.32)');
    grd.addColorStop(.86,'rgba(5,12,28,.40)');
    grd.addColorStop(1,'rgba(164,212,255,.12)');
    g.fillStyle=grd;g.fillRect(0,y,W,rh);
  }
  for(const x of [256,512,768]){
    g.fillStyle='rgba(7,16,34,.42)';g.fillRect(x,0,3,H);
    g.fillStyle='rgba(164,212,255,.12)';g.fillRect(x+3,0,2,H);
  }
  // Cool sky-cyan washes cast by the twin ceiling strips.
  for(const y of [H*.33,H*.67]){
    const glow=g.createLinearGradient(0,y-H*.14,0,y+H*.14);
    glow.addColorStop(0,'rgba(124,196,255,0)');
    glow.addColorStop(.45,'rgba(124,196,255,.45)');
    glow.addColorStop(.5,'rgba(226,244,255,.88)');
    glow.addColorStop(.55,'rgba(124,196,255,.45)');
    glow.addColorStop(1,'rgba(124,196,255,0)');
    g.fillStyle=glow;g.fillRect(0,y-H*.14,W,H*.28);
  }
  for(let i=0;i<160;i++){
    g.fillStyle='rgba(8,18,38,'+(random()*.14)+')';
    g.fillRect(random()*W,random()*H,2+random()*16,1+random()*2.5);
  }
  const vignette=g.createLinearGradient(0,0,0,H);
  vignette.addColorStop(0,'rgba(3,10,22,.62)');
  vignette.addColorStop(.16,'rgba(3,10,22,0)');
  vignette.addColorStop(.84,'rgba(3,10,22,0)');
  vignette.addColorStop(1,'rgba(3,10,22,.62)');
  g.fillStyle=vignette;g.fillRect(0,0,W,H);
  const ends=g.createLinearGradient(0,0,W,0);
  ends.addColorStop(0,'rgba(3,10,22,.48)');ends.addColorStop(.08,'rgba(3,10,22,0)');
  ends.addColorStop(.92,'rgba(3,10,22,0)');ends.addColorStop(1,'rgba(3,10,22,.48)');
  g.fillStyle=ends;g.fillRect(0,0,W,H);
  return tex(c,16);
}

function woodFloorTexture(){
  const W=2048,H=896,c=canvas(W,H),g=c.getContext('2d');
  const random=rng(406);
  const planks=11,ph=H/planks;
  for(let i=0;i<planks;i++){
    const y=i*ph;
    const v=(random()-.5)*26;
    g.fillStyle=`rgb(${142+v},${105+v*.82},${63+v*.6})`;
    g.fillRect(0,y,W,ph);
    // Long grain bands.
    for(let n=0;n<64;n++){
      const gy=y+random()*ph,gx=random()*W,gl=60+random()*360;
      g.strokeStyle=random()>.5?'rgba(66,42,20,.15)':'rgba(228,190,136,.12)';
      g.lineWidth=.8+random()*2;
      g.beginPath();g.moveTo(gx,gy);
      g.bezierCurveTo(gx+gl*.3,gy+(random()-.5)*5,gx+gl*.7,gy+(random()-.5)*5,gx+gl,gy+(random()-.5)*3);
      g.stroke();
    }
    if(random()>.25){
      const kx=160+random()*(W-320),ky=y+ph*(.3+random()*.4);
      for(let r=4;r>0;r--){
        g.strokeStyle='rgba(60,36,18,.28)';
        g.lineWidth=1.6;
        g.beginPath();g.ellipse(kx,ky,r*7,r*3.2,0,0,Math.PI*2);g.stroke();
      }
    }
    // Cross joints, screws and plate seams.
    const joints=random()>.4?[240+random()*W*.34,1050+random()*W*.32]:[520+random()*W*.4];
    for(const jx of joints){
      g.fillStyle='rgba(34,22,10,.55)';g.fillRect(jx,y,4,ph);
      g.fillStyle='rgba(238,210,162,.16)';g.fillRect(jx+4,y,2,ph);
      g.fillStyle='rgba(24,18,12,.55)';
      g.beginPath();g.arc(jx-18,y+ph*.2,3,0,7);g.arc(jx+22,y+ph*.8,3,0,7);g.fill();
      g.fillStyle='rgba(240,214,170,.32)';
      g.beginPath();g.arc(jx-19,y+ph*.2-1,1.2,0,7);g.arc(jx+21,y+ph*.8-1,1.2,0,7);g.fill();
    }
    g.fillStyle='rgba(32,20,10,.62)';g.fillRect(0,y,W,4);
    g.fillStyle='rgba(242,210,166,.15)';g.fillRect(0,y+4,W,2);
  }
  // Warm light pool along the aisle centre and cooler door/back ends.
  const pool=g.createLinearGradient(0,0,W,0);
  pool.addColorStop(0,'rgba(8,12,18,.34)');
  pool.addColorStop(.14,'rgba(255,228,186,.05)');
  pool.addColorStop(.48,'rgba(255,226,180,.16)');
  pool.addColorStop(.84,'rgba(255,226,180,.04)');
  pool.addColorStop(1,'rgba(8,12,18,.3)');
  g.fillStyle=pool;g.fillRect(0,0,W,H);
  const center=g.createRadialGradient(W*.48,H*.5,20,W*.48,H*.5,W*.42);
  center.addColorStop(0,'rgba(255,225,172,.18)');
  center.addColorStop(.55,'rgba(255,225,172,.06)');
  center.addColorStop(1,'rgba(255,225,172,0)');
  g.save();g.translate(0,0);g.scale(1,H/W);g.fillStyle=center;g.fillRect(0,0,W,W);g.restore();
  // Painted safety lane markings near both walls.
  for(const yy of [H*.075,H*.925]){
    g.save();
    g.globalAlpha=.34;
    g.strokeStyle='#e9b45e';g.lineWidth=7;
    g.setLineDash([46,22]);
    g.beginPath();g.moveTo(60,yy);g.lineTo(W-60,yy);g.stroke();
    g.restore();
  }
  // Worn stencil lettering down the aisle.
  g.save();
  g.translate(W*.52,H*.44);
  g.globalAlpha=.16;
  g.fillStyle='#2c2116';
  g.font='800 68px "Arial Narrow", Arial, sans-serif';
  g.fillText('KEEP CLEAR · BERTH 04',-40,-4);
  g.font='700 34px monospace';
  g.fillText('FCPT 347820 · 45G1',-40,42);
  g.restore();
  // Scuffs, dust and edge shadow.
  for(let i=0;i<420;i++){
    g.fillStyle='rgba(26,18,10,'+(random()*.09)+')';
    g.fillRect(random()*W,random()*H,random()*32+4,random()*3.2+1);
  }
  const ambient=g.createLinearGradient(0,0,0,H);
  for(const [u,a] of [[0,.82],[.1,.28],[.5,0],[.9,.28],[1,.82]])ambient.addColorStop(u,'rgba(2,8,18,'+a+')');
  g.fillStyle=ambient;g.fillRect(0,0,W,H);
  return tex(c,16);
}

function crateTexture(){
  const S=512,c=canvas(S,S),g=c.getContext('2d');
  const random=rng(88);
  g.fillStyle='#b58d5d';g.fillRect(0,0,S,S);
  // Vertical boards.
  for(let i=0;i<5;i++){
    const x=i*S/5;
    const v=(random()-.5)*20;
    g.fillStyle=`rgb(${186+v},${148+v*.8},${98+v*.6})`;
    g.fillRect(x+2,0,S/5-4,S);
    for(let n=0;n<20;n++){
      g.strokeStyle=random()>.5?'rgba(84,54,26,.15)':'rgba(244,214,170,.12)';
      g.lineWidth=1;
      g.beginPath();g.moveTo(x+random()*S/5,0);g.lineTo(x+random()*S/5,S);g.stroke();
    }
    g.fillStyle='rgba(58,38,20,.45)';g.fillRect(x,0,2,S);
  }
  // Frame battens and corner nails.
  g.fillStyle='#8f6c44';
  for(const [x,y,w,h] of [[0,0,S,34],[0,S-40,S,40],[0,0,32,S],[S-34,0,34,S]])g.fillRect(x,y,w,h);
  g.strokeStyle='rgba(50,32,16,.5)';g.lineWidth=2;
  g.strokeRect(16,16,S-32,S-32);
  g.fillStyle='rgba(36,26,18,.65)';
  for(const x of [12,S-12])for(const y of [12,S-12]){g.beginPath();g.arc(x,y,4.5,0,7);g.fill();}
  // Stencilled crate marks.
  g.save();
  g.translate(S/2,S/2);
  g.rotate(-.045);
  g.globalAlpha=.75;
  g.fillStyle='#2c3a55';
  g.font='800 68px "Arial Narrow", Arial, sans-serif';
  g.textAlign='center';
  g.fillText('FCPT',0,-30);
  g.fillRect(-98,-12,196,5);
  g.font='700 28px monospace';
  g.fillText('FRAGILE · 45G1',0,28);
  g.fillText('347820 1',0,64);
  g.restore();
  // Lit top edge and shaded base.
  const light=g.createLinearGradient(0,0,0,S);
  light.addColorStop(0,'rgba(255,242,212,.2)');
  light.addColorStop(.35,'rgba(255,242,212,0)');
  light.addColorStop(.72,'rgba(34,22,12,0)');
  light.addColorStop(1,'rgba(34,22,12,.34)');
  g.fillStyle=light;g.fillRect(0,0,S,S);
  return tex(c,8);
}

function stripGlowTexture(){
  const W=512,H=128,c=canvas(W,H),g=c.getContext('2d');
  const gx=g.createLinearGradient(0,0,W,0);
  gx.addColorStop(0,'rgba(255,255,255,0)');
  gx.addColorStop(.12,'rgba(255,255,255,.5)');
  gx.addColorStop(.5,'rgba(255,255,255,1)');
  gx.addColorStop(.88,'rgba(255,255,255,.5)');
  gx.addColorStop(1,'rgba(255,255,255,0)');
  g.fillStyle=gx;g.fillRect(0,0,W,H);
  g.globalCompositeOperation='destination-in';
  const gy=g.createLinearGradient(0,0,0,H);
  gy.addColorStop(0,'rgba(255,255,255,0)');
  gy.addColorStop(.5,'rgba(255,255,255,1)');
  gy.addColorStop(1,'rgba(255,255,255,0)');
  g.fillStyle=gy;g.fillRect(0,0,W,H);
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t;
}

function decalTexture(lines,width,height,align='left'){
  const W=512,H=Math.round(512*height/width);
  const c=canvas(W,H),g=c.getContext('2d');
  g.clearRect(0,0,W,H);
  const row=(H-10)/lines.length;
  g.textAlign=align;
  g.textBaseline='middle';
  lines.forEach((s,i)=>{
    const big=i===0;
    const px=Math.min(row*(big?.86:.6),big?74:40);
    g.font=(big?'800 ':'600 ')+px+'px '+(big?'"Bricolage Grotesque", Arial, sans-serif':'monospace');
    g.fillStyle=big?'rgba(240,238,228,.92)':'rgba(228,226,214,.72)';
    const x=align==='center'?W/2:8;
    g.fillText(s,x,5+(i+.5)*row,W-16);
  });
  return tex(c,8);
}

function decal(parent,lines,x,y,z,width,height,side='z',flip=false){
  const c=decalTexture(lines,width,height);
  const mat=new T.MeshStandardMaterial({map:c,transparent:true,depthWrite:false,roughness:.62,metalness:.1,polygonOffset:true,polygonOffsetFactor:-2});
  const m=new T.Mesh(new T.PlaneGeometry(width,height),mat);
  if(side==='z'){m.position.set(x,y,z);if(flip)m.rotation.y=Math.PI;}
  else if(side==='x+'){m.position.set(x,y,z);m.rotation.y=Math.PI/2;}
  else {m.position.set(x,y,z);m.rotation.y=-Math.PI/2;}
  parent.add(m);
  return m;
}

// Folded corrugated panel profile in local (t, depth) space.
const PROFILE=[[0,0],[.28,0],[.4,-1],[.78,-1],[.9,0],[1,0]];
function corrugatedGeometry(kind,params){
  const pos=[],norm=[],uv=[];
  const pushQuad=(a,b,c,d,u0,v0,u1,v1)=>{
    const ab=[b[0]-a[0],b[1]-a[1],b[2]-a[2]];
    const ac=[c[0]-a[0],c[1]-a[1],c[2]-a[2]];
    let n=[ab[1]*ac[2]-ab[2]*ac[1],ab[2]*ac[0]-ab[0]*ac[2],ab[0]*ac[1]-ab[1]*ac[0]];
    const len=Math.hypot(n[0],n[1],n[2])||1;
    n=n.map(v=>v/len);
    pos.push(...a,...b,...c,...a,...c,...d);
    for(let i=0;i<6;i++)norm.push(...n);
    uv.push(u0,v0,u1,v0,u1,v1,u0,v0,u1,v1,u0,v1);
  };
  if(kind==='side'){
    const {side,hx,hy,hzBase,ribs,depth}=params;
    const lo=-hy,hi=hy,span=hi-lo;
    for(let i=0;i<ribs;i++){
      for(let j=0;j<PROFILE.length-1;j++){
        const [f0,d0]=PROFILE[j],[f1,d1]=PROFILE[j+1];
        const t0=(i+f0)/ribs,t1=(i+f1)/ribs;
        const x0=-hx+t0*2*hx,x1=-hx+t1*2*hx;
        const z0=side*(hzBase+d0*depth),z1=side*(hzBase+d1*depth);
        if(side>0)pushQuad([x0,lo,z0],[x1,lo,z1],[x1,hi,z1],[x0,hi,z0],t0,0,t1,1);
        else pushQuad([x1,lo,z1],[x0,lo,z0],[x0,hi,z0],[x1,hi,z1],1-t1,0,1-t0,1);
      }
    }
  }else if(kind==='roof'){
    const {hx,hz,yBase,ribs,depth}=params;
    for(let i=0;i<ribs;i++){
      for(let j=0;j<PROFILE.length-1;j++){
        const [f0,d0]=PROFILE[j],[f1,d1]=PROFILE[j+1];
        const t0=(i+f0)/ribs,t1=(i+f1)/ribs;
        const x0=-hx+t0*2*hx,x1=-hx+t1*2*hx;
        const y0=yBase+d0*depth,y1=yBase+d1*depth;
        pushQuad([x0,y0,-hz],[x0,y0,hz],[x1,y1,hz],[x1,y1,-hz],t0,0,t1,1);
      }
    }
  }else{
    const {xBase,hz,hy,ribs,depth}=params;
    for(let i=0;i<ribs;i++){
      for(let j=0;j<PROFILE.length-1;j++){
        const [f0,d0]=PROFILE[j],[f1,d1]=PROFILE[j+1];
        const t0=(i+f0)/ribs,t1=(i+f1)/ribs;
        const z0=hz-t0*2*hz,z1=hz-t1*2*hz;
        const x0=xBase+d0*depth,x1=xBase+d1*depth;
        pushQuad([x0,-hy,z0],[x1,-hy,z1],[x1,hy,z1],[x0,hy,z0],t0,0,t1,1);
      }
    }
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  geo.setAttribute('normal',new T.Float32BufferAttribute(norm,3));
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  return geo;
}

export function containerEntry(scene, textureLoader){
  const body=new T.Group(),doors=[],handles=[];
  scene.add(body);

  const cube=new T.BoxGeometry(),rod=new T.CylinderGeometry(.5,.5,1,12);
  const enamel=paint(28);
  const woodTex=woodFloorTexture();
  const paintMat=new T.MeshStandardMaterial({map:enamel,roughnessMap:enamel,roughness:.62,metalness:.32,bumpMap:enamel,bumpScale:.00034,envMapIntensity:.8});
  const metalMat=new T.MeshStandardMaterial({roughness:.28,metalness:.82,envMapIntensity:1.2});
  const woodMat=new T.MeshStandardMaterial({map:crateTexture(),roughness:.74,metalness:.04,envMapIntensity:.45});
  const basicMat=new T.MeshBasicMaterial({fog:false});
  const materials=[paintMat,metalMat,woodMat,basicMat];

  const batches=new Map();
  function panel(parent,x,y,z,l,h,w,color,finish=0,axis=''){
    const key=parent.id+'-'+finish+(axis?'round':'flat');
    if(!batches.has(key))batches.set(key,{parent,finish,axis,parts:[]});
    const matrix=new T.Matrix4();
    if(axis==='x')matrix.makeRotationZ(Math.PI/2);
    if(axis==='z')matrix.makeRotationX(Math.PI/2);
    matrix.scale(new T.Vector3(l,h,w));matrix.setPosition(x,y,z);
    batches.get(key).parts.push([matrix,color instanceof T.Color?color:new T.Color(color)]);
  }
  const steel=0xb7c7d8,blue=0x2b4d86,blueDark=0x1c3560,galv=0x8ea2b6,rubber=0x0a111d;

  // ---- Exterior shell: corrugated sides, roof, front wall ----
  const hx=.415,hy=.148,hzBase=.190;

  const shellSide=new T.MeshStandardMaterial({map:enamel,color:blue,roughness:.62,metalness:.32,envMapIntensity:.8});

  for(const side of [-1,1]){
    const geo=corrugatedGeometry('side',{side,hx,hy,hzBase,ribs:15,depth:.0072});
    const m=new T.Mesh(geo,shellSide);m.position.set(0,0,0);body.add(m);
  }
  const roof=new T.Mesh(corrugatedGeometry('roof',{hx,hz:.178,yBase:.152,ribs:13,depth:.006}),shellSide);
  body.add(roof);
  const front=new T.Mesh(corrugatedGeometry('front',{xBase:.424,hz:.178,hy,ribs:11,depth:.007}),shellSide);
  body.add(front);

  // Interior liner walls, ceiling, floor. These use painted 2D canvases
  // (lighting, grime, stencils and rivets baked in) mapped onto the 3D box:
  // the 2.5D finish stays crisp and costs no extra shader passes.
  const wallTex=interiorWallTexture();
  const wallMat=new T.MeshStandardMaterial({map:wallTex,roughness:.44,metalness:.36,envMapIntensity:.8});
  const ceilMat=new T.MeshStandardMaterial({map:interiorCeilingTexture(),roughness:.42,metalness:.38,envMapIntensity:.8});
  const floorMat=new T.MeshStandardMaterial({color:0x112547,roughness:.36,metalness:.62,envMapIntensity:.9});
  const sideGeoL=new T.PlaneGeometry(.806,.284);
  const sideGeoR=new T.PlaneGeometry(.806,.284);
  const wallP=new T.Mesh(sideGeoR,wallMat);wallP.position.set(0,0,.1685);wallP.rotation.y=Math.PI;body.add(wallP);
  const wallN=new T.Mesh(sideGeoL,wallMat);wallN.position.set(0,0,-.1685);body.add(wallN);
  const ceil=new T.Mesh(new T.PlaneGeometry(.806,.334),ceilMat);
  ceil.position.set(0,.1395,0);ceil.rotation.x=Math.PI/2;body.add(ceil);
  const floor=new T.Mesh(new T.BoxGeometry(.812,.007,.337),floorMat);
  floor.position.set(0,-.1405,0);body.add(floor);
  // Interior kick plates, ceiling cross members and spine
  for(const s of [-1,1]){
    panel(body,0,-.130,s*.1645,.806,.018,.006,0x5e6f80);
    panel(body,0,.129,s*.166,.806,.012,.004,0x4c5c6c);
  }
  for(const x of [-.25,-.015,.22])panel(body,x,.1325,0,.016,.012,.332,0x8b979e);
  panel(body,0,.1355,0,.806,.008,.012,0x77848c);

  // Corner posts, rails, castings, forklift pockets and vents
  for(const sx of [-1,1])for(const sz of [-1,1]){
    panel(body,sx*.412,0,sz*.181,.02,.296,.02,blueDark);
    for(const sy of [-1,1]){
      panel(body,sx*.418,sy*.152,sz*.186,.036,.028,.032,galv,1);
      panel(body,sx*.437,sy*.152,sz*.186,.002,.011,.017,rubber);
      panel(body,sx*.418,sy*.152,sz*.203,.017,.011,.002,rubber);
    }
  }
  for(const sz of [-1,1]){
    panel(body,0,.151,sz*.186,.826,.013,.013,blueDark);
    panel(body,0,-.151,sz*.186,.826,.015,.015,0x1d2d52);
    for(const x of [-.21,.21])panel(body,x,-.160,sz*.1875,.105,.026,.005,rubber);
    for(const x of [-.33,.33]){
      for(const k of [-1,0,1])panel(body,x,.126+k*.007,sz*.1908,.03,.004,.002,rubber);
    }
    // Lashing rings along the bottom rail
    for(const x of [-.34,-.17,0,.17,.34])panel(body,x,-.159,sz*.1945,.014,.013,.006,galv,1);
  }
  for(const sx of [-1,1]){
    panel(body,sx*.422,.151,0,.012,.013,.36,blueDark);
    panel(body,sx*.422,-.151,0,.012,.015,.36,0x1d2d52);
  }
  for(const x of [-.32,-.16,0,.16,.32])panel(body,x,-.1575,0,.032,.018,.34,0x1a2434);

  // Door frame: header, jambs and threshold
  panel(body,-.412,.156,0,.034,.036,.076,blueDark);
  for(const z of [-.188,-.170,.170,.188])panel(body,-.412,0,z,.034,.298,.016,blueDark);
  panel(body,-.408,-.156,0,.045,.02,.372,galv);

  // ---- Exterior stencils ----
  decal(body,['FORMCEPT','FCPT 347820 1 · 45G1','MAX 30 480 KG   TARE 3 800 KG'],-.17,.055,.1928,.292,.084,'z');
  decal(body,['FORMCEPT','FCPT 347820 1 · 45G1','MAX 30 480 KG   TARE 3 800 KG'],-.17,.055,-.1928,.292,.084,'z',true);
  const plate=decal(body,['FCPT 347820','45G1 · BERTH 04'],.4298,.035,0,.22,.064,'x+');

  // ---- Interior lighting: overhead LED strips + cove ----
  const stripMap=stripGlowTexture();
  // High-res adhesive placards inside the container walls.
  decal(body,['INSPECTION PASSED','BERTH 04 · 11 / 2026','FCPT 347820 · 45G1'],.292,.078,-.167,.156,.064,'z');
  decal(body,['CARE · HANDLE WITH CARE','BERTH 04 · 45G1'],.292,.078,.167,.132,.038,'z',true);

  // LED strips and cold sapphire cove glow down the container
  const ledMat=new T.MeshBasicMaterial({color:new T.Color(1.15,2.05,3.2),fog:false});
  const glowMat=new T.MeshBasicMaterial({map:stripMap,color:0x7cc4ff,transparent:true,opacity:.58,blending:T.AdditiveBlending,depthWrite:false,fog:false});
  for(const z of [-.056,.056]){
    panel(body,-.02,.1365,z,.765,.009,.027,0x102242);
    const strip=new T.Mesh(new T.BoxGeometry(.74,.004,.013),ledMat);
    strip.position.set(-.02,.1315,z);body.add(strip);
    const card=new T.Mesh(new T.PlaneGeometry(.79,.115),glowMat);
    card.rotation.x=Math.PI/2;card.position.set(-.02,.130,z);body.add(card);
  }
  panel(body,.401,.104,0,.012,.015,.225,0x102242);
  const cove=new T.Mesh(new T.BoxGeometry(.006,.006,.205),ledMat);
  cove.position.set(.397,.104,0);body.add(cove);

  const passage=createPassage(textureLoader);
  body.add(passage.root);

  for(const side of [-1,1]){
    for(let i=0;i<16;i++){
      const x=-.38+i*.05;
      panel(body,x,-.114,side*.164,.003,.003,.002,steel,1,'z');
      panel(body,x,.125,side*.163,.003,.003,.002,steel,1,'z');
    }
    for(let i=0;i<5;i++){
      const x=-.34+i*.17;
      panel(body,x,-.127,side*.157,.025,.017,.006,0x23354a);
      panel(body,x,-.125,side*.152,.016,.003,.004,steel,1);
    }
  }
  for(let i=-8;i<=8;i++)panel(body,-.42,-.144,i*.019,.021,.002,.006,0x4e6076);
  // ---- Doors: right leaf closes over the left, locking bars engage keepers ----
  for(const d of [-1,1]){
    const hinge=new T.Group();body.add(hinge);hinge.position.set(-.438,0,d*.181);
    doors.push([hinge,d]);
    const face=d>0?-.004:-.012;
    const seam=-d*.088;
    const xOut=face-.007;
    // leaf skin, recessed panel and vertical corrugations
    panel(hinge,face,0,seam,.012,.294,.174,blue);
    panel(hinge,xOut,0,seam,.003,.268,.156,0x283b6c);
    for(let j=-2;j<=2;j++)panel(hinge,xOut-.002,j*.052,seam,.002,.036,.148,0x2e4276);
    // perimeter door gasket
    for(const y of [-.144,.144])panel(hinge,face-.006,y,seam,.004,.006,.17,rubber);
    panel(hinge,face-.006,0,-d*.174,.004,.288,.006,rubber);
    if(d>0)panel(hinge,face-.007,0,.003,.006,.288,.008,rubber);
    // inner finished door liner (visible when the leaves swing open)
    panel(hinge,face+.0068,0,seam,.0016,.272,.154,0xa9b2b6);
    for(const j of [-.052,0,.052])panel(hinge,face+.0078,j,seam,.0012,.24,.012,0x8e9aa2);
    // hinge knuckles on the outer edge
    for(const y of [-.12,0,.12]){
      panel(hinge,.006,y,0,.02,.024,.018,steel,1);
      panel(body,-.444,y,d*.181,.012,.014,.012,galv,1);
    }
    // two full-height locking bars per leaf
    for(const t of [0,1]){
      const z=-d*(t?.142:.030);
      const bx=face-.012;
      panel(hinge,bx,0,z,.008,.284,.008,steel,1,'y');
      for(const sy of [-1,1]){
        panel(hinge,bx,sy*.137,z,.014,.014,.026,galv,1);
        panel(hinge,bx,sy*.145,z,.009,.012,.032,steel,1);
        panel(hinge,bx,sy*.142,z+(d>0?.007:-.007),.006,.02,.008,rubber,1);
      }
      for(const y of [-.105,-.052,.028,.098]){
        panel(hinge,bx-.004,y,z,.01,.012,.018,galv,1);
        panel(hinge,bx-.006,y,z,.003,.005,.024,steel,1);
      }
      const handle=new T.Group();
      handle.position.set(bx-.006,t?-.062:-.028,z);hinge.add(handle);handles.push([handle,d,t]);
      panel(handle,0,0,d*(t?-.018:.018),.006,.008,.052,steel,1);
      panel(handle,0,0,d*(t?-.043:.043),.007,.011,.016,rubber,1);
      panel(handle,-.002,0,d*(t?-.026:.026),.004,.004,.03,galv,1);
    }
    if(d<0)for(const sy of [-1,1])panel(hinge,face-.004,sy*.145,-.008,.008,.024,.014,galv,1);
    for(const y of [-.103,-.03,.044,.109]){
      panel(hinge,face-.004,y,0,.012,.032,.012,steel,1,'y');
      panel(hinge,face-.002,y,-d*.013,.008,.012,.03,0x758fa9,1);
    }
    decal(hinge,d<0?['IEEE AIEI','2027']:['FCPT 347820','45G1','MAX 30 480 KG'],face-.0114,.068,-d*.09,.098,.056,'x-');
    decal(hinge,d<0?['BERTH 04','45G1']:['TARE 3 800 KG','CUBE 67.7 M3'],face-.0114,-.092,-d*.09,.08,.036,'x-');
  }

  for(const {parent,finish,axis,parts} of batches.values()){
    const batch=new T.InstancedMesh(axis?rod:cube,materials[finish],parts.length);
    parts.forEach(([mat,c],i)=>{batch.setMatrixAt(i,mat);batch.setColorAt(i,c)});
    parent.add(batch);
  }
  batches.clear();

  // One warm interior practical is plenty alongside the emissive LED strips.
  // Keep a stable light count through the cut to avoid recompiling every
  // standard material when the hero box first becomes visible.
  const lamp=new T.PointLight(0xb8ddff,0,.54,2);scene.add(lamp);
  const lampPosition=new T.Vector3(.10,.09,.02);
  body.traverse(o=>{o.layers.enable(2);if(o.isMesh&&!o.material.transparent)o.receiveShadow=true});

  roof.castShadow=true;
  for(const [leaf] of doors)leaf.traverse(o=>{if(o.isInstancedMesh)o.castShadow=true});

  body.name="Entry container";
  const lockLamp=new T.MeshBasicMaterial({color:0x83edff});
  const lockGeometry=new T.BoxGeometry(.026,.007,.006);
  const locks=new T.Group();
  for(const x of [-.39,.39])for(const z of [-.19,.19]){
    const indicator=new T.Mesh(lockGeometry,lockLamp);
    indicator.position.set(x,.221,z);
    locks.add(indicator);
  }
  body.add(locks);
  const eye=new T.Vector3(),look=new T.Vector3(),up=new T.Vector3();
  const inverseBody = new T.Matrix4();
  const smooth=T.MathUtils.smootherstep, mix=T.MathUtils.lerp;
  return (camera,target,p,matrix)=>{
    matrix.decompose(body.position,body.quaternion,body.scale);
    locks.visible=p>=.20;
    lockLamp.color.setRGB(.14,1.1,.86).multiplyScalar(smooth(p,.20,.218));
    // Only extend the box after the orbit has come around to the doors.
    // Both the physical bulkhead and its decal must clear the sight line.
    passage.root.visible=p>.445;
    passage.arrival.value=smooth(p,.914,1);
    plate.visible=front.visible=!passage.root.visible;
    for(const [handle,d,t] of handles)handle.rotation.y=d*(t?-1:1)*1.46*smooth(p,.437+t*.008,.486+t*.008);
    for(const [door,d] of doors){
      const release=d<0?.482:.504;
      door.rotation.y=d*2.06*T.MathUtils.smootherstep(p,release,release+.118);
    }
    lamp.intensity=.012*smooth(p,.465,.594);
    if(!p){
      if(camera.near!==.15||camera.far!==340){camera.near=.15;camera.far=340;camera.updateProjectionMatrix()}
      return false;
    }
    body.updateMatrixWorld();
    lamp.position.copy(lampPosition).applyMatrix4(body.matrixWorld);
    inverseBody.copy(body.matrixWorld).invert();
    eye.copy(camera.position).applyMatrix4(inverseBody);
    look.copy(target).applyMatrix4(inverseBody);
    // Keep the spreader in the upper frame during descent, then follow
    // the suspended load at constant radius before moving onto its axis.
    const pick=smooth(p,0,.205), hoist=smooth(p,.211,.365);
    const orbit=smooth(p,.235,.454), align=smooth(p,.33,.467);
    const enter=T.MathUtils.smootherstep(p,.592,1);
    const narrow=1-T.MathUtils.smoothstep(camera.aspect,.55,1.45);
    const az=mix(Math.atan2(eye.z-look.z,eye.x-look.x),Math.PI,orbit);
    let radius=mix(Math.hypot(eye.x-look.x,eye.z-look.z),4.05+1.7*narrow,pick);
    radius=mix(radius,2.32+1.05*narrow,hoist);
    radius=mix(radius,.81+.34*narrow,align);
    const height=mix(eye.y-look.y,1.24,pick)*(1-smooth(p,.19,.45));
    look.lerp(up.set(0,.48,0),pick);
    look.y=mix(look.y,0,smooth(p,.144,.315));
    look.x=mix(look.x,-.32,align);
    const fov=mix(camera.fov,36+22*narrow,pick);
    camera.fov=mix(fov,34+26*narrow,align)+7*Math.sin(Math.PI*enter)**2;
    const fill=Math.min(.73,camera.aspect*.99);
    const stop=pageX-pageHeight/(2*fill*Math.tan(T.MathUtils.degToRad(camera.fov*.5)));
    eye.set(mix(look.x+Math.cos(az)*radius,stop,enter),look.y+height,look.z+Math.sin(az)*radius);
    look.x+=enter*4.5;
    const inside=eye.x>-.416 && p>.59;
    camera.position.copy(eye.applyMatrix4(body.matrixWorld));
    up.set(0,1,0).applyQuaternion(body.quaternion);
    camera.up.set(0,1,0).lerp(up,pick);
    camera.lookAt(look.applyMatrix4(body.matrixWorld));
    camera.up.set(0,1,0);
    // A tight near plane is needed for the tunnel, but the default far plane
    // would spend the depth buffer on a kilometer of empty harbor. Tighten
    // both only as the camera actually enters the liner, so the exterior keep
    // their precision while the vessel is still in frame.
    camera.near=mix(.15,.0025,enter);
    camera.far=mix(340,12,enter);
    camera.updateProjectionMatrix();
    return inside;
  };
}
