import * as T from 'three';

// The folds start at the rectangular liner, settle into a soft oval and unwind
// into the aspect ratio of a manuscript. One continuous mesh keeps every joint
// closed, even when the camera is within a few millimetres of it.
export const pageX = 3.64;
export const pageHeight = .32;

// Radius multiplier for the pressed corrugation: rounded crowns with a shallow
// web between them. It is geometry, not a painted line, so the ribs shade like
// real steel as the camera passes them.
function ribProfile(t, ribs, depth) {
  const f = t * ribs;
  const phase = f - Math.floor(f);
  return 1 + depth * Math.cos(phase * Math.PI * 2 - Math.PI) * .5;
}

export function createPassage(loader) {
  const root = new T.Group();
  const pos=[], uv=[], indices=[];
  const rows=640, cols=160;
  const ribs=30;
  for(let i=0;i<=rows;i++){
    const t=i/rows, x=T.MathUtils.lerp(.399,pageX,t);
    // A gentle waist instead of a hard bulge, then a smooth settle into the
    // portrait page. No roll: the cross-section stays level the whole way.
    const bell=Math.sin(Math.PI*t)**2;
    const swell=Math.sin(Math.PI*Math.min(1,t*1.15))**2;
    const portrait=T.MathUtils.smootherstep(t,.60,.995);
    const rib=ribProfile(t,ribs,.0065)*(1-.55*portrait);
    const height=(.139+.028*swell+.021*portrait)*rib;
    const width=(.168+.052*swell+(.16*1160/1500-.168)*portrait)*rib;
    for(let j=0;j<=cols;j++){
      const a=j/cols*2*Math.PI;
      const c=Math.cos(a),s=Math.sin(a);
      // Rounded rectangle at the mouth, ellipse through the passage.
      const scale=1/(bell+(1-bell)*Math.max(Math.abs(c),Math.abs(s)));
      const y=height*s*scale,z=width*c*scale;
      pos.push(x,y,z);
      uv.push(j/cols,t);
      const k=i*(cols+1)+j;
      if(i&&j)indices.push(k-cols-2,k-1,k,k-cols-2,k,k-cols-1);
    }
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  const lining=new T.ShaderMaterial({
    side:T.DoubleSide,
    uniforms:{arrival:{value:0}},
    vertexShader:`
      varying vec2 coord;
      varying vec3 N,V;
      void main(){
        coord=uv;
        vec4 eye=modelViewMatrix*vec4(position,1.);
        V=-eye.xyz;
        N=normalMatrix*normal;
        gl_Position=projectionMatrix*eye;
      }`,
    fragmentShader:`
      uniform float arrival;
      varying vec2 coord;
      varying vec3 N,V;
      float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      void main(){
        float t=coord.y;
        float u=coord.x;
        vec3 n=normalize(N);
        vec3 v=normalize(V);
        float facing=abs(dot(n,v));
        float rim=1.-facing;
        // Long panel seams every quarter turn, softened by the pixel footprint.
        float rail=abs(fract(u*4.+.5)-.5);
        float seam=1.-smoothstep(.002,.016+fwidth(u)*2.,rail);
        // Warm work light at the container mouth, cool page light at the far end.
        float depth=smoothstep(0.,1.,t);
        vec3 warm=vec3(.62,.42,.20);
        vec3 cool=vec3(.34,.55,.66);
        vec3 light=mix(warm,cool,depth);
        // Soft pools of light down the passage, never strobing.
        float pool=.55+.45*cos(t*12.4+.6);
        // Ambient occlusion that darkens the web and the grazing walls.
        float ao=.42+.58*facing;
        vec3 base=vec3(.040,.055,.078);
        vec3 col=base+light*(.085+.17*facing)*(.30+.70*depth)*ao*(.72+.28*pool);
        col+=cool*.055*seam*(.35+.65*t);
        // Dust and handling grime, low frequency only.
        float grime=hash(floor(vec2(u*220.,t*160.)));
        col*= .92+.08*grime;
        // Faint bounce off the floor and ceiling.
        col+=vec3(.020,.028,.034)*smoothstep(.2,.9,n.y*.5+.5);
        // The page opening glows softly and the mouth fades to the liner.
        col+=vec3(.10,.155,.185)*pow(t,7.);
        col*=smoothstep(0.,.035,t);
        // Meet the page ground after exposure and the film curve.
        col=mix(col,vec3(.015,.024,.037),arrival);
        gl_FragColor=vec4(col,1.);
      }`
  });
  root.add(new T.Mesh(geo,lining));
  // Soft light bloom behind the manuscript so the page reads as the source of
  // the cool daylight at the end of the passage instead of a pasted-on card.
  const glowCanvas=document.createElement('canvas');
  glowCanvas.width=glowCanvas.height=256;
  const glowCtx=glowCanvas.getContext('2d');
  const glowFill=glowCtx.createRadialGradient(128,128,10,128,128,128);
  glowFill.addColorStop(0,'rgba(196,226,245,.85)');
  glowFill.addColorStop(.45,'rgba(120,170,205,.28)');
  glowFill.addColorStop(1,'rgba(60,100,140,0)');
  glowCtx.fillStyle=glowFill;
  glowCtx.fillRect(0,0,256,256);
  const glowTex=new T.CanvasTexture(glowCanvas);
  glowTex.colorSpace=T.SRGBColorSpace;
  const glow=new T.Mesh(new T.PlaneGeometry(1.25,1.25),
    new T.MeshBasicMaterial({map:glowTex,transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false}));
  glow.rotation.y=-Math.PI/2;
  glow.position.x=pageX-.004;
  root.add(glow);
  const paper=loader.load('paper-pages/page-1.webp');
  paper.colorSpace=T.SRGBColorSpace;
  paper.anisotropy=8;
  const sheet=new T.Mesh(new T.PlaneGeometry(pageHeight*1160/1500+.001,pageHeight+.001),
    new T.MeshBasicMaterial({map:paper,color:0xc9ced2,fog:false}));
  sheet.rotation.y=-Math.PI/2;
  sheet.position.x=pageX;
  root.add(sheet);
  return {root,arrival:lining.uniforms.arrival};
}
