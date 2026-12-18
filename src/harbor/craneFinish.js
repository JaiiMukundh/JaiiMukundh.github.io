import * as T from 'three';

// Gantry panels are painted steel. Streaks follow gravity in the local frame;
// the lower members collect road dust and the top faces chalk in the sun.
export function weatherCranePaint(material) {
  material.onBeforeCompile = shader => {
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vEnamelPos; varying vec3 vEnamelNormal;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vEnamelPos = position;
        #ifdef USE_INSTANCING
          vEnamelPos.x += instanceMatrix[3].x;
        #endif
        vEnamelNormal = normal;`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec3 vEnamelPos;
        varying vec3 vEnamelNormal;
        float finishHash(vec2 p) {
          vec3 q = fract(vec3(p.xyx)*.1031);
          q += dot(q,q.yzx+33.33);
          return fract((q.x+q.y)*q.z);
        }
        float finishNoise(vec2 p) {
          vec2 i=floor(p), f=fract(p);
          f=f*f*(3.-2.*f);
          return mix(mix(finishHash(i),finishHash(i+vec2(1,0)),f.x),
                     mix(finishHash(i+vec2(0,1)),finishHash(i+1.),f.x),f.y);
        }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        vec3 panelN=normalize(vEnamelNormal);
        float run = vEnamelPos.x + vEnamelPos.z * .87;
        float rain=finishNoise(vec2(run*23.,vEnamelPos.y*2.6));
        float coarse=finishNoise(vec2(run*2.8,vEnamelPos.y*3.2));
        float grit=smoothstep(.55,.94,rain)*smoothstep(.40,.77,coarse);
        float top=max(0.,panelN.y);
        float fade=.035+.085*top+.055*coarse;
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.42,.48,.49),fade);
        diffuseColor.rgb*=.89+.14*coarse;
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.145,.081,.047),grit*.53);
        diffuseColor.rgb*=mix(.84,1.,smoothstep(.46,1.70,vEnamelPos.y));`);
  };
}

// Festoon cable trolleys follow the hoist. Slack increases as the carriages
// bunch together, and pays out as the operator moves toward the bow.
export function createFestoons(craneXs) {
  const spans=6, steps=8;
  const positions=new Float32Array(craneXs.length*spans*steps*6);
  const geometry=new T.BufferGeometry();
  const points=new T.BufferAttribute(positions,3).setUsage(T.DynamicDrawUsage);
  geometry.setAttribute('position',points);
  const mesh=new T.LineSegments(geometry,new T.LineBasicMaterial({color:0x172230}));
  mesh.frustumCulled=false;
  function update(craneIndex,trolleyZ) {
    const start=-4.18;
    const step=(trolleyZ-start)/spans;
    const sag=Math.sqrt(Math.max(.019,.79*.79-step*step))*.43;
    const x=craneXs[craneIndex]-.54;
    let offset=craneIndex*spans*steps*2;
    for(let span=0;span<spans;span++){
      let prevY=3.13,prevZ=start+span*step;
      for(let j=1;j<=steps;j++){
        const t=j/steps;
        const y=3.13-sag*4*t*(1-t);
        const z=start+(span+t)*step;
        points.setXYZ(offset++,x,prevY,prevZ);
        points.setXYZ(offset++,x,y,z);
        prevY=y;prevZ=z;
      }
    }
    if(craneIndex===craneXs.length-1) points.needsUpdate=true;
  }
  return {mesh,update};
}
