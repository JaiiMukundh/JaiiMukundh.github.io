import * as T from 'three';

// Local dimensions match the instanced bay. The door pivots and spreader
// have separate batches so the paint and fittings move together.
function paint(seed){
  const c=document.createElement('canvas');c.width=c.height=512;
  const g=c.getContext('2d');
  const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  const img=g.createImageData(512,512);
  for(let i=0;i<img.data.length;i+=4){
    const v=204+random()*48;
    img.data.set([v,v,v,255],i);
  }
  g.putImageData(img,0,0);
  for(let i=0;i<600;i++){
    g.fillStyle='rgba(8,22,48,'+(random()*.13)+')';
    g.fillRect(random()*512,random()*512,random()*5,random()*128);
  }
  for(let i=0;i<1800;i++){
    g.fillStyle=random()>.6?'#14192680':'#ffffff83';
    const y=i%2?random()**3*35:512-random()**3*35;
    g.fillRect(random()*512,y,random()*13,random()*4);
  }
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;
  return t;
}
function stencil(parent,x,y,z,width,height,lines,reverse=false){
  const c=document.createElement('canvas');c.width=512;c.height=Math.round(512*height/width);
  const g=c.getContext('2d');g.fillStyle='#092147';g.fillRect(0,0,c.width,c.height);
  g.strokeStyle='#adcef9';g.lineWidth=6;g.strokeRect(6,6,c.width-12,c.height-12);
  const line=(c.height-24)/lines.length;
  g.font='bold '+line*.79+'px monospace';g.fillStyle='#f6faff';
  lines.forEach((s,i)=>g.fillText(s,22,10+(i+.79)*line,468));
  const map=new T.CanvasTexture(c);map.anisotropy=8;map.colorSpace=T.SRGBColorSpace;
  const decal=new T.Mesh(new T.PlaneGeometry(width,height),new T.MeshBasicMaterial({map}));
  decal.position.set(x,y,z);decal.rotation.y=reverse?Math.PI/2:-Math.PI/2;parent.add(decal);
}
export function containerEntry(scene,containers){
  const bay=containers.featured[2],body=new T.Group(),doors=[],handles=[];
  scene.add(body);body.visible=false;
  const cube=new T.BoxGeometry(),rod=new T.CylinderGeometry(.5,.5,1,12);
  const enamel=paint(28);
  const materials=[
    new T.MeshStandardMaterial({map:enamel,roughnessMap:enamel,roughness:.68,metalness:.32,bumpMap:enamel,bumpScale:.00031}),
    new T.MeshStandardMaterial({roughness:.31,metalness:.78}),
    new T.MeshBasicMaterial({fog:false})
  ];
  const batches=new Map();
  function panel(parent,x,y,z,l,h,w,color,finish=0,axis=''){
    const key=parent.id+'-'+finish+axis;
    if(!batches.has(key))batches.set(key,{parent,finish,axis,parts:[]});
    const matrix=new T.Matrix4();
    if(axis==='x')matrix.makeRotationZ(Math.PI/2);
    if(axis==='z')matrix.makeRotationX(Math.PI/2);
    matrix.scale(new T.Vector3(l,h,w));matrix.setPosition(x,y,z);
    batches.get(key).parts.push([matrix,new T.Color(color)]);
  }
  const steel=0xb7c7d8,blue=0x2152af,dark=0x0b1d38;
  for(const d of [-1,1]){
    panel(body,0,d*.151,0,.86,.009,.38,dark);
    panel(body,0,0,d*.186,.86,.305,.009,blue);
    for(let i=0;i<22;i++){
      const x=i*.038-.399;
      panel(body,x,0,d*.186,.021,.296,.024,0x1e4284);
      panel(body,x,.145,0,.017,.008,.357,0x1a3255);
      for(const y of [-.113,.113])panel(body,x,y,d*.173,.003,.003,.003,steel,1,'z');
    }
    for(const y of [-.136,.136]){
      panel(body,0,y,d*.166,.84,.009,.016,dark);
      panel(body,0,y,d*.156,.83,.002,.005,y>0?0x98dcff:0x3878cd,2);
    }
    panel(body,-.433,0,d*.184,.018,.31,.013,0x123269);
    for(const y of [-.144,.144]){
      panel(body,-.44,y,d*.181,.024,.023,.024,steel,1);
      panel(body,-.453,y,d*.181,.012,.003,.008,0x051124,2,'x');
    }
    const hinge=new T.Group();body.add(hinge);hinge.position.set(-.438,0,d*.181);
    doors.push([hinge,d]);
    panel(hinge,0,0,-d*.09,.014,.294,.177,0x10182a);
    panel(hinge,-.006,0,-d*.09,.009,.282,.17,blue);
    for(let j=-2;j<=2;j++){
      panel(hinge,-.012,j*.052,-d*.09,.007,.036,.154,0x244e95);
      panel(hinge,-.015,j*.052+.018,-d*.09,.002,.002,.154,0x5284c4);
    }
    for(const z of [.029,.15]){
      panel(hinge,-.021,0,-d*z,.008,.284,.008,steel,1,'y');
      for(const y of [-.131,-.081,.014,.083,.131]){
        panel(hinge,-.02,y,-d*z,.014,.01,.021,0x617494,1);
        for(const side of [-1,1])panel(hinge,-.028,y,-d*z+.007*side,.003,.003,.003,steel,1,'x');
      }
      const handle=new T.Group();handle.position.set(-.027,-.047,-d*z);hinge.add(handle);handles.push([handle,d,z]);
      panel(handle,0,0,(z<.1?-d:d)*.022,.006,.007,.052,steel,1);
      panel(handle,-.002,0,(z<.1?-d:d)*.037,.006,.009,.013,dark);
    }
    for(const y of [-.103,-.03,.044,.109]){
      panel(hinge,-.016,y,0,.012,.032,.012,steel,1,'y');
      panel(hinge,-.014,y,-d*.013,.008,.012,.03,0x758fa9,1);
    }
    stencil(hinge,-.0165,.068,-d*.09,.093,.052,d<0?['J M U','PROJECTS','01 — 05']:['JMAU  072614','42G1','MAX  30 480 KG']);
    stencil(hinge,-.0165,-.092,-d*.09,.075,.032,d<0?['MANIPAL','INDIA']:['TARE   3 800 KG','CUBE   67.7 M3']);
  }
  for(let i=-5;i<=5;i++){
    panel(body,0,-.144,i*.031,.86,.008,.0305,i%2?0x43506b:0x39435b);
    for(let j=0;j<7;j++)panel(body,-.39+j*.13,-.14,i*.031,.002,.001,.002,steel,1,'y');
  }
  panel(body,.423,0,0,.01,.31,.38,0x061333,2);
  const frame=new T.Group();body.add(frame);
  for(const d of [-1,1]){
    panel(frame,0,.18,d*.143,.855,.035,.027,0x234476);
    for(const x of [-.39,.39]){
      panel(frame,x,.168,d*.143,.055,.028,.047,steel,1);
      panel(frame,x,3.21,d*.143,.005,6,.005,dark,1,'y');
      panel(frame,x,.225,d*.143,.023,.057,.023,steel,1,'y');
    }
    panel(frame,d*.39,.187,0,.041,.039,.339,0x142641);
    for(let i=-7;i<=7;i++)panel(frame,d*.412,.187,i*.021,.004,.025,.009,i%2?0xd7eaff:0x244888);
  }
  for(const {parent,finish,axis,parts} of batches.values()){
    const batch=new T.InstancedMesh(axis?rod:cube,materials[finish],parts.length);
    parts.forEach(([mat,c],i)=>{batch.setMatrixAt(i,mat);batch.setColorAt(i,c)});
    parent.add(batch);
  }
  batches.clear();
  const lamp=new T.PointLight(0xc8e8ff,.21,1.8);lamp.position.set(-.83,.23,.16);body.add(lamp);
  const inside=new T.PointLight(0xb8d4ff,.026,.86);body.add(inside);
  const matrix=new T.Matrix4(),hidden=new T.Matrix4().makeScale(0,0,0);
  const aim=new T.Vector3(),eye=new T.Vector3(),look=new T.Vector3(),up=new T.Vector3();
  const smooth=T.MathUtils.smoothstep;
  return (camera,target,p)=>{
    body.visible=p>0;
    if(!body.visible){
      if(camera.near!==.15){camera.near=.15;camera.updateProjectionMatrix()}
      return;
    }
    containers.mesh.getMatrixAt(bay,matrix);
    matrix.decompose(body.position,body.quaternion,body.scale);
    body.position.y+=.55*smooth(p,.09,.4);
    frame.position.y=1.6*(1-smooth(p,0,.09));
    containers.mesh.setMatrixAt(bay,hidden);containers.mesh.instanceMatrix.needsUpdate=true;
    for(const [handle,d,z] of handles)handle.rotation.y=d*(z<.1?1:-1)*1.3*smooth(p,.42,.495);
    for(const [door,d] of doors)door.rotation.y=d*1.72*smooth(p,d>0?.495:.535,d>0?.68:.705);
    body.updateMatrixWorld();
    const dock=smooth(p,0,.47),enter=smooth(p,.56,1);
    const stop=.45+Math.max(.51,.49/camera.aspect);
    eye.set(-stop+(.29+stop)*enter,.016*(1-enter),.17*(1-smooth(p,.25,.58))).applyMatrix4(body.matrixWorld);
    aim.set(-.42+.8*smooth(p,.5,.7),0,0).applyMatrix4(body.matrixWorld);
    camera.position.lerp(eye,dock);
    camera.position.y+=Math.sin(dock*Math.PI)*.74;
    look.copy(target).lerp(aim,smooth(p,0,.39));
    up.set(0,1,0).applyQuaternion(body.quaternion);
    camera.up.set(0,1,0).lerp(up,dock);camera.lookAt(look);camera.up.set(0,1,0);
    camera.near=.006;camera.fov=T.MathUtils.lerp(camera.fov,47,dock);camera.updateProjectionMatrix();
  };
}
