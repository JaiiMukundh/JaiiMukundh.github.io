import * as T from 'three';
import { coastalSky } from './sky.js';

// The sky is drawn at infinity. The mountains and the lights are in world space.
export function blueHour(scene, vessel, ocean) {
  const dusk = ocean.uniforms.uDusk;
  const clock = { value: 0 };
  const sky = new T.Mesh(new T.SphereGeometry(164, 40, 20), new T.ShaderMaterial({
    side: T.BackSide,
    depthWrite: false,
    uniforms: {
      dusk,
      panorama: ocean.uniforms.uSkyEquirect,
      haze: ocean.uniforms.uFogColor,
      daylight: ocean.uniforms.uSkyIntensity,
    },
    vertexShader: `
      varying vec3 direction;
      void main() {
        direction = position;
        gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.);
      }`,
    fragmentShader: `
      varying vec3 direction;
      uniform sampler2D panorama;
      uniform vec3 haze;
      uniform float dusk, daylight;
      ${coastalSky}
      void main() {
        vec3 ray = normalize(direction);
        vec3 light = skyRadiance(ray, panorama, dusk, haze, daylight);
        gl_FragColor = vec4(light, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  }));
  sky.renderOrder=-50;
  sky.frustumCulled=false;
  scene.add(sky);
  const lightMaterial=new T.ShaderMaterial({
    transparent:true,blending:T.AdditiveBlending,depthWrite:false,
    uniforms:{clock,dusk},
    vertexShader:`
      attribute float size;
      attribute vec3 lampColor;
      varying vec3 emission;
      varying float phase;
      void main(){
        vec4 v=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*v;
        gl_PointSize=clamp(size*18./max(1.,-v.z),2.,64.);
        phase=position.x*13.;
        emission=lampColor;
      }`,
    fragmentShader:`
      uniform float clock,dusk;
      varying float phase;
      varying vec3 emission;
      void main(){
        vec2 p=2.*gl_PointCoord-1.;
        float r=length(p);
        float glow=exp(-8.*r)*.6;
        vec3 c=emission*(glow+2.7*exp(-150.*r*r));
        gl_FragColor=vec4(c,dusk*(.92+.08*sin(clock*2.+phase)));
      }`
  });
  function fixtures(parent,list){
    const geometry=new T.BufferGeometry();
    geometry.setAttribute('position',new T.Float32BufferAttribute(list.flatMap(a=>a.slice(0,3)),3));
    geometry.setAttribute('size',new T.Float32BufferAttribute(list.map(a=>a[3]),1));
    const colors = list.flatMap((_, i) => new T.Color(i % 4 === 0 ? 0xbfe4ff : 0xffc182).toArray());
    geometry.setAttribute('lampColor', new T.Float32BufferAttribute(colors, 3));
    const lights=new T.Points(geometry,lightMaterial);
    lights.layers.enable(1);
    parent.add(lights);
  }
  const dock=[];
  for(const x of [-42,-36,-29,-25.2,-21.4,-17.6,-13.8,-10,-6.2,-2.45,1.35,5.15,8.95,12.75,16.55,20.35,24.15,27.95,36,42]){
    dock.push([x,5.12,-2.22,18]);
  }
  for(const x of [-6.2,-2.45,1.35,5.15]){
    for(const dx of [-.45,.45])dock.push([x+dx,3.48,-2.04,32]);
    dock.push([x+.62,2.99,-.99,24]);
  }
  for(let x=-44;x<=44;x+=5.5)for(const dx of [-.36,0,.36])dock.push([x+dx,4.44,-10.61,43]);
  for(let x=-45.5;x<=45.5;x+=6.5) dock.push([x,.75,-1.36,18]);
  dock.push([-19.6,6.95,-15,28],[-42,6.4,-27,26],[-1.2,2.2,-14.6,20]);
  fixtures(scene,dock);
  const deck=[[-3.82,2.68,0,25]];
  for(const sign of [-1,1]){
    for(let i=0;i<13;i++) deck.push([-4.2+i*.62,.69,sign*.95,10]);
    for(let i=0;i<5;i++)deck.push([-4.21+i*.17,1.8,sign*.96,12]);
  }
  fixtures(vessel,deck);
  const key=new T.DirectionalLight(0xb6d9ef,1);
  key.position.set(4,6,9);
  scene.add(key);
  const lamps=[-3.25,3.45].map(x=>{
    const l=new T.PointLight(0xffc791,1,3.8,1.6);
    l.position.set(x,1.58,1.25);
    vessel.add(l);return l;
  });
  const fog=new T.Color(0x5b6482);
  return (seconds,travel,st)=>{
    const k=1-.50*T.MathUtils.smootherstep(travel,.32,1);
    dusk.value=k;clock.value=seconds;
    key.intensity=.58+k*.54;
    for(const lamp of lamps)lamp.intensity=1.4*k;
    scene.fog.color.copy(ocean.uniforms.uFogColor.value).lerp(fog,k);
    scene.environmentIntensity=st.envIntensity*(1-.51*k);
    return k;
  };
}
