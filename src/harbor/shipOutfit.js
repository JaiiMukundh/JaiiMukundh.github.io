import * as T from 'three';

// These parts join the vessel's existing material batches.
export function fitDeck({addPart, addRod, addBox, steel, enamel, dark, orange}) {
  const lifering = new T.TorusGeometry(.047,.012,8,32);
  const band = new T.TorusGeometry(.047,.0127,8,5,Math.PI*.15);
  for(const side of [-1,1]){
    for(const x of [-3.42,-4.27]){
      const z=side*.735;
      addPart(lifering,orange,x,1.155,z);
      for(let k=0;k<4;k++) addPart(band,enamel,x,1.155,z,0,0,k*Math.PI/2+.15);
    }
    // A galvanized accommodation ladder folds horizontally against its cradle.
    const z=side*.958;
    for(const y of [.316,.444]){
      addBox(steel,-2.66,y,z,1.32,.018,.025);
      for(const x of [-3.22,-2.1]) addBox(dark,x,y,z-side*.014,.066,.049,.046);
    }
    for(let i=0;i<=17;i++) addRod(steel,[-3.29+i*.074,.327,z],[-3.27+i*.074,.433,z],.006);
    // A pipe header along each side deck steps inboard around the hatch coamings.
    for(const y of [.52,.557]){
      const line=[[ -3.12,y,side*.873],[-.48,y,side*.873],[-.43,y,side*.896],
        [-.29,y,side*.896],[-.24,y,side*.873],[2.32,y,side*.873]];
      for(let i=1;i<line.length;i++) addRod(steel,line[i-1],line[i],.012);
      for(let x=-2.9;x<2.3;x+=.32) addBox(dark,x,y-.010,side*.873,.022,.036,.035);
    }
    // Stud-link chain paying out of the windlass toward the hawse.
    const link=new T.TorusGeometry(.017,.0048,6,12);
    for(let i=0;i<21;i++) {
      const t=i/20;
      addPart(link,steel,4.37+.48*t,.784-.016*t,side*(.299-.081*t),
        i%2 ? .3 : 1.42,0,0,1.25,.78,1);
    }
  }
}

// View-facing puffs expand and shear as the warm exhaust leaves the twin
// uptakes. Animation uses the voyage clock so the pause control freezes it.
export function createExhaust() {
  const material=new T.ShaderMaterial({
    transparent:true,depthWrite:false,
    uniforms:{clock:{value:0},throttle:{value:1}},
    vertexShader:`
      uniform float clock,throttle;
      varying vec2 coord;
      varying float age,seed;
      void main(){
        float id=float(gl_InstanceID);
        seed=fract(id*.61803);
        age=fract(clock*.18+id/40.);
        float bend=age*age;
        vec3 offset=vec3(-age*(1.2+throttle*.75)-bend*.62,
          age*.89+.035*sin(clock+id)*age, (mod(id,2.)-.5)*.186+age*.1*sin(id*7.+age*5.));
        vec4 center=modelViewMatrix*vec4(offset,1.);
        float size=.074+age*.71;
        center.xy+=position.xy*size*vec2(1.35,1.);
        coord=uv*2.-1.;
        gl_Position=projectionMatrix*center;
      }`,
    fragmentShader:`
      varying vec2 coord;
      varying float age,seed;
      float hash(vec2 p){return fract(sin(dot(p,vec2(43.71,17.13)))*4375.32);}
      float noise(vec2 p){
        vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
      }
      void main(){
        vec2 p=coord*2.+seed*14.+age;
        float wisps=.68*noise(p)+.32*noise(p*2.7);
        float density=1.-smoothstep(.12,.97,length(coord)+(wisps-.5)*.8);
        float alpha=density*.115*smoothstep(0.,.09,age)*(1.-smoothstep(.15,1.,age));
        gl_FragColor=vec4(mix(vec3(.084,.089,.102),vec3(.32,.31,.29),wisps),alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  });
  const geometry=new T.InstancedBufferGeometry().copy(new T.PlaneGeometry(1,1));
  geometry.instanceCount=40;
  const mesh=new T.Mesh(geometry,material);
  mesh.position.set(-4.64,2.37,0);
  mesh.frustumCulled=false;
  return {mesh,update(seconds,speed){
    material.uniforms.clock.value=seconds;
    material.uniforms.throttle.value=speed;
  }};
}
