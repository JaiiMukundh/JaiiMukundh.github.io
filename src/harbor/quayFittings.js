import * as T from 'three';

// Suspended panel fenders hang over the tidal wall; their rubber blocks take
// the load while the chains carry the panels at low water.
export function createQuayFittings() {
  const group = new T.Group();
  const box = new T.BoxGeometry();
  const ring = new T.TorusGeometry(1,.23,6,12);
  const batches = new Map();
  const pose = new T.Object3D();
  const steel = new T.MeshStandardMaterial({color:0x505955,roughness:.46,metalness:.7});
  const rubber = new T.MeshStandardMaterial({color:0x222d32,roughness:.65});
  const wet = new T.MeshStandardMaterial({color:0x242b2a,roughness:.22,metalness:.23});
  const hazard = new T.MeshStandardMaterial({color:0xdca449,roughness:.53,metalness:.12});
  function part(shape,mat,x,y,z,w,h,d,rx=0,ry=0,rz=0) {
    let meshes = batches.get(mat);
    if (!meshes) batches.set(mat,meshes=new Map());
    let instances = meshes.get(shape);
    if (!instances) meshes.set(shape,instances=[]);
    pose.position.set(x,y,z);
    pose.scale.set(w,h,d);
    pose.rotation.set(rx,ry,rz);
    pose.updateMatrix();
    instances.push(pose.matrix.clone());
  }
  for(let x=-38; x<=38; x+=4) {
    part(box,rubber,x,.12,-1.06,.45,.37,.21);
    part(box,steel,x,.12,-.936,.61,.49,.062);
    for(let n=0;n<5;n++) {
      const xx=x+(n-2)*.118;
      part(box,rubber,xx,.163,-.89,.109,.37,.045);
      part(box,wet,xx,-.066,-.889,.109,.08,.046);
      for(const y of [.047,.275]) part(box,steel,xx,y,-.864,.018,.018,.012);
    }
    for(const side of [-1,1]) {
      part(box,hazard,x+side*.255,.372,-.923,.10,.035,.063);
      for(let j=0;j<10;j++){
        const t=j/9;
        part(ring,steel,x+side*(.26+t*.22),.213+.20*t*t,-.936-.213*t,
          .018,.03,.019,0,j%2?1.4:.25,-side*.60);
      }
    }
  }
  for(const [material,shapes] of batches) for(const [shape,matrices] of shapes) {
    const batch=new T.InstancedMesh(shape,material,matrices.length);
    matrices.forEach((m,i)=>batch.setMatrixAt(i,m));
    batch.castShadow=batch.receiveShadow=true;
    group.add(batch);
  }
  // A broad asymmetric pool beneath each mast carries a warm edge into the
  // wet concrete between the cold lights on the warehouse fronts.
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=128;
  const ctx=canvas.getContext('2d');
  const g=ctx.createRadialGradient(64,64,0,64,64,63);
  g.addColorStop(0,'rgba(255,225,170,.28)');
  g.addColorStop(.34,'rgba(244,206,152,.20)');
  g.addColorStop(1,'rgba(234,194,155,0)');
  ctx.fillStyle=g;ctx.fillRect(0,0,128,128);
  const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;
  const spill=new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,blending:T.AdditiveBlending});
  const pools=new T.InstancedMesh(new T.PlaneGeometry(),spill,7);
  for(let i=0;i<7;i++){
    pose.position.set((i-3)*11,.452,-8.5);
    pose.rotation.set(-Math.PI/2,0,-.16);
    pose.scale.set(5.1,5.9,1);
    pose.updateMatrix(); pools.setMatrixAt(i,pose.matrix);
  }
  group.add(pools);
  return group;
}
