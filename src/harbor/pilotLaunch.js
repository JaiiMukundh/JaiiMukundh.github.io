import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { sampleGerstnerHeight } from './sea.js';

// A twin-screw pilot launch runs alongside the feeder during its approach.
// Stations describe the chine, shoulder and sheer of the displacement hull.
export function createPilotLaunch() {
  const group = new T.Group();
  const batches = new Map();
  const pose = new T.Object3D();
  const box = new T.BoxGeometry();
  const tube = new T.CylinderGeometry(1, 1, 1, 12);
  const tire = new T.TorusGeometry(.076, .025, 8, 22);
  const up = new T.Vector3(0, 1, 0);
  const paint = (color, roughness, metalness = .15) => new T.MeshStandardMaterial({color, roughness, metalness});
  const navy = paint(0x0d3544, .27, .38);
  const copper = paint(0xe46f25, .34);
  const ivory = paint(0xf3e5c9, .43);
  const teak = paint(0x826349, .78);
  const rubber = paint(0x1d2427, .84, .03);
  const steel = paint(0xc1c8bf, .32, .72);
  const glass = new T.MeshPhysicalMaterial({color:0x183948, metalness:.42, roughness:.12, clearcoat:1});
  const lamp = new T.MeshStandardMaterial({color:0xffe0a7, emissive:0xffb56a, emissiveIntensity:2.8});

  function add(geometry, material, x, y, z, w=1, h=1, d=1, rotation) {
    pose.position.set(x,y,z);
    pose.scale.set(w,h,d);
    if (rotation?.isQuaternion) pose.quaternion.copy(rotation);
    else pose.rotation.set(...(rotation || [0,0,0]));
    pose.updateMatrix();
    const part = geometry.clone().applyMatrix4(pose.matrix);
    if (!batches.has(material)) batches.set(material, []);
    batches.get(material).push(part.index ? part.toNonIndexed() : part);
  }
  function bar(a,b,r,material=steel) {
    const start = new T.Vector3(...a), end = new T.Vector3(...b);
    const delta = end.clone().sub(start), length = delta.length();
    const direction = new T.Quaternion().setFromUnitVectors(up,delta.normalize());
    add(tube,material,...start.lerp(end,.5).toArray(),r,length,r,direction);
  }
  function face(material,a,b,c,d) {
    const geom = new T.BufferGeometry();
    geom.setAttribute('position',new T.Float32BufferAttribute([...a,...b,...c,...a,...c,...d],3));
    geom.setAttribute('uv',new T.Float32BufferAttribute([0,0,1,0,1,1,0,0,1,1,0,1],2));
    geom.computeVertexNormals();
    add(geom,material,0,0,0);
  }
  const stations = [[-1.18,.25,.19],[-1.04,.33,.20],[-.69,.363,.215],
    [-.22,.37,.227],[.28,.365,.25],[.63,.31,.284],[.91,.202,.326],[1.16,.018,.38]];
  for (let i=1; i<stations.length; i++) {
    const [x,w,h] = stations[i-1], [nx,nw,nh] = stations[i];
    for (const side of [-1,1]) {
      const ring = (ax,width,height) => [[ax,-.18,0],[ax,-.055,width*.83*side],
        [ax,height-.079,width*side],[ax,height-.05,width*side],[ax,height,width*.98*side]];
      const a = ring(x,w,h), b = ring(nx,nw,nh);
      [navy,navy,ivory,navy].forEach((m,j)=>{
        if (side>0) face(m,a[j],b[j],b[j+1],a[j+1]);
        else face(m,b[j],a[j],a[j+1],b[j+1]);
      });
      bar(a[4],b[4],.027,rubber);
    }
    face(teak,[x,h,w*.98],[nx,nh,nw*.98],[nx,nh,-nw*.98],[x,h,-w*.98]);
  }
  face(navy,[-1.18,-.12,-.21],[-1.18,-.12,.21],[-1.18,.19,.25],[-1.18,.19,-.25]);
  const housing = (m,x,y,z,w,h,d) => add(box,m,x,y,z,w,h,d);
  housing(ivory,-.02,.324,0,1.04,.185,.57);
  // Raked windscreen and tumblehome sides. Glazing is inset in an orange frame.
  const roofX=[-.48,.38], sillX=[-.53,.56];
  for (const side of [-1,1]) {
    const p=(t,v)=>[T.MathUtils.lerp(T.MathUtils.lerp(...sillX,t),T.MathUtils.lerp(...roofX,t),v),
      .40+v*.31,side*(.281-v*.046)];
    const panel=(m,a,b,c,d)=>{
      const offset=m===glass?side*.003:0;
      const points=[a,b,c,d].map(([u,v])=>{const q=p(u,v);q[2]+=offset;return q});
      if(side<0) points.reverse();
      face(m,...points);
    };
    panel(copper,[0,0],[1,0],[1,1],[0,1]);
    for(let j=0;j<4;j++) panel(glass,[j/4+.022,.14],[(j+1)/4-.022,.14],[(j+1)/4-.022,.89],[j/4+.022,.89]);
    for(const x of [-.82,-.43,-.04,.73]) {
      const w=x>.7?.275:.356;
      add(tire,rubber,x,.137,side*(w+.014),.83,1,.90,[.10*side,0,-.20]);
      bar([x-.035,.225,side*w],[x,.185,side*(w+.03)],.009);
    }
    for(const x of [-1.02,-.78,.62,.88]) {
      const w=x>.8?.203:x>.6?.293:.31;
      bar([x,.239,side*w],[x,.40,side*w],.009);
    }
    bar([.62,.4,side*.293],[.88,.4,side*.203],.009);
    bar([-.78,.4,side*.31],[-1.02,.4,side*.31],.009);
  }
  for(const [x,y] of [[.56,.38],[-.53,-.48]]) {
    const points=[[x,.40,-.28],[x,.4,.28],[y,.71,.235],[y,.71,-.235]];
    if(x>0) points.reverse();
    face(glass,...points);
    for(const z of [-.28,0,.28]) bar([x,.4,z],[y,.71,z*.84],.014,copper);
  }
  housing(ivory,-.05,.725,0,.96,.044,.53);
  housing(copper,-.77,.25,0,.32,.073,.44);
  for(let j=0;j<6;j++) housing(rubber,-.90+j*.046,.289,0,.016,.008,.32);
  bar([-.25,.75,0],[-.31,1.02,0],.021);
  bar([-.31,1.02,0],[-.34,1.28,0],.005);
  housing(lamp,-.31,1.032,0,.041,.048,.04);
  const radar = new T.Mesh(new T.BoxGeometry(.055,.038,.285),ivory);
  radar.position.set(-.29,.968,0);
  group.add(radar);
  for (const [material,parts] of batches) {
    const mesh = new T.Mesh(mergeGeometries(parts),material);
    mesh.castShadow = mesh.receiveShadow = true;
    mesh.layers.enable(1);
    group.add(mesh);
  }
  function update(time,travel,shipX,shipZ,heading,chop) {
    const cruise = T.MathUtils.smootherstep(travel,0,.9);
    const ahead = 2.05 + 3.1*cruise;
    const abeam = 2.25 + .13*Math.sin(time*.23) - .35*cruise;
    const x = shipX + ahead*Math.cos(heading) + abeam*Math.sin(heading);
    const z = shipZ - ahead*Math.sin(heading) + abeam*Math.cos(heading);
    const surface = (dx,dz) => sampleGerstnerHeight(x+dx,z+dz,time,chop);
    const dx = Math.cos(heading), dz = -Math.sin(heading);
    const pitch = Math.atan2(surface(dx,dz)-surface(-dx,-dz),2);
    const roll = Math.atan2(surface(dz*.32,-dx*.32)-surface(-dz*.32,dx*.32),.64);
    group.position.set(x,surface(0,0),z);
    group.rotation.set(roll,heading,pitch,'YXZ');
    radar.rotation.y=time*2.4;
  }
  return {group,update};
}
