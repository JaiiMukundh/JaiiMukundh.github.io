import * as T from 'three';

// The sky is drawn at infinity. The mountains and the lights are in world space.
export function blueHour(scene, vessel, ocean) {
  const dusk={value:1}, clock={value:0};
  const sky=new T.Mesh(new T.SphereGeometry(164,48,24),new T.ShaderMaterial({
    side:T.BackSide,depthWrite:false,
    uniforms:{dusk,clock},
    vertexShader:`
      varying vec3 direction;
      void main(){
        direction=position;
        gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
      }`,
    fragmentShader:`
      varying vec3 direction;
      uniform float dusk,clock;
      float hash(vec2 p){
        vec3 q=fract(vec3(p.xyx)*.1031);
        q+=dot(q,q.yzx+33.33);
        return fract((q.x+q.y)*q.z);
      }
      float noise(vec2 p){
        vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
      }
      void main(){
        vec3 d=normalize(direction);
        float h=max(0.,d.y);
        vec2 uv=vec2(atan(d.x,-d.z),h);
        vec2 p=uv*vec2(4.,21.)+vec2(clock*.009,0.);
        float clouds=.53*noise(p)+.27*noise(2.26*p)+.13*noise(p*5.1)+.07*noise(p*12.1);
        vec3 color=mix(vec3(.15,.31,.8),vec3(.008,.022,.17),smoothstep(.0,.18,h));
        color=mix(color,vec3(.001,.003,.019),smoothstep(.13,.37,h));
        color+=vec3(.1,.045,.18)*exp(-abs(h-.084)*16.)*smoothstep(.36,.75,clouds);
        color*=.63+.67*clouds;
        vec2 cell=uv*220.;
        float star=hash(floor(cell));
        color+=vec3(.84,.91,1.)*step(.979,star)*smoothstep(.14,.45,h)
             *exp(-length(fract(cell)-.5)*14.)*(.7+.3*sin(clock+star*980.));
        float ridge=.019+.026*noise(uv.xx*11.)+.009*noise(uv.xx*55.);
        color=mix(color,vec3(.021,.056,.18),1.-smoothstep(ridge,ridge+.003,h));
        vec3 day=mix(vec3(.55,.7,.93),vec3(.08,.22,.47),smoothstep(.0,.55,h));
        gl_FragColor=vec4(mix(day,color,dusk),1.);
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
      varying float phase;
      void main(){
        vec4 v=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*v;
        gl_PointSize=clamp(size*18./max(1.,-v.z),2.,64.);
        phase=position.x*13.;
      }`,
    fragmentShader:`
      uniform float clock,dusk;
      varying float phase;
      void main(){
        vec2 p=2.*gl_PointCoord-1.;
        float r=length(p);
        float glow=exp(-7.*r)*.76+exp(-32.*abs(p.y)-3.*abs(p.x))*.31;
        vec3 c=vec3(.28,.63,1.)*glow+vec3(2.2)*exp(-180.*r*r);
        gl_FragColor=vec4(c,dusk*(.92+.08*sin(clock*2.+phase)));
      }`
  });
  function fixtures(parent,list){
    const geometry=new T.BufferGeometry();
    geometry.setAttribute('position',new T.Float32BufferAttribute(list.flatMap(a=>a.slice(0,3)),3));
    geometry.setAttribute('size',new T.Float32BufferAttribute(list.map(a=>a[3]),1));
    const lights=new T.Points(geometry,lightMaterial);
    lights.layers.enable(1);
    parent.add(lights);
  }
  const dock=[];
  for(const x of [-6.2,-2.45,1.35,5.15]){
    for(const dx of [-.45,.45])dock.push([x+dx,3.48,-2.04,32]);
    dock.push([x+.62,2.99,-.99,24]);
  }
  for(let x=-11;x<=11;x+=5.5)for(const dx of [-.36,0,.36])dock.push([x+dx,4.44,-10.61,43]);
  for(let i=0;i<130;i++) dock.push([i*.58-44,.65+.7*Math.sin(i*123)**4,-21,10+6*Math.sin(i)]);
  fixtures(scene,dock);
  const deck=[[-3.82,2.68,0,25]];
  for(const sign of [-1,1]){
    for(let i=0;i<13;i++) deck.push([-4.2+i*.62,.69,sign*.95,10]);
    for(let i=0;i<5;i++)deck.push([-4.21+i*.17,1.8,sign*.96,12]);
  }
  fixtures(vessel,deck);
  const key=new T.DirectionalLight(0x83baff,1);
  key.position.set(4,6,9);
  scene.add(key);
  const lamps=[-3.25,3.45].map(x=>{
    const l=new T.PointLight(0x94dfff,1,3.8,1.6);
    l.position.set(x,1.58,1.25);
    vessel.add(l);return l;
  });
  const fog=new T.Color(0x234592);
  return (seconds,travel,st)=>{
    const k=1-T.MathUtils.smoothstep(travel,.32,.90);
    dusk.value=k;clock.value=seconds;
    key.intensity=.43+k*1.1;
    for(const lamp of lamps)lamp.intensity=1.4*k;
    scene.fog.color.copy(ocean.uniforms.uFogColor.value).lerp(fog,k);
    scene.environmentIntensity=st.envIntensity*(1-.74*k);
    return k;
  };
}
