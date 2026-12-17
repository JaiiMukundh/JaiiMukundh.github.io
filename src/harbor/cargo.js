import * as T from 'three';

// Five top-tier containers leave their bays and form a camera-relative project index.
export function cargoIndex(hero,scene,camera,containers,wake) {
  const toggle=hero.querySelector('.cargo-toggle');
  const panel=hero.querySelector('.cargo-index');
  const projects=[...document.querySelectorAll('[data-atlas-select]')];
  const reduced=matchMedia('(prefers-reduced-motion:reduce)');
  let open=false,progress=0;
  const rows=projects.map((link,i)=>{
    const button=document.createElement('button');
    button.type='button';
    button.innerHTML=link.innerHTML;
    button.addEventListener('click',()=>{
      setOpen(false);
      link.click();
      link.focus({preventScroll:true});
    });
    panel.append(button);
    return {button,hover:0};
  });
  function setOpen(next) {
    open=next;
    hero.classList.toggle('show-cargo',open);
    panel.inert=!open;
    toggle.setAttribute('aria-expanded',String(open));
    toggle.textContent=open?'Close projects ×':'Explore cargo ↗';
    wake();
  }
  hero.querySelector('canvas').addEventListener('webglcontextlost',()=>setOpen(false));
  toggle.hidden=false;
  toggle.addEventListener('click',()=>setOpen(!open));
  hero.addEventListener('sail',e=>{if(open&&e.detail>.09)setOpen(false)});
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&open){setOpen(false);toggle.focus();}
  });
  document.querySelector('.menu-toggle').addEventListener('click',()=>setOpen(false));
  const veil=new T.Mesh(new T.PlaneGeometry(2,2),new T.MeshBasicMaterial({
    color:0x010716,transparent:true,depthWrite:false,fog:false
  }));
  veil.renderOrder=100;
  scene.add(veil);
  const studio=new T.PointLight(0xa3caff,0,6);
  scene.add(studio);
  const mat=new T.Matrix4(),source=new T.Vector3(),to=new T.Vector3(),scale=new T.Vector3();
  const rot=new T.Quaternion(),destRot=new T.Quaternion(),angles=new T.Euler();
  return (dt,fixed)=>{
    if(!open && progress===0){veil.visible=false;studio.intensity=0;return;}
    if(fixed||reduced.matches)progress=Number(open);
    else progress=T.MathUtils.clamp(progress+(open?1:-1)*dt/980,0,1);
    const portrait=innerWidth<800;
    const depth=2.3;
    const height=depth*2*Math.tan(camera.fov*Math.PI/360);
    const width=height*camera.aspect;
    camera.updateMatrixWorld();
    studio.position.set(-.6,1.5,-.8).applyMatrix4(camera.matrixWorld);
    studio.intensity=progress*6.5;
    veil.visible=progress>0;
    veil.position.set(0,0,-3.7).applyMatrix4(camera.matrixWorld);
    veil.scale.set(width,height,1);
    veil.quaternion.copy(camera.quaternion);
    veil.material.opacity=.89*progress;
    rows.forEach(({button,hover},i)=>{
      const index=containers.featured[i];
      const f=T.MathUtils.smoothstep(progress,i*.068,.72+i*.068);
      const active=button.matches(':hover,:focus-visible')?1:0;
      const hot=rows[i].hover=fixed?active:T.MathUtils.lerp(hover,active,Math.min(1,dt*.009));
      containers.mesh.getMatrixAt(index,mat);
      mat.decompose(source,rot,scale);
      const x=portrait?-.254:(i-2)*.18;
      const y=portrait?.23-i*.12:.018;
      to.set(x*width,(y+hot*.022)*height,-depth).applyMatrix4(camera.matrixWorld);
      source.lerp(to,f);
      source.y+=1.6*Math.sin(f*Math.PI);
      const size=portrait?Math.min(.31*width,.144*height):Math.min(.167*width,.37*height);
      scale.setScalar(T.MathUtils.lerp(1,size*(1+.095*hot),f));
      angles.set(.24+hot*.12,-.49+hot*.83,.06*(i-2)*(1-hot));
      destRot.setFromEuler(angles).premultiply(camera.quaternion);
      rot.slerp(destRot,f);
      rot.multiply(destRot.setFromAxisAngle(T.Object3D.DEFAULT_UP,Math.PI*2*f));
      containers.mesh.setMatrixAt(index,mat.compose(source,rot,scale));
    });
    if(progress!==Number(open))wake();
  };
}
