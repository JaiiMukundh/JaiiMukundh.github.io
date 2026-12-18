import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const oxide = 0x386969, red = 0x21383e, cream = 0xe1e5e4, steel = 0x6c86a6;
const iron = 0x16243a, rubber = 0x111820, ochre = 0xa66a22, glass = 0x3f6378;
const unitBox = new T.BoxGeometry();
const unitCylinder = new T.CylinderGeometry(1, 1, 1, 8);
const up = new T.Vector3(0, 1, 0);

// Each painted assembly is one indexed mesh. Part colours bake into the vertices.
function assembly() {
  const parts = [];
  const transform = new T.Object3D(), paint = new T.Color();
  function add(geometry, color, position, scale, rotation) {
    const part = geometry.clone();
    transform.position.set(...position);
    transform.scale.set(...scale);
    if (rotation?.isQuaternion) transform.quaternion.copy(rotation);
    else transform.rotation.set(...(rotation || [0, 0, 0]));
    transform.updateMatrix();
    part.applyMatrix4(transform.matrix);
    const rgb = new Float32Array(part.attributes.position.count * 3);
    paint.setHex(color);
    for (let i = 0; i < rgb.length; i += 3) paint.toArray(rgb, i);
    part.setAttribute('color', new T.BufferAttribute(rgb, 3));
    parts.push(part);
  }
  function beam(a, b, width, depth, color, geometry = unitBox) {
    const start = new T.Vector3(...a), end = new T.Vector3(...b);
    const delta = end.clone().sub(start);
    const length = delta.length();
    const rot = new T.Quaternion().setFromUnitVectors(up, delta.normalize());
    add(geometry, color, start.lerp(end, .5).toArray(), [width, length, depth], rot);
  }
  const box = (color, x, y, z, w, h, d, rot) => add(unitBox, color, [x,y,z], [w,h,d], rot);
  const rod = (a, b, r, color) => beam(a, b, r, r, color, unitCylinder);
  return {box, beam, rod, finish: () => mergeGeometries(parts)};
}

export function buildGantry() {
  const {box, beam, rod, finish} = assembly();
  for (const side of [-1, 1]) {
    const x = side * .62;
    // Twin equalizers run along the quay rails. Sloped portals leave the truck lane open.
    for (const z of [-3.45, -1.85]) {
      box(iron, x, .59, z, .47, .13, .20);
      for (const offset of [-.18, -.07, .07, .18]) {
        rod([x + offset, .51, z - .068], [x + offset, .51, z + .068], .053, rubber);
      }
      box(ochre, x, .67, z, .30, .07, .22);
      beam([x, .70, z], [x*.88, 3.19, z < -2 ? -3.14 : -2.04], .158, .19, oxide);
      box(cream, x*.98, 1.0, z < -2 ? z+.04 : z-.02, .166, .16, .199);
    }
    beam([x, 1.44, -3.35], [x, 1.44, -1.90], .114, .084, red);
    beam([x, 1.45, -3.35], [x*.88, 3.1, -2.03], .068, .069, oxide);
    beam([x, 1.45, -1.90], [x*.88, 3.1, -3.16], .068, .069, oxide);
    // Two inclined struts carry the sheave platform and paired backstays.
    const peak = [x*.75, 4.98, -2.22];
    beam([x, 3.14, -2.00], peak, .12, .13, oxide);
    beam([x, 3.14, -3.37], peak, .087, .09, red);
    for (const sheave of [-.065, .065]) {
      rod([peak[0]+sheave, 4.95, -2.21], [x+sheave, 3.52, -4.36], .014, iron);
    }
    for (const z of [-4.45,-2.00]) box(cream,x,3.29,z,.14,.30,.15);
    box(oxide,x,3.17,-3.225,.15,.17,2.45);
    box(cream,x,3.48,-3.225,.08,.07,2.45);
    for (let i=0;i<6;i++) {
      const z=-4.45+i*.405;
      beam([x,i%2?3.46:3.18,z],[x,i%2?3.18:3.46,z+.405],.048,.047,cream);
    }
  }
  box(red,0,3.16,-2.0,1.40,.21,.23);
  box(red,0,3.16,-3.35,1.40,.21,.23);
  box(oxide,0,4.95,-2.22,1.14,.17,.21);
  for (const x of [-.45,.45]) rod([x-.074,4.99,-2.22],[x+.074,4.99,-2.22],.128,iron);
  box(iron,0,3.27,-3.53,1.04,.12,1.46);
  box(cream,0,3.56,-3.53,.98,.46,1.31);
  box(oxide,0,3.75,-3.53,1.06,.13,1.42);
  for (let i=0;i<7;i++) box(steel,.499,3.55,-3.95+i*.104,.014,.24,.054);
  for (const x of [-.28, .28]) box(steel,x,3.87,-3.67,.28,.15,.46);
  // Switchback access flights and landings on the seaward portal.
  const stairX=.75;
  for (let f=0;f<4;f++) {
    const lo=.71+f*.615, a=f%2?-3.22:-2.22, b=f%2?-2.22:-3.22;
    for (const x of [stairX,stairX+.16]) {
      beam([x,lo,a], [x,lo+.615,b], .035,.04,iron);
      beam([x,lo+.18,a], [x,lo+.795,b], .016,.017,ochre);
      rod([x,lo,a],[x,lo+.18,a],.011,ochre);
    }
    for(let n=0;n<9;n++) box(steel,stairX+.08,lo+(n/9)*.615,a+(b-a)*n/9,.21,.023,.10);
    box(iron,stairX+.08,lo,a,.24,.055,.28);
  }
  return finish();
}

export function buildJib(raised) {
  const {box,beam,rod,finish}=assembly();
  // The idle crane has its waterside boom pinned up. Guy wires terminate at
  // the sheaves in both poses.
  const angle=raised?.84:0, co=Math.cos(angle), si=Math.sin(angle);
  const pt=(x, h, t)=>[x,3.16+h*co+t*si,-2+t*co-h*si];
  const length=3.87;
  for (const x of [-.62,.62]) {
    beam(pt(x,0,0),pt(x,0,length),.115,.13,oxide);
    beam(pt(x,.34,0),pt(x,.34,length),.074,.08,cream);
    for (let i=0;i<10;i++) {
      const t=length*i/10, next=t+length/10;
      beam(pt(x,i%2?.34:0,t),pt(x,i%2?0:.34,next),.046,.042,i>7?oxide:cream);
      if(i%2===0) beam(pt(x,0,t),pt(x,.34,t),.042,.043,red);
    }
    for(const off of [-.048,.048]) {
      rod([x*.75+off,4.99,-2.22],pt(x+off,.33,2.20),.012,iron);
      rod([x*.75+off,4.99,-2.22],pt(x+off,.33,length-.10),.014,steel);
    }
    // Maintenance gangway with knee and top rails.
    const outside=x+Math.sign(x)*.09;
    beam(pt(outside,.04,0),pt(outside,.04,length),.12,.035,iron);
    for(const h of [.12,.215]) rod(pt(outside,.04+h,0),pt(outside,.04+h,length),.008,ochre);
    for(let t=0;t<length;t+=.42) rod(pt(outside,.04,t),pt(outside,.26,t),.009,ochre);
  }
  for(let i=0;i<=5;i++) {
    const t=length*i/5;
    beam(pt(-.62,0,t),pt(.62,0,t),.09,.075,oxide);
    if(i<5) beam(pt(-.59,.03,t),pt(.59,.03,t+length/5),.034,.034,cream);
  }
  const tip=pt(0,.12,length);
  box(oxide,...tip,1.39,.28,.15,[-angle,0,0]);
  for(let i=0;i<5;i++) {
    const tipStripe=pt(-.50+i*.25,.12,length+.079);
    box(cream,...tipStripe,.11,.262,.012,[-angle,0,0]);
  }
  return finish();
}

export function buildTrolley() {
  const {box,rod,finish}=assembly();
  box(iron,0,.025,0,1.19,.115,.48);
  for(const x of [-.34,.34])for(const z of [-.15,.15]){
    rod([x-.045,-.035,z],[x+.045,-.035,z],.064,steel);
    rod([x-.051,-.035,z],[x+.051,-.035,z],.031,iron);
  }
  for(const x of [-.44,.44]) {
    box(ochre,x,.10,0,.20,.15,.39);
    rod([x-.105,.16,.03],[x+.105,.16,.03],.09,steel);
  }
  // Offset operator cab rides the trolley under the rail.
  box(cream,.43,-.16,0,.28,.32,.32);
  box(glass,.43,-.13,0,.29,.165,.329);
  for(const x of [.301,.559]) for(const z of [-.158,.158]) box(iron,x,-.13,z,.012,.18,.012);
  box(oxide,.43,-.31,0,.32,.07,.36);
  return finish();
}

export function buildSpreader() {
  const {box,rod,finish}=assembly();
  // Main telescoping beams, hydraulic cylinders, lift eyes and lock shoes.
  for(const z of [-.158,.158]) {
    box(iron,0,.005,z,.56,.047,.032);
    const side=Math.sign(z);
    for(const x of [-.34,.34]){
      rod([x,.029,z],[x,.068,z],.019,steel);
      rod([x-.032,.039,z],[x+.032,.039,z],.009,iron);
      box(steel,x,.016,z,.082,.017,.061);
      box(iron,x,-.017,z,.092,.024,.054);
      box(oxide,x,-.011,z+side*.034,.049,.041,.006);
    }
    rod([-.26,.041,z],[.26,.041,z],.009,steel);
    for(const x of [-.418,.418]){
      box(iron,x,-.032,z,.056,.05,.067);
      rod([x,-.05,z+side*.025],[x,-.068,z+side*.025],.012,steel);
    }
    for(let i=-5;i<=5;i++)box(i%2?iron:cream,i*.042,0,side*.18,.021,.041,.004,[0,0,-.3]);
  }
  for(const x of [-.395,.395]){
    box(iron,x,.008,0,.068,.061,.345);
    for(let i=-5;i<=5;i++)box(i%2?0x90c5ff:0x273b5a,x+Math.sign(x)*.035,.008,i*.027,.005,.048,.015,[.35,0,0]);
    for(const z of [-.115,.115])rod([x,.036,z],[x,.052,z],.012,steel);
  }
  for(const z of [-.14,.14]) {
    box(ochre,0,0,z,.79,.066,.057);
    for(const x of [-.39,.39]) {
      box(iron,x,-.025,z,.065,.056,.069);
      rod([x,-.045,z],[x,-.06,z],.017,steel);
    }
  }
  for(const x of [-.382,0,.382]) box(ochre,x,.006,0,.059,.065,.34);
  box(iron,0,.048,0,.28,.055,.145);
  // Telescoping rams flank the valve chest. Hard lines terminate in slack
  // hose loops so the outer lock heads can travel with the extensions.
  for (const side of [-1, 1]) {
    const z = side * .093;
    rod([-.246,.064,z], [.028,.064,z], .022, oxide);
    rod([.032,.064,z], [.254,.064,z], .013, steel);
    for (const x of [-.24,.025,.24]) {
      box(iron,x,.054,z,.037,.046,.054);
      rod([x-.008,.064,z],[x+.008,.064,z],.027,cream);
    }
    for (const end of [-1,1]) {
      const path = [[.09,.083,.04],[.13,.097,.063],[.165,.097,.081],
        [.197,.079,.094],[.22,.070,.121],[.246,.074,.137],[.26,.085,.144]];
      for(let j=1;j<path.length;j++) {
        const route=([x,y,offset])=>[x*end,y,offset*side];
        rod(route(path[j-1]),route(path[j]),.006,rubber);
      }
      // Shackles, pivot bushings, bolted keeper plates and corner guides.
      const x=end*.342;
      for(const dx of [-.027,.027]){
        box(ochre,x+dx,.054,side*.151,.016,.068,.05);
        rod([x+dx-.012,.072,side*.151],[x+dx+.012,.072,side*.151],.021,steel);
      }
      rod([x-.042,.072,side*.151],[x+.042,.072,side*.151],.012,iron);
      box(ochre,end*.419,.004,side*.158,.063,.043,.076);
      for(const dx of [-.016,.016]) for(const dz of [-.022,.022]){
        box(steel,end*.419+dx,.029,side*.158+dz,.009,.006,.009);
      }
    }
  }
  for(let i=0;i<5;i++) {
    box(steel,-.094+i*.043,.084,0,.031,.023,.078);
    box(iron,-.094+i*.043,.102,.014,.015,.012,.024);
  }
  return finish();
}

export function buildTractor() {
  const {box,rod,finish}=assembly();
  box(iron,-.1,0,0,1.12,.08,.26);
  box(oxide,.30,.13,0,.29,.25,.32);
  box(glass,.31,.245,0,.279,.13,.327);
  box(cream,.30,.322,0,.32,.035,.35);
  for (const x of [.18,.44]) for (const z of [-.158,.158]) box(cream,x,.25,z,.018,.155,.018);
  box(ochre,.462,.059,0,.04,.056,.32);
  for(const x of [-.54,-.36,.32]) {
    for(const sign of [-1,1]) {
      const z=.155*sign;
      rod([x,-.055,z-.035],[x,-.055,z+.035],.078,rubber);
      rod([x,-.055,z+sign*.035],[x,-.055,z+sign*.039],.037,steel);
    }
  }
  for(const z of [-.11,.11]) box(cream,.473,.12,z,.014,.033,.04);
  // Skeletal trailer and turntable.
  for(const z of [-.145,.145]) box(red,-.27,.068,z,.78,.036,.034);
  for(const x of [-.63,.10]) box(ochre,x,.065,0,.05,.05,.34);
  return finish();
}
