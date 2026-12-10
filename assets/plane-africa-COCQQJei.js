import{Ar as e,Dt as t,E as n,Er as r,Et as i,Ft as a,Gn as o,Gt as s,H as c,Jn as l,K as u,M as d,Mt as f,O as p,Ot as m,P as h,Q as g,Tr as _,V as v,Vn as y,Vt as b,Z as x,Zt as S,cr as C,et as w,g as T,gr as E,ht as D,ir as O,j as k,k as A,kt as j,l as M,nn as N,q as P,qn as F,rn as I,u as L,v as R,vr as z,wr as ee,wt as B,zn as te,zt as V}from"./three.core-BWqOGJ2w.js";import{n as ne,t as H}from"./three.module-05AGZFx_.js";import{t as U}from"./plane-africa-state-DLv8TrHS.js";import{i as re,r as ie,t as W}from"./resources-AXk8GAMF.js";import{a as ae,c as oe,d as se,i as ce,n as le,o as ue,r as de,s as fe,t as pe}from"./renderer-D5RiYaq6.js";import{n as me,r as he,t as ge}from"./meshopt_decoder.module-irlDci48.js";async function _e(e){let t=new DataView(e);if(t.getUint32(0,!0)!==842028102)return e;let n=t.getUint32(4,!0),r=t.getUint32(8,!0),i=t.getUint32(12,!0),a=t.getUint32(16,!0);if(e.byteLength!==20+i+a)throw Error(`Truncated compressed terrain`);await ge.ready;let o=new Uint8Array(n*20),s=new ArrayBuffer(16+n*20+r*4),c=new Uint8Array(s),l=new DataView(s);l.setUint32(0,825250886,!0),l.setUint32(4,n,!0),l.setUint32(8,r,!0),ge.decodeVertexBuffer(o,n,20,new Uint8Array(e,20,i)),ge.decodeIndexSequence(new Uint8Array(s,16+n*20),r,4,new Uint8Array(e,20+i,a));for(let e=0;e<n;e++)c.set(o.subarray(e*20,e*20+12),16+e*12),c.set(o.subarray(e*20+12,(e+1)*20),16+n*12+e*8);return s}var ve=6371e3,ye=1800,be=1.8;function xe(e){return e+Math.max(0,e-ye)*.8}function Se(e,t){return ve-Math.sqrt(Math.max(0,ve**2-e**2-t**2))}function Ce(e){let t=Se(e.x,e.z);return e.y=xe(e.y+t)-t,e}var we=e=>he(`world/plane-africa/terrain/${e}`);async function Te(e,t){let n=await fetch(e,{signal:t});if(!n.ok)throw Error(`Flight landscape ${e}: ${n.status}`);let r=await n.arrayBuffer(),i=new Uint8Array(r,0,Math.min(2,r.byteLength));if(i[0]!==31||i[1]!==139)return r;let a=new Blob([r]).stream().pipeThrough(new DecompressionStream(`gzip`));return new Response(a).arrayBuffer()}function Ee(e){let t=new DataView(e);if(t.getUint32(0,!0)!==825250886)throw Error(`Unsupported flight terrain geometry`);let n=t.getUint32(4,!0),r=t.getUint32(8,!0),i=16+n*12,a=i+n*8;if(e.byteLength!==a+r*4)throw Error(`Truncated flight terrain geometry`);let o=new L;o.setAttribute(`position`,new M(new Float32Array(e,16,n*3),3)),o.setAttribute(`uv`,new M(new Float32Array(e,i,n*2),2)),o.setIndex(new M(new Uint32Array(e,a,r),1));let s=new _,c=o.attributes.position;for(let e=0;e<c.count;e++)Ce(s.fromBufferAttribute(c,e)),c.setY(e,s.y);return o.computeBoundingBox(),o.computeBoundingSphere(),o}function De(e,t,n){return new l({defines:n?{CORRIDOR_MAP:1}:{},uniforms:{surfaceMap:{value:e},landscapeTime:t,cloudShadowStrength:{value:.13},...n?{corridorMap:{value:n.map},corridorBounds:{value:new r(...n.boundsEastNorthMetres)},corridorBlendMetres:{value:n.edgeBlendMetres}}:{}},toneMapped:!1,fog:!1,vertexShader:`varying vec2 surfaceUv;
      varying vec3 terrainPosition;
      varying float terrainDistance;
      void main() {
        surfaceUv=uv; terrainPosition=position;
        vec4 view=modelViewMatrix*vec4(position,1.);
        terrainDistance=length(view.xyz);
        gl_Position=projectionMatrix*view;
      }`,fragmentShader:`uniform sampler2D surfaceMap;
      #ifdef CORRIDOR_MAP
        uniform sampler2D corridorMap;
        uniform vec4 corridorBounds;
        uniform float corridorBlendMetres;
      #endif
      uniform float landscapeTime,cloudShadowStrength;
      varying vec2 surfaceUv;
      varying vec3 terrainPosition;
      varying float terrainDistance;
      float hash(vec2 p) { return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
      float noise(vec2 p) {
        vec2 cell=floor(p),f=fract(p); f=f*f*(3.-2.*f);
        return mix(mix(hash(cell),hash(cell+vec2(1.,0.)),f.x),
          mix(hash(cell+vec2(0.,1.)),hash(cell+vec2(1.)),f.x),f.y);
      }
      void main() {
        float plains=1.-smoothstep(2300.,4100.,terrainPosition.y);
        vec3 colour=texture2D(surfaceMap,surfaceUv,plains*4.5).rgb;
        #ifdef CORRIDOR_MAP
          vec2 ground=vec2(terrainPosition.x,-terrainPosition.z);
          vec2 detailUv=(ground-corridorBounds.xy)/(corridorBounds.zw-corridorBounds.xy);
          vec2 edge=min(ground-corridorBounds.xy,corridorBounds.zw-ground);
          float weight=smoothstep(0.,corridorBlendMetres,min(edge.x,edge.y));
          vec4 detailColour=texture2D(corridorMap,clamp(detailUv,vec2(0.),vec2(1.)),plains*4.5);
          colour=mix(colour,detailColour.rgb,weight*detailColour.a);
        #endif
        float evening=max(0.,landscapeTime)/(max(0.,landscapeTime)+180.);
        // Warm skylight lifts occluded forest without bleaching the measured surface colour.
        float luminance=dot(colour,vec3(.2126,.7152,.0722));
        float shaded=1.-smoothstep(.08,.38,luminance);
        vec3 warmFill=sqrt(max(colour,vec3(0.)))*vec3(1.055,1.015,.965);
        colour=mix(colour,warmFill,shaded*.38);
        colour=mix(colour,vec3(.68,.48,.35),shaded*.055);
        vec2 wind=vec2(3.2,-1.1)*landscapeTime;
        vec2 groundPosition=terrainPosition.xz-wind;
        vec2 shadowAxis=normalize(vec2(.70,.71));
        vec2 p=vec2(dot(groundPosition,shadowAxis)/(1.+evening*.14),
          dot(groundPosition,vec2(-shadowAxis.y,shadowAxis.x)))*.00018;
        float cover=noise(p)*.68+noise(p*2.07+vec2(8.4,2.7))*.32;
        float shadow=smoothstep(.46,.76,cover)*cloudShadowStrength;
        colour*=1.-shadow;
        // The fixed terrain bake retains its shadows; only the last light's tint evolves.
        colour*=mix(vec3(1.),vec3(1.025,.992,.965),evening);
        float air=1.-exp(-max(0.,terrainDistance-9000.)*.000004);
        // Warm atmospheric fill keeps the distant plains calm without veiling the summit's ice.
        float quietGround=plains*(.86+.06*smoothstep(8000.,30000.,terrainDistance));
        float value=dot(colour,vec3(.2126,.7152,.0722));
        colour=mix(colour,vec3(value)*vec3(1.12,.98,.88),quietGround*.45);
        vec3 distantPlain=vec3(.84,.63,.49)*(1.-shadow*.45);
        colour=mix(colour,distantPlain,quietGround);
        colour=mix(colour,vec3(1.,.82,.69),air);
        gl_FragColor=vec4(colour,1.);
      }`})}async function Oe({texture:e,scheduler:n,signal:r}){let i=new u;i.name=`Measured Kilimanjaro terrain`;let a={value:0},o=await fetch(we(`metadata.json`),{signal:r});if(!o.ok)throw Error(`Flight landscape metadata: ${o.status}`);let s=await o.json(),c=new Float32Array(await Te(we(s.heightQuery.file),r)),l=[];try{let o=s.foregroundDetail,u=o?{...o,map:await e(`terrain/${o.texture}`,!1)}:null;for(let[o,c]of Object.entries(s.meshes)){let s=await _e(await Te(we(c.geometry),r)),d=await e(`terrain/${c.texture}`,!1),f=()=>{if(r?.aborted)throw new DOMException(`Flight landscape cancelled`,`AbortError`);let e=Ee(s),n=De(d,a,u?.meshes.includes(o)?u:null);l.push(n);let c=new t(e,n);c.name=`Measured ${o} terrain`,i.add(c)};n?await n.run(`Build ${o} flight terrain`,f):f()}let d=Object.fromEntries(Object.entries(s.anchors).map(([e,t])=>[e,Ce(new _(...t))]));function f(e,t){let n=s.heightQuery,[r,i,a,o]=n.boundsEastNorthMetres,l=B.clamp((e-r)/(a-r)*(n.width-1),0,n.width-1),u=B.clamp((o-t)/(o-i)*(n.height-1),0,n.height-1),d=Math.min(Math.floor(l),n.width-2),f=Math.min(Math.floor(u),n.height-2),p=l-d,m=u-f,h=f*n.width+d;return xe(B.lerp(B.lerp(c[h],c[h+1],p),B.lerp(c[h+n.width],c[h+n.width+1],p),m))-Se(e,-t)}return i.userData.landscape={triangles:s.totalTriangles,textureBytes:s.estimatedTextureRgbaMipmappedBytes,prototype:s.prototype,displayReliefScale:be,displayReliefBaseMetres:1800},{object:i,metadata:s,anchors:d,heightAt:f,update(e){a.value=e},setCloudShadowStrength(e){l.forEach(t=>{t.uniforms.cloudShadowStrength.value=e})}}}catch(e){throw i.traverse(e=>e.geometry?.dispose()),l.forEach(e=>e.dispose()),i.clear(),e}}function ke(){let e=new Uint8Array(64**3),t=[],r=4988721,i=()=>(r=Math.imul(r,1664525)+1013904223>>>0,r/4294967296);for(let e of[8,16,32,64])t.push({knots:e,values:Float32Array.from({length:e**3},i)});let a=[.52,.27,.14,.07],o=e=>e*e*(3-2*e);for(let n=0;n<64;n++)for(let r=0;r<64;r++)for(let i=0;i<64;i++){let s=0;for(let e=0;e<t.length;e++){let{knots:c,values:l}=t[e],u=i/64*c,d=r/64*c,f=n/64*c,p=Math.floor(u),m=Math.floor(d),h=Math.floor(f),g=o(u-p),_=o(d-m),v=o(f-h),y=0;for(let e=0;e<2;e++)for(let t=0;t<2;t++)for(let n=0;n<2;n++)y+=l[((h+e)%c*c+(m+t)%c)*c+(p+n)%c]*(n?g:1-g)*(t?_:1-_)*(e?v:1-v);s+=y*a[e]}e[(n*64+r)*64+i]=Math.round(s*255)}let s=new n(e,64,64,64);return s.format=te,s.type=E,s.minFilter=s.magFilter=D,s.wrapS=s.wrapT=s.wrapR=y,s.unpackAlignment=1,s.generateMipmaps=!1,s.needsUpdate=!0,s.name=`Seeded four-octave scalar cloud density noise`,s}var Ae=`
attribute vec3 cloudCentre;
attribute vec4 cloudShape, cloudDetail, cloudVolume, cloudSeed;
varying vec3 centreInView;
varying vec2 planeOffset;
varying mat3 viewToUnit;
varying vec4 seedAndKind;
varying float puffOpacity, highCloud;
void main(){
  vec4 centre=modelViewMatrix*vec4(cloudCentre,1.);
  float objectScale=length(modelMatrix[0].xyz);
  vec2 base=(uv-.5)*cloudShape.xy*objectScale;
  planeOffset=vec2(base.x+cloudDetail.z*base.y,base.y+cloudDetail.x*base.x);
  float c=cos(cloudVolume.w),s=sin(cloudVolume.w);
  mat3 axes=mat3(vec3(c,0.,s)*cloudVolume.x,vec3(0.,cloudVolume.y,0.),vec3(-s,0.,c)*cloudVolume.z);
  viewToUnit=inverse(mat3(modelViewMatrix)*axes);
  centreInView=centre.xyz; seedAndKind=cloudSeed;
  puffOpacity=cloudShape.w*smoothstep(90.,650.,-centre.z);
  highCloud=cloudDetail.w;
  gl_Position=projectionMatrix*(centre+vec4(planeOffset,0.,0.));
}`,je=`
uniform sampler3D densityNoise;
uniform sampler2D contactMap;
uniform sampler2D sceneDepth;
uniform vec2 cloudRenderSize;
uniform float sceneDepthEnabled;
uniform vec3 sunInView,upInView;
uniform mat4 projectionMatrix,viewToLandscape;
uniform vec4 contactBounds;
uniform float evolutionTime,lowCloudCeiling;
varying vec3 centreInView;
varying vec2 planeOffset;
varying mat3 viewToUnit;
varying vec4 seedAndKind;
varying float puffOpacity,highCloud;
float field(vec3 p){
  float support=1.-dot(p,p);
  if(support<=0.)return 0.;
  vec3 seed=seedAndKind.xyz;
  float kind=seedAndKind.w;
  vec3 drift=vec3(evolutionTime*.0009,0.,evolutionTime*.0005);
  vec3 q=p;
  q.x+=.13*sin(p.z*3.+seed.x*21.);
  if(highCloud>.5)q*=vec3(.22,1.8,2.2);
  float coarse=texture(densityNoise,q*.24+seed+drift).r;
  float detail=texture(densityNoise,q*.74+seed.zxy+coarse*.12+drift*.35).r;
  float fbm=coarse*.72+detail*.28;
  if(highCloud>.5){
    float edgeThreshold=.42+.18*pow(clamp(1.-support,0.,1.),2.);
    return smoothstep(0.,.04,support)*smoothstep(edgeThreshold,edgeThreshold+.18,fbm)*.65;
  }
  // A broad condensation base supports unequal rising lobes. Their density is
  // three-dimensional, so the towers keep their depth through the camera arc.
  vec3 basePoint=p*vec3(1.12,1.85,1.12)+vec3(0.,.53,0.);
  float body=1.-dot(basePoint,basePoint);
  vec3 crown=p-vec3((fract(seed.x*9.)-.5)*.28,.22,(fract(seed.z*7.)-.5)*.25);
  float shape=max(body,(.61-dot(crown,crown))*1.65);
  vec3 left=p-vec3(-.35,.06+fract(seed.y*13.)*.19,.14);
  vec3 right=p-vec3(.32,.08+fract(seed.z*11.)*.23,-.17);
  shape=max(shape,(.32-dot(left,left))*2.1);
  shape=max(shape,(.29-dot(right,right))*2.2);
  vec3 shoulder=p-vec3(.08,.42+fract(seed.x*17.)*.12,.36);
  shape=max(shape,(.19-dot(shoulder,shoulder))*2.2);
  // Density varies throughout the body, not only in its last opaque shell.
  // Uneven cores admit light into the folds between rising billows.
  float erosion=(coarse-.5)*2.75+(detail-.5)*.95;
  float density=smoothstep(.14,.68,shape*.62+erosion);
  density*=.7+.3*smoothstep(.32,.68,fbm);
  // Deep interiors stay coherent when erosion opens the outer folds. This is
  // weaker than an opaque core, so internal light and density still vary.
  float core=smoothstep(.36,.82,shape)*(.24+.10*coarse);
  density=max(density,core);
  float base=smoothstep(-.77,-.57,p.y+(coarse-.5)*.13);
  return density*smoothstep(0.,.035,support)*base;

}
void main(){
  if(puffOpacity<.004)discard;
  vec3 ray=normalize(centreInView+vec3(planeOffset,0.));
  vec3 origin=viewToUnit*(-centreInView),direction=viewToUnit*ray;
  float a=dot(direction,direction),b=dot(origin,direction),c=dot(origin,origin)-1.;
  float discriminant=b*b-a*c;
  if(discriminant<=0.)discard;
  float nearT=max(0.,(-b-sqrt(discriminant))/a),farT=(-b+sqrt(discriminant))/a;
  if(sceneDepthEnabled>.5){
    float depth=texture2D(sceneDepth,gl_FragCoord.xy/cloudRenderSize).r;
    float surfaceZ=-projectionMatrix[3][2]/(depth*2.-1.+projectionMatrix[2][2]);
    farT=min(farT,surfaceZ/ray.z);
  }
  if(farT<=nearT)discard;
  vec3 lightDirection=normalize(viewToUnit*sunInView);
  float forward=pow(max(0.,dot(ray,sunInView)),6.);
  float depth=-centreInView.z;
  float steps=highCloud>.5?8.:(depth>65000.?4.:(depth>24000.?8.:10.));
  // Distant banks and thin cirrus cannot resolve a second shadow probe. Keep
  // both probes on nearby cumulus, where their folds carry the sense of volume.
  bool fullShadow=highCloud<.5&&depth<24000.;
  float stride=(farT-nearT)/steps;
  float jitter=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);
  vec3 colour=vec3(0.);float transmission=1.,firstT=farT;
  vec3 landscapeRay=(viewToLandscape*vec4(ray,0.)).xyz;
  float cameraAltitude=viewToLandscape[3].y;
  // Altitude is affine along the ray. Reject a segment that cannot contain any
  // density below the inversion before evaluating the noise volume.
  if(highCloud<.5&&min(cameraAltitude+landscapeRay.y*nearT,
    cameraAltitude+landscapeRay.y*farT)>=lowCloudCeiling)discard;
  float opticalStep=length(direction)*stride;
  for(int i=0;i<10;i++){
    if(float(i)>=steps||transmission<.015)break;
    float t=nearT+(float(i)+.46+jitter*.08)*stride;
    float ceiling=highCloud>.5?1.:1.-smoothstep(lowCloudCeiling-90.,lowCloudCeiling,cameraAltitude+landscapeRay.y*t);
    if(ceiling<=0.)continue;
    vec3 p=origin+direction*t;
    float density=field(p)*puffOpacity*ceiling;
    if(density>.015){
      firstT=min(firstT,t);
      // Optical depth towards the low sun gives the towers a shaded body.
      // The broad sky fill is cooler underneath, without an additive bright rim.
      float nearDensity=field(p+lightDirection*.21)*puffOpacity;
      float farDensity=fullShadow?field(p+lightDirection*.59)*puffOpacity:nearDensity*.55;
      float sun=exp(-(nearDensity*1.25+farDensity*.85));
      float top=smoothstep(-.65,.75,p.y);
      float localFacing=clamp(.48+(density-nearDensity)*2.1,0.,1.);
      float illumination=clamp(.18+sun*.28+localFacing*.42+top*.12,0.,1.);
      vec3 shadeColour=mix(vec3(.48,.40,.45),vec3(.72,.51,.49),top);
      vec3 radiance=mix(shadeColour,vec3(1.,.81,.63),illumination);
      radiance+=vec3(1.,.71,.42)*sun*forward*.02;
      // Thin high ice fibres retain the low sun's peach light through their
      // depth; the dense cumulus base's cool fill does not belong in them.
      if(highCloud>.5)radiance=mix(vec3(.91,.56,.48),vec3(1.,.82,.64),sun*.7+top*.3);
      float alpha=1.-exp(-density*opticalStep*7.);
      colour+=radiance*alpha*transmission;
      transmission*=1.-alpha;
    }
  }
  float alpha=1.-transmission;
  if(alpha<.005)discard;
  colour/=max(1.-transmission,.001);
  vec3 surface=ray*firstT;
  if(highCloud<.5){
    vec3 terrainPoint=(viewToLandscape*vec4(surface,1.)).xyz;
    vec2 groundUv=(terrainPoint.xz-contactBounds.xy)/(contactBounds.zw-contactBounds.xy);
    if(all(greaterThanEqual(groundUv,vec2(0.)))&&all(lessThanEqual(groundUv,vec2(1.)))){
      float ground=texture2D(contactMap,groundUv).r;
      alpha*=smoothstep(18.,150.,terrainPoint.y-ground);
    }
    alpha*=1.-smoothstep(lowCloudCeiling-40.,lowCloudCeiling,terrainPoint.y);
  }
  if(alpha<.005)discard;
  float haze=1.-exp(-length(centreInView)*.000018);
  colour=mix(colour,vec3(1.,.79,.66),haze*.22);
  vec4 projected=projectionMatrix*vec4(surface,1.);
  gl_FragDepth=clamp(projected.z/projected.w*.5+.5,0.,1.);
  gl_FragColor=vec4(colour,alpha);
}`,Me=38e3,Ne=23e4,Pe=[26e3,35e3],Fe=[205e3,225e3],Ie=[22e3,36e3],Le=(e,t,n)=>{let r=Math.max(0,Math.min(1,(e-t)/(n-t)));return r*r*(3-2*r)},Re=e=>{let t=Math.imul(e^e>>>16,2246822507);return t=Math.imul(t^t>>>13,3266489909),((t^t>>>16)>>>0)/4294967296};function ze(e,t,n){let r=e.filter(e=>e.kind===t),i=Math.ceil(Math.sqrt(r.length)),a=Math.ceil(r.length/i),o=2*n/i,s=2*n/a;for(let e=0;e<r.length;e++){let t=r[e],a=e%i,c=Math.floor(e/i);t.x=-n+(a+.5+(Re(t.clusterId*13+81)-.5)*.78)*o,t.z=-n+(c+.5+(Re(t.clusterId*23+191)-.5)*.78)*s;let l=t.x*t.x+t.z*t.z,u=6371e3-Math.sqrt(Math.max(0,6371e3**2-l));t.y=t.nominalAltitude-u,t.current.set(t.x,t.y,t.z),t.blendDepth=-(t.x*8+t.z*28)}}function Be(e,t,n,r,i,a={}){let o=e.high||e.kind===`far`,s=o?Ne:Me,c=s*2,l=e.x+t,u=e.z+n,d=Math.floor((l-r+s)/c),f=Math.floor((u-i+s)/c);a.x=l-d*c,a.z=u-f*c,a.distance=Math.hypot(a.x-r,a.z-i);let p=o?Fe:Pe;return a.visibility=1-Le(a.distance,p[0],p[1]),e.kind===`far`&&(a.visibility*=Le(a.distance,Ie[0],Ie[1])),a.cellEast=d,a.cellSouth=f,a.generation=d===0&&f===0?0:Math.imul(d,73856093)^Math.imul(f,19349663)|0,a}function Ve({responseSeconds:e=.22}={}){let t=new i,n=new i,r=new i,a={east:0,south:0,velocityEast:-5,velocitySouth:-3,sampleCount:0,meanScreenX:0,meanScreenY:0,minimumNoseToTail:0,desiredEast:-5,desiredSouth:-3,axis:[-1,0]},o=!1,s=0,c=0;function l(e=[]){o=!1,a.east=a.south=a.sampleCount=a.meanScreenX=a.meanScreenY=0,a.velocityEast=a.desiredEast=-5,a.velocitySouth=a.desiredSouth=-3;for(let t of e)t.flowEast=t.flowSouth=0,t.velocityEast=-5,t.velocitySouth=-3;return a}function u(i,l,u,d,f=!1,p=[-1,0],m=[500,0]){if(!l||!u||!Number.isFinite(i)||i<0)return a;t.multiplyMatrices(l.matrixWorldInverse,u);let h=l.projectionMatrix.elements[0]*640,g=l.projectionMatrix.elements[5]*360;o||=(n.copy(l.matrixWorldInverse),s=h,c=g,!0),r.multiplyMatrices(n,u);let _=t.elements,v=r.elements,y=Math.hypot(...p)||1,b=p[0]/y,x=p[1]/y;a.axis[0]=b,a.axis[1]=x;let S=0,C=0,w=0,T=1/0,E=0,D=0,O=0,k=Math.exp(-i/e);for(let e of d){e.flowEast??=0,e.flowSouth??=0;let t=e.high?.2:e.kind===`far`?3:1,n=m[0]*t,r=m[1]*t,a=Math.exp(-i/1.5),o=n+((e.velocityEast??n)-n)*a,l=r+((e.velocitySouth??r)-r)*a,{x:u,y:d,z:p}=e.current,y=_[0]*u+_[4]*d+_[8]*p+_[12],A=_[1]*u+_[5]*d+_[9]*p+_[13],j=-(_[2]*u+_[6]*d+_[10]*p+_[14]),M=640+h*y/j,N=360-g*A/j,P=-(v[2]*u+v[6]*d+v[10]*p+v[14]);if(j>400&&j<24e4&&P>100&&M>-240&&M<1520&&N>-240&&N<960){let t=v[0]*u+v[4]*d+v[8]*p+v[12],n=v[1]*u+v[5]*d+v[9]*p+v[13],r=i>0?(h*y/j-s*t/P)/i:0,a=i>0?(-g*A/j+c*n/P)/i:0,f=1/(j*j),m=h*(_[0]*j+y*_[2])*f,E=h*(_[8]*j+y*_[10])*f,D=-g*(_[1]*j+A*_[2])*f,O=-g*(_[9]*j+A*_[10])*f,F=m*b+D*x,I=E*b+O*x,L=F*F+I*I,R=r*b+a*x,z=1-B.smoothstep(j,1800,14e3),ee=1-B.smoothstep(j,18e3,65e3),te=e.high?8:8+ee*57+z*150;if(L>1e-12){let e=te-R-F*o-I*l;o+=F*e/L*(1-k),l+=I*e/L*(1-k);let t=te*.65-R-F*o-I*l;t>0&&(o+=F*t/L,l+=I*t/L)}if(i>0)for(let e=0;e<4;e++){let e=u+o*i,r=p+l*i,a=6371e3,f=Math.sqrt(Math.max(1,a*a-u*u-p*p)),m=Math.sqrt(Math.max(1,a*a-e*e-r*r)),v=d+m-f,y=_[0]*e+_[4]*v+_[8]*r+_[12],S=_[1]*e+_[5]*v+_[9]*r+_[13],C=-(_[2]*e+_[6]*v+_[10]*r+_[14]);if(C<100)break;let w=((h*y/C-s*t/P)*b+(-g*S/C+c*n/P)*x)/i,T=te*.65+1-w;if(T<=0)break;let E=-e/m,D=-r/m,O=(e,t,n)=>(h*(e*C+y*n)*b-g*(t*C+S*n)*x)/(C*C),k=O(_[0]+_[4]*E,_[1]+_[5]*E,_[2]+_[6]*E),A=O(_[8]+_[4]*D,_[9]+_[5]*D,_[10]+_[6]*D),j=k*k+A*A;if(j<1e-14)break;o+=k*T/j,l+=A*T/j}let V=Math.hypot(o,l);if(V>2e5&&(o*=2e5/V,l*=2e5/V),e.visibility>.05&&M>0&&M<1280&&N>0&&N<720){let e=r+m*o+E*l,t=a+D*o+O*l;C+=e,w+=t,T=Math.min(T,e*b+t*x),S++}}else{let e=1-Math.exp(-i/2);o+=(n-o)*e,l+=(r-l)*e}!f&&i>0&&(e.flowEast+=o*i,e.flowSouth+=l*i,e.velocityEast=o,e.velocitySouth=l),E+=o,D+=l,O++}return a.sampleCount=S,a.meanScreenX=S?C/S:0,a.meanScreenY=S?w/S:0,a.minimumNoseToTail=S?T:0,a.velocityEast=a.desiredEast=E/Math.max(1,O),a.velocitySouth=a.desiredSouth=D/Math.max(1,O),!f&&i>0&&(a.east+=a.velocityEast*i,a.south+=a.velocitySouth*i),n.copy(l.matrixWorldInverse),s=h,c=g,a}return{state:a,reset:l,update:u}}var G=new _(-.40551699,.06060188,-.91207641).normalize();`${G.toArray().map(e=>e.toFixed(8)).join(`,`)}`;function He(){let e={value:G.clone()},t={value:0};return{sun:e,progress:t,update(n){t.value=1-Math.exp(-Math.max(0,n)/300),e.value.copy(G),e.value.y-=.027*t.value,e.value.normalize()}}}function Ue(e,t=1,n){e.onBeforeCompile=e=>{e.uniforms.flightSunDirection=n?.sun??{value:G},e.uniforms.flightEveningProgress=n?.progress??{value:0},e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 flightSunDirection; uniform float flightEveningProgress;`),e.fragmentShader=e.fragmentShader.replace(`#include <lights_fragment_begin>`,`
      vec3 geometryPosition = -vViewPosition;
      vec3 geometryNormal = normal;
      vec3 geometryViewDir = isOrthographic ? vec3(0.,0.,1.) : normalize(vViewPosition);
      vec3 geometryClearcoatNormal = vec3(0.);
      #ifdef USE_CLEARCOAT
        geometryClearcoatNormal = clearcoatNormal;
      #endif
      vec3 eveningNormal = inverseTransformDirection(normal, viewMatrix);
      IncidentLight eveningKey;
      eveningKey.direction = normalize((viewMatrix * vec4(flightSunDirection,0.)).xyz);
      eveningKey.color = vec3(10.1,6.55,3.7) * ${t.toFixed(3)};
      eveningKey.color *= mix(vec3(1.),vec3(1.02,.95,.90),flightEveningProgress);
      eveningKey.visible = true;
      RE_Direct(eveningKey, geometryPosition, geometryNormal, geometryViewDir,
        geometryClearcoatNormal, material, reflectedLight);
      float skyHemisphere = smoothstep(-.45,.62,eveningNormal.y);
      vec3 irradiance = mix(vec3(.55,.375,.39),vec3(2.55,1.83,1.47),skyHemisphere);
      irradiance += vec3(.22,.13,.085) * max(0.,dot(eveningNormal,normalize(vec3(-.25,.6,1.))));
      irradiance *= ${t.toFixed(3)};
      vec3 radiance = vec3(0.), iblIrradiance = vec3(0.), clearcoatRadiance = vec3(0.);
    `)},e.customProgramCacheKey=()=>`africa-apricot-evening-shaped-fill-${t}`}var We={east:-5,south:-3},Ge=185e3,Ke=[-50578,-40854,49466,48201],qe=6371e3,K=Math.atan2(We.south,We.east);function Je(e){let t=711319,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296),r=[],i=(e,t)=>qe-Math.sqrt(Math.max(0,qe**2-e*e-t*t)),a=(t,n)=>{if(t<Ke[0]||t>Ke[2]||n<Ke[1]||n>Ke[3])return-i(t,n);let r=e?.(t,-n);return Number.isFinite(r)?r:-i(t,n)};function o(e,t,o,s,c,l,u,d=`deck`){let f=i(e,t),p=a(e,t),m=c-f;if(d!==`high`&&p>m+l*.2)return;let h=n(),g=d===`tower`?2:d===`belt`?1:h<.64?0:h<.85?1:3,v=d===`high`?16+Math.floor(n()*4):g*4+Math.floor(n()*4),y=K+(n()-.5)*.9;if(d!==`high`){let e=[[1,1,1],[1.2,.97,.76],[.88,.9,1],[.8,.78,.72]][g];o*=e[0]*(.82+n()*.34),s*=e[1]*(.82+n()*.34),l*=e[2]*(.86+n()*.26),u*=g===3?.65+n()*.2:.9+n()*.1,d===`tower`&&(o=Math.max(o*1.35,l*3.1),s=Math.max(s*1.35,l*3.1)),d!==`tower`&&(c=Math.min(c,2850-l)),m=c-f}r.push({x:e,y:m,z:t,width:o,height:l,breadth:s,bearing:y,nominalAltitude:c,thickness:s*.45,opacity:u,kind:d,belt:d===`belt`,high:d===`high`,tile:v,morphology:d===`high`?`cirrus`:[`cumulus`,`stratocumulus`,`congestus`,`fragment`][g],phase:n()*Math.PI*2,evolution:n()*Math.PI*2,evolutionHeight:d===`high`?5:14,rotation:0,blendDepth:-(e*8+t*28),clusterId:r.length,current:new _(e,m,t)})}for(let e=-48e3;e<=48e3;e+=4500){let t=n()*6200;for(let r=-52e3+t;r<=52e3;r+=6200){if(n()<.19)continue;let t=e+Math.sin(r/18e3+e/11e3)*900;for(let e=0;e<2;e++){let i=r+e*1800+(n()-.5)*900,a=t+(n()-.5)*1500,s=Math.cos(K)*i-Math.sin(K)*a,c=Math.sin(K)*i+Math.cos(K)*a,l=Math.hypot(s,c);l>54e3||l>22e3&&l<35e3||o(s,c,1900+n()*1300,1450+n()*950,2200+n()*220,520+n()*330,.86+n()*.1)}}}for(let e=-37e3;e<=37e3;e+=1900){let t=n()*1900;for(let r=-37e3+t;r<=37e3;r+=1900){let t=r+(n()-.5)*1300,i=e+(n()-.5)*1200,a=Math.cos(K)*t-Math.sin(K)*i,s=Math.sin(K)*t+Math.cos(K)*i,c=Math.hypot(a,s);c<21e3||c>36500||n()<.26||o(a,s,740+n()*700,660+n()*550,2200+n()*160,280+n()*185,.84+n()*.12)}}for(let e=0;e<Math.PI*2;e+=.31){let t=13e3+2200*Math.sin(e*2.7)+n()*1700;o(-311+Math.cos(e)*t,955+Math.sin(e)*t,2300+n()*1700,1400+n()*900,2450+n()*140,420+n()*180,.78+n()*.16,`belt`),n()<.38&&o(-311+Math.cos(e+.12)*(t+2800),955+Math.sin(e+.12)*(t+2800),1800+n()*1100,1500+n()*900,2850+n()*100,1050+n()*300,.95,`tower`)}for(let e=57e3;e<=Ge;e+=15500){let t=12500/e,r=n()*t;for(let i=r;i<Math.PI*2+r;i+=t){let t=e+(n()-.5)*7e3;o(Math.cos(i)*t,Math.sin(i)*t,11500+n()*6500,5500+n()*3300,2150+n()*220,540+n()*220,.64+n()*.18,`far`)}}t=191955;for(let[e,[t,n,i,a,s,c]]of[[0,6500,2e4,28e3,6600,.92],[-6e4,6500,9e4,14e3,4e3,.9],[-2e4,6500,6e4,25200,5600,.91],[1e4,12e3,2e4,25200,6600,.9],[-1e5,6500,8e4,14e3,4e3,.9],[-1e5,6500,3e4,14e3,4e3,.91],[-1e4,6500,2e4,21e3,5e3,.9],[2e4,18e3,3e4,14e3,4e3,.88],[-1e5,6500,4e4,21e3,5e3,.9],[-6e4,6500,1e5,14e3,4e3,.91],[0,6500,4e4,33e3,5e3,.9],[5e4,6500,5e4,33e3,5e3,.9],[2e4,6500,3e4,3e4,4e3,.89],[-3e4,6500,8e4,21e3,5e3,.9],[3e4,6500,-3e4,28e3,6600,.9],[-9e4,12e3,8e4,14e3,4e3,.9],[1e4,15e3,4e4,16e3,6500,.94],[-7e4,18e3,5e4,16e3,4e3,.94],[-2e4,15e3,1e4,1e4,4e3,.94],[1e4,18e3,3e4,1e4,6500,.94],[-5e4,18e3,5e4,16e3,4e3,.94],[2e4,12e3,-1e4,1e4,4e3,.94],[1e4,12e3,1e4,1e4,4e3,.94],[5e4,15e3,-1e4,16e3,6500,.94],[-5e3,18e3,45e3,22e3,6500,.94]].entries())o(t,i,a,s,n,500,c,`high`),r.at(-1).tile=16+e%4;return ze(r,`deck`,Me),ze(r,`far`,Ne),r}var Ye=4320,q=256,Xe=Ke,Ze=(e,t)=>e.blendDepth-t.blendDepth,Qe=6371e3;async function $e({texture:e,scheduler:n,heightAt:a,sunDirection:o=G}){let c=()=>{let e=new Uint16Array(q**2);for(let t=0;t<q;t++)for(let n=0;n<q;n++){let r=B.lerp(Xe[0],Xe[2],n/255),i=B.lerp(Xe[1],Xe[3],t/255),o=a?.(r,-i)??0;e[t*q+n]=A.toHalfFloat(Number.isFinite(o)?o:0)}let n=new p(e,q,q,te,P);n.minFilter=n.magFilter=D,n.generateMipmaps=!1,n.needsUpdate=!0,n.name=`Measured cloud terrain contact heights`;let c=Je(a).sort(Ze),u=c.length;for(let e of c)e.generation=0,e.renderTile=e.tile,e.renewalScale=e.sizeScale=e.visibility=1;let d=new g,f=new s(1,1);d.index=f.index,d.attributes={...f.attributes};let m=new Float32Array(u*3),v=new Float32Array(u*4),y=new Float32Array(u*4);d.setAttribute(`cloudCentre`,new x(m,3).setUsage(h)),d.setAttribute(`cloudShape`,new x(v,4).setUsage(h)),d.setAttribute(`cloudDetail`,new x(y,4).setUsage(h));let b=new Float32Array(u*4),S=new Float32Array(u*4);for(let e=0;e<u;e++){let t=c[e],n=e*4;S[n]=Math.sin(t.clusterId*12.9898+4.1)*43758.5453%1,S[n+1]=Math.sin(t.clusterId*78.233+19.7)*19542.3981%1,S[n+2]=Math.sin(t.clusterId*39.425+91.3)*31942.2934%1,S[n+3]=t.high?4:[`cumulus`,`stratocumulus`,`congestus`,`fragment`].indexOf(t.morphology)}d.setAttribute(`cloudVolume`,new x(b,4).setUsage(h)),d.setAttribute(`cloudSeed`,new x(S,4)),d.instanceCount=u;let C={densityNoise:{value:ke()},sceneDepth:{value:null},sceneDepthEnabled:{value:0},cloudRenderSize:{value:new ee(1,1)},contactMap:{value:n},contactBounds:{value:new r(...Xe)},viewToLandscape:{value:new i},evolutionTime:{value:0},lowCloudCeiling:{value:Ye},sunInView:{value:new _},upInView:{value:new _}},w=new l({uniforms:C,transparent:!0,depthTest:!0,depthWrite:!1,fog:!1,toneMapped:!1,vertexShader:Ae,fragmentShader:je}),T=new t(d,w);T.name=`Spatial cumulus sea and high sunset streaks`,T.frustumCulled=!1,T.renderOrder=5;let E=c.filter((e,t)=>t%Math.max(1,Math.floor(u/4))===0).slice(0,4),O=new _,k={time:0,windTime:0,windSpeedScale:1,particleCount:u,clusterCount:new Set(c.map(e=>e.clusterId)).size,exampleWorldPositions:E.map(()=>[0,0,0])};T.userData.cloudMotion=k;let j=0,M=null,N=Ve(),F=new _,I=new _,L=new _,R=[-1,0],z=[500,0];k.flow=N.state;let V=new i,ne=new i,H=new _,U=new _,re={};function ie(e){e&&V.multiplyMatrices(e.matrixWorldInverse,T.matrixWorld);let t=V.elements;for(let n=0;n<u;n++){let r=c[n],i=1+(r.belt?.065:.035)*Math.sin(j/83+r.evolution),a=n*4;r.current.toArray(m,n*3);let o=Math.cos(r.bearing),s=Math.sin(r.bearing),l=r.width*r.sizeScale*i,u=r.breadth*r.sizeScale/i,d=(t[0]*o+t[8]*s)*l/2,f=(t[1]*o+t[9]*s)*l/2,p=(t[2]*o+t[10]*s)*l/2,h=(-t[0]*s+t[8]*o)*u/2,g=(-t[1]*s+t[9]*o)*u/2,_=(-t[2]*s+t[10]*o)*u/2,x=t[4]*r.height,S=t[5]*r.height,C=t[6]*r.height,w=d*d+h*h+x*x,T=d*f+h*g+x*S,E=f*f+g*g+S*S,D=Math.sqrt(w),O=Math.sqrt(E),k=!1;if(e){H.copy(r.current).applyMatrix4(V);let t=Math.max(1,-H.z),n=p*p+_*_+C*C,i=d*p+h*_+x*C,a=f*p+g*_+S*C,o=(e,t,r,o=0)=>e*H.x+t*H.y+r*H.z+o+Math.sqrt(Math.max(0,e*e*w+t*t*E+r*r*n+2*(e*t*T+e*r*i+t*r*a)))<0,s=e.projectionMatrix.elements;k=o(s[0],0,-1)||o(-s[0],0,-1)||o(0,s[5],-1)||o(0,-s[5],-1)||o(0,0,-1,-e.near)||o(0,0,1,e.far);let c=t*t-n;if(!k&&c>1){let e=(e,n,r)=>{let i=-e*t-r,a=Math.sqrt(Math.max(0,i*i-c*(e*e-n)));return Math.max(Math.abs((-i-a)/c*t-e),Math.abs((-i+a)/c*t-e))};D=e(H.x,w,d*p+h*_+x*C),O=e(H.y,E,f*p+g*_+S*C)}else k||(D=Math.abs(H.x)+t/e.projectionMatrix.elements[0],O=Math.abs(H.y)+t/e.projectionMatrix.elements[5])}if(v[a]=k?0:D*2.06,v[a+1]=k?0:O*2.06,b[a]=l/2,b[a+1]=r.height,b[a+2]=u/2,b[a+3]=r.bearing,v[a+2]=r.renderTile,v[a+3]=k?0:r.opacity*r.visibility,!r.high&&e&&!k){H.copy(r.current).applyMatrix4(V);let t=Math.max(1,-H.z),n=e.projectionMatrix.elements,i=D*n[0]/t,o=O*n[5]/t;v[a+3]*=1-Math.max(B.smoothstep(i,.34,.62),B.smoothstep(o,.32,.56))}if(r.high&&e&&(H.copy(r.current).applyMatrix4(V),H.z<0)){let t=e.projectionMatrix.elements,n=(D+0)*1.08,r=(O+0)*1.08,i=640*(1+(H.x-n)/-H.z*t[0]),o=640*(1+(H.x+n)/-H.z*t[0]),s=360*(1-(H.y+r)/-H.z*t[5]),c=360*(1-(H.y-r)/-H.z*t[5]),l=Math.max(78-o,i-485,18-c,s-151),u=1-B.smoothstep(l,24,100);v[a+3]*=1-u}y[a]=0/D,y[a+2]=0/O,y[a+1]=Math.min(Math.hypot(p,_,C)*.52,r.height*.8),y[a+3]=+!!r.high}d.attributes.cloudCentre.needsUpdate=d.attributes.cloudShape.needsUpdate=d.attributes.cloudDetail.needsUpdate=d.attributes.cloudVolume.needsUpdate=!0}function W(e){if(!e)return;T.updateWorldMatrix(!0,!1),e.updateWorldMatrix(!0,!1),ne.copy(T.matrixWorld).invert(),U.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ne);let t=0;for(let e of c){Be(e,e.flowEast??0,e.flowSouth??0,U.x,U.z,re);let{x:n,z:r,generation:i}=re,a=Qe-Math.sqrt(Math.max(0,Qe**2-n*n-r*r)),o=e.nominalAltitude-a+(e.evolutionHeight??22)*(Math.sin(j/93+e.evolution)-Math.sin(e.evolution));if(i!==e.generation){let t=Math.imul(e.clusterId+17,1664525)^Math.imul(i,1013904223);t=Math.imul(t^t>>>16,2246822507)>>>0,e.renderTile=i===0?e.tile:e.high?16+t%4:t%16,e.renewalScale=i===0?1:.86+t%1024/1023*.28,e.generation=i}t+=i===0?0:1,e.visibility=re.visibility;let s=Math.hypot(n-U.x,r-U.z);e.sizeScale=e.renewalScale*(e.kind===`far`?B.lerp(.35,1,B.smoothstep(s,5e3,25e3)):1),e.current.set(n,o,r)}ie(e),C.sunInView.value.copy(o).transformDirection(e.matrixWorldInverse),C.upInView.value.set(0,1,0).transformDirection(T.matrixWorld).transformDirection(e.matrixWorldInverse),C.viewToLandscape.value.copy(T.matrixWorld).invert().multiply(e.matrixWorld),C.evolutionTime.value=j,k.time=j,k.windTime=j,k.highWindSpeedScale=k.windSpeedScale,k.renewedBanks=t;for(let e=0;e<E.length;e++)O.copy(E[e].current).applyMatrix4(T.matrixWorld).toArray(k.exampleWorldPositions[e])}ie();let oe={mode:`Live procedural fBm density volumes with bounded view and light sampling`,particles:u,nearParticles:c.filter(e=>e.kind===`deck`).length,highParticles:c.filter(e=>e.high).length,beltParticles:c.filter(e=>e.belt).length,draws:1,triangles:u*2,atlas:null,densityVolumeResolution:64,densityTextureMiB:.25,nearViewSamples:10,middleViewSamples:8,farViewSamples:4,highViewSamples:8,sampleDepthBoundariesMetres:[24e3,65e3],minimumRayTransmission:.015,lightSamplesPerViewSample:2,distantLightSamplesPerViewSample:1,noiseLookupsPerDensitySample:2,morphologyCounts:Object.fromEntries([`cumulus`,`stratocumulus`,`congestus`,`fragment`,`cirrus`].map(e=>[e,c.filter(t=>t.morphology===e).length])),farParticles:c.filter(e=>e.kind===`far`).length,coverageRadiusMetres:Ge,highCloudBaseWindMetresPerSecond:We,lowCloudCeilingMetres:Ye,windTargetPixelsPerSecond:{near:215,middle:65,horizon:8,cirrus:8,minimumFraction:.65},atlasMiBWithMipmaps:0,terrainContactMiB:q**2*2/1024**2,altitudeMetres:[Math.min(...c.map(e=>e.y)),Math.max(...c.map(e=>e.y))],blendOrder:`Fixed initial local tracking axis (8, 0, 28)`,motion:`Depth-aware world-space wind maintains nose-to-tail flow through camera and lens moves; independent 2D renewal keeps the horizon populated`,nearRenewalHalfSpanMetres:Me,farRenewalHalfSpanMetres:Ne};return T.userData.cloudField=oe,{object:T,metrics:oe,generationAt(e){return c[e]?.generation??0},update(e,t,n=!1,r=null){let i=n?0:Math.max(0,r?.time??e);if(j=i,(n||M===null||i<M)&&N.reset(c),T.updateWorldMatrix(!0,!1),t){ae(e,F),F.x-=20,F.y+=42,I.copy(F).add(ue(e,L).normalize().multiplyScalar(40)),F.project(t),I.project(t);let n=(F.x-I.x)*640,r=(I.y-F.y)*360,i=Math.hypot(n,r)||1;R[0]=n/i,R[1]=r/i,ne.copy(T.matrixWorld).invert(),ue(e,L).transformDirection(ne).multiplyScalar(-650),z[0]=L.x,z[1]=L.z}N.update(M===null||n||i<M?0:i-M,t,T.matrixWorld,c,n,R,z),M=i,W(t)}}};return n?n.run(`Build spatial cloud banks`,c):c()}var et=31,tt=`
varying vec2 cloudUv;
void main(){ cloudUv=uv; gl_Position=vec4(position.xy,0.,1.); }
`,nt=`
uniform sampler2D cloudColour,sceneDepth;
uniform vec2 cloudSize;
uniform mat4 projectionMatrix;
varying vec2 cloudUv;
float viewDistance(float depth){
  return projectionMatrix[3][2]/(depth*2.-1.+projectionMatrix[2][2]);
}
void main(){
  float surfaceDistance=viewDistance(texture2D(sceneDepth,cloudUv).r);
  vec2 samplePosition=cloudUv*cloudSize-.5;
  vec2 base=floor(samplePosition)+.5,blend=fract(samplePosition);
  vec4 cloud=vec4(0.);float weightSum=0.;
  for(int y=0;y<2;y++)for(int x=0;x<2;x++){
    vec2 offset=vec2(float(x),float(y)),sampleUv=(base+offset)/cloudSize;
    vec2 bilinear=mix(1.-blend,blend,offset);
    float neighbourDistance=viewDistance(texture2D(sceneDepth,sampleUv).r);
    // A nearer-clipped neighbour is still valid at a farther surface. Reject
    // only colour that could cross a closer mountain or narrow aircraft edge.
    float difference=max(neighbourDistance-surfaceDistance,0.)/max(4.,surfaceDistance*.025);
    float weight=bilinear.x*bilinear.y*exp(-difference*difference);
    cloud+=texture2D(cloudColour,sampleUv)*weight;weightSum+=weight;
  }
  if(weightSum<.0001)discard;
  cloud/=weightSum;
  if(cloud.a<.005)discard;
  // The offscreen blend already premultiplied RGB. Apply it only once.
  gl_FragColor=cloud;
}
`;function rt({renderer:n,clouds:r}){let i=r.object,a=i.layers.mask,o=new e(1,1,{format:I,type:E,minFilter:D,magFilter:D,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1});o.texture.name=`Flight half-resolution premultiplied cloud colour`,o.texture.colorSpace=``;let u=new d(1,1,z);u.format=k,u.name=`Flight full-resolution opaque depth resolve`;let f={cloudColour:{value:o.texture},sceneDepth:{value:u},cloudSize:{value:new ee(1,1)}},p=new l({uniforms:f,vertexShader:tt,fragmentShader:nt,transparent:!0,premultipliedAlpha:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1}),m=new t(new s(2,2),p);m.name=`Depth-aware half-resolution cloud composite`,m.frustumCulled=!1,m.renderOrder=i.renderOrder,i.add(m),i.layers.set(et);let h=new F,g=i.material.clone();g.uniforms={...i.material.uniforms,sceneDepth:{value:u},sceneDepthEnabled:{value:1},cloudRenderSize:f.cloudSize},g.depthWrite=g.depthTest=!1;let _=new t(i.geometry,g);_.frustumCulled=!1,_.matrixAutoUpdate=!1,_.matrixWorldAutoUpdate=!1,h.add(_);let v=new ee,y=new R,b=n.getContext(),x=!1,S=!1,C=!1,w=!1,T=null,O=null,A={resolutionScale:.5,draws:2,additionalDraws:1,depthBlits:1,width:1,height:1,fullWidth:1,fullHeight:1,colourFormat:`RGBA8`,depthFormat:`DEPTH24_STENCIL8`,depthType:`UnsignedInt248Type`,colourBytesPerPixel:4,depthAllocatedBytesPerPixel:4,textureMiB:8/1024**2,samples:0,preservesMainCanvasMSAA:!0};i.userData.cloudRenderPass=A;function j(){if(x)return;n.getDrawingBufferSize(v);let e=Math.max(1,v.x),t=Math.max(1,v.y),r=Math.ceil(e/2),i=Math.ceil(t/2);(o.width!==r||o.height!==i||u.image.width!==e||u.image.height!==t)&&(o.setSize(r,i),f.cloudSize.value.set(r,i),u.dispose(),u.image.width=e,u.image.height=t,u.needsUpdate=!0,Object.assign(A,{width:r,height:i,fullWidth:e,fullHeight:t,textureMiB:(r*i*4+e*t*A.depthAllocatedBytesPerPixel)/1024**2}),S=!1)}function M(e){let t=n.getRenderTarget(),r=n.getActiveCubeFace(),i=n.getActiveMipmapLevel();n.getClearColor(y);let a=n.getClearAlpha(),s=n.autoClear,c=n.shadowMap.autoUpdate,l=n.shadowMap.needsUpdate;try{return n.setRenderTarget(o),n.autoClear=!1,n.shadowMap.autoUpdate=!1,n.shadowMap.needsUpdate=!1,n.setClearColor(0,0),n.clear(!0,!1,!1),e()}finally{n.setClearColor(y,a),n.autoClear=s,n.shadowMap.autoUpdate=c,n.shadowMap.needsUpdate=l,n.setRenderTarget(t,r,i)}}function N(e){let t=b.getParameter(b.READ_FRAMEBUFFER_BINDING),r=b.getParameter(b.DRAW_FRAMEBUFFER_BINDING),i=b.isEnabled(b.SCISSOR_TEST);try{return n.state.setScissorTest(!1),e(r)}finally{n.state.bindFramebuffer(b.READ_FRAMEBUFFER,t),n.state.bindFramebuffer(b.DRAW_FRAMEBUFFER,r),n.state.setScissorTest(i)}}function P(){if(j(),!(x||S)){if(C||N(()=>{n.state.bindFramebuffer(b.DRAW_FRAMEBUFFER,null);let e=b.getFramebufferAttachmentParameter(b.DRAW_FRAMEBUFFER,b.DEPTH,b.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE),t=b.getParameter(b.DEPTH_BITS),r=b.getParameter(b.STENCIL_BITS),i=e===b.FLOAT;if(!b.getContextAttributes().stencil||r!==8||t!==(i?32:24))throw Error(`Flight clouds require a packed 24/8 or 32F/8 canvas depth attachment`);u.type=i?c:z,u.needsUpdate=!0,Object.assign(A,{depthFormat:i?`DEPTH32F_STENCIL8`:`DEPTH24_STENCIL8`,depthType:i?`FloatType`:`UnsignedInt248Type`,depthAllocatedBytesPerPixel:i?8:4,sourceDepthBits:t,sourceStencilBits:r,sourceDepthComponent:i?`FLOAT`:`UNSIGNED_NORMALIZED`}),A.textureMiB=(A.width*A.height*4+A.fullWidth*A.fullHeight*A.depthAllocatedBytesPerPixel)/1024**2,C=!0}),n.initRenderTarget(o),n.initTexture(u),O||=b.createFramebuffer(),!O)throw Error(`Flight cloud depth framebuffer unavailable`);N(()=>{if(n.state.bindFramebuffer(b.DRAW_FRAMEBUFFER,O),b.framebufferTexture2D(b.DRAW_FRAMEBUFFER,b.DEPTH_STENCIL_ATTACHMENT,b.TEXTURE_2D,n.properties.get(u).__webglTexture,0),b.drawBuffers([b.NONE]),n.state.bindFramebuffer(b.READ_FRAMEBUFFER,O),b.readBuffer(b.NONE),b.checkFramebufferStatus(b.DRAW_FRAMEBUFFER)!==b.FRAMEBUFFER_COMPLETE)throw Error(`Flight cloud depth framebuffer is incomplete`)}),M(()=>{}),S=!0}}return m.onBeforeRender=(e,t,r)=>{w&&!x&&r===T&&n.getRenderTarget()===null&&(w=!1,P(),N(e=>{n.state.bindFramebuffer(b.READ_FRAMEBUFFER,e),n.state.bindFramebuffer(b.DRAW_FRAMEBUFFER,O),b.blitFramebuffer(0,0,A.fullWidth,A.fullHeight,0,0,A.fullWidth,A.fullHeight,b.DEPTH_BUFFER_BIT,b.NEAREST)}),i.updateWorldMatrix(!0,!1),_.matrix.copy(i.matrixWorld),_.matrixWorld.copy(i.matrixWorld),M(()=>n.render(h,r)))},{metrics:A,resize:j,renderBefore(e){if(x)return;let t=!0;for(let e=i;e;e=e.parent)t&&=e.visible;m.visible=w=t,T=e},async prepare(e,{signal:t}={}){W(t),P(),await re(n,t)},dispose(){x||(x=!0,w=!1,i.layers.mask=a,m.removeFromParent(),m.geometry.dispose(),p.dispose(),g.dispose(),f.cloudColour.value=f.sceneDepth.value=null,o.dispose(),u.dispose(),O&&b.deleteFramebuffer(O),h.clear())}}}var it=`
  uniform vec3 eveningSun; uniform float eveningProgress;
  vec3 flightSkyColour(vec3 ray) {
    float altitude=max(0.,ray.y);
    float angle=acos(clamp(dot(ray,eveningSun),-1.,1.));
    float broad=exp(-angle*angle*6.), inner=exp(-angle*angle*100.);
    vec3 colour=mix(vec3(.985,.785,.620),vec3(.925,.672,.661),smoothstep(.01,.34,altitude));
    float dusk=smoothstep(.18,.82,altitude)*(1.-broad*.85);
    // The high, anti-solar sky stays rose-gold through the low camera angles.
    colour=mix(colour,vec3(.86,.565,.525),dusk);
    colour=mix(vec3(.92,.74,.64),colour,smoothstep(-.14,.01,ray.y));
    colour=mix(colour,colour*vec3(1.015,.98,.95),eveningProgress*.35);
    colour=mix(colour,vec3(1.,.855,.53),broad*.83);
    colour=mix(colour,vec3(1.,.94,.68),inner*.82);
    float glare=exp(-angle*angle*850.);
    colour+=vec3(.20,.14,.045)*glare;
    float disc=1.-smoothstep(.016,.022,angle);
    return mix(colour,vec3(1.,.988,.795),disc);
  }
`;function at(e,n){let r={eveningSun:e?.sun??{value:G},eveningProgress:e?.progress??{value:0},cameraWorld:{value:new i},projectionInverse:{value:new i}},a=new l({depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1,uniforms:r,vertexShader:`varying vec2 skyUv; void main(){skyUv=uv;gl_Position=vec4(position.xy,1.,1.);}`,fragmentShader:`varying vec2 skyUv; uniform mat4 cameraWorld,projectionInverse; ${it}
      void main(){
        vec3 viewRay=(projectionInverse*vec4(skyUv*2.-1.,1.,1.)).xyz;
        vec3 ray=normalize(mat3(cameraWorld)*viewRay);
        float grain=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5;
        gl_FragColor=vec4(flightSkyColour(ray)+grain/255.,1.);
      }`}),o=new t(new s(2,2),a);o.name=`Directional peach atmosphere and golden sun`,o.frustumCulled=!1,o.renderOrder=-1e3,o.raycast=()=>{},o.onBeforeRender=(e,t,n)=>{r.cameraWorld.value.copy(n.matrixWorld),r.projectionInverse.value.copy(n.projectionMatrixInverse)};let c=st(e,n),d=new u;return d.name=`Sunset sky and camera glare`,d.add(o,c.object),d.userData.sunLens=c.metrics,{object:d,update(e){c.update(e)}}}function ot(e){let n=new F,r=new H(e),i=new O(10,32,16),a=new l({side:1,toneMapped:!1,uniforms:{eveningSun:{value:G},eveningProgress:{value:0}},vertexShader:`varying vec3 skyDirection; void main(){skyDirection=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 skyDirection; ${it}
      void main(){
        vec3 ray=normalize(skyDirection), colour=flightSkyColour(ray);
        colour=mix(vec3(.20,.14,.105),colour,smoothstep(-.35,.025,ray.y));
        vec3 linearColour=mix(colour/12.92,pow((colour+.055)/1.055,vec3(2.4)),step(vec3(.04045),colour));
        // The sun retains radiance above display white in the filtered reflection source.
        float glint=exp(-pow(acos(clamp(dot(ray,eveningSun),-1.,1.)),2.)*2200.);
        linearColour+=vec3(30.,20.,8.5)*glint;
        gl_FragColor=vec4(linearColour,1.);
      }`});n.add(new t(i,a));try{return r.fromScene(n,.025,.1,100,{size:128})}finally{r.dispose(),i.dispose(),a.dispose(),n.clear()}}function st(e,n){let r={sunScreen:{value:new ee},aspect:{value:16/9},strength:{value:0}},a=new l({uniforms:r,transparent:!0,blending:5,blendEquation:100,blendSrc:209,blendDst:201,blendEquationAlpha:100,blendSrcAlpha:200,blendDstAlpha:201,depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1,vertexShader:`varying vec2 lensUv;void main(){lensUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`varying vec2 lensUv;uniform vec2 sunScreen;uniform float aspect,strength;
      float ghost(vec2 point,float size,float ring){
        float radius=length(point*vec2(aspect,1.));
        return mix(exp(-radius*radius/(size*size)),exp(-pow((radius-size)/(size*.22),2.)),ring);
      }
      void main(){
        if(strength<.0001)discard;
        vec2 q=(lensUv-sunScreen)*vec2(aspect,1.);float radius=length(q);
        float veil=exp(-radius*radius*4.5)*.21;
        float bloom=exp(-radius*radius*30.)*.46+exp(-radius*radius*650.)*.75;
        float streak=exp(-abs(q.x)*2.1)*exp(-q.y*q.y*85000.)*1.15
          +exp(-abs(q.x)*3.8)*exp(-q.y*q.y*6500.)*.18;
        float rays=pow(abs(cos(atan(q.y,q.x)*3.)),24.)*exp(-radius*12.)*.12;
        vec2 axis=sunScreen-.5;
        vec3 ghosts=vec3(1.,.67,.34)*ghost(lensUv-(.5-axis*.65),.038,.65)*.27;
        ghosts+=vec3(1.,.86,.62)*ghost(lensUv-(.5-axis*1.7),.022,.1)*.42;
        ghosts+=vec3(1.,.48,.27)*ghost(lensUv-(.5-axis*3.1),.092,.75)*.20;
        ghosts+=vec3(1.,.78,.50)*ghost(lensUv-(.5-axis*4.6),.052,.4)*.16;
        float readingSky=1.-smoothstep(.66,.82,lensUv.y);
        vec3 light=(vec3(1.,.75,.42)*veil+vec3(1.,.77,.34)*(bloom+streak+rays)+ghosts)*strength*readingSky;
        gl_FragColor=vec4(1.-exp(-light),1.);
      }`}),o=new t(new s(2,2),a);o.name=`Warm lens glare, ghosts and anamorphic streak`,o.frustumCulled=!1,o.renderOrder=9,o.raycast=()=>{};let c=new _,u=new _,d=new _,f=new _,p=new i,m={draws:1,triangles:2,textureBytes:0,renderTargets:0,alignment:0,strength:0,terrainVisibility:1,screen:[0,0]};o.userData.sunLens=m;function h(t){if(!t)return;let i=e?.sun.value??G;t.getWorldDirection(u);let a=B.clamp(u.dot(i),-1,1);a>.001?(c.copy(i).multiplyScalar(1e5).add(t.position).project(t),r.sunScreen.value.set((c.x+1)*.5,(c.y+1)*.5)):r.sunScreen.value.set(2,2),r.aspect.value=t.aspect;let o=1;n?.heightAt&&(n.object.updateWorldMatrix(!0,!1),p.copy(n.object.matrixWorld).invert(),d.copy(t.position).applyMatrix4(p),f.copy(i).transformDirection(p),o=lt(d,f,n.heightAt)),r.strength.value=ct(a,o),m.terrainVisibility=o,m.alignment=a,m.strength=r.strength.value,r.sunScreen.value.toArray(m.screen)}return o.onBeforeRender=(e,t,n)=>h(n),{object:o,metrics:m,update:h}}function ct(e,t=1){let n=Math.acos(B.clamp(e,-1,1));return(.22+.78*Math.exp(-n*n*8))*B.smoothstep(e,.4,.8)*t}function lt(e,t,n){let r=1/0;for(let i=500;i<=6e4;i+=500){let a=n(e.x+t.x*i,-(e.z+t.z*i));Number.isFinite(a)&&(r=Math.min(r,Math.atan2(e.y+t.y*i-a,i)))}let i=B.clamp(r/.022,-1,1);return(Math.acos(-i)+i*Math.sqrt(Math.max(0,1-i*i)))/Math.PI}var J=1024;function ut(n,o,s){n.updateWorldMatrix(!0,!0);let c=n.matrixWorld.clone().invert(),l=n.getWorldQuaternion(new S).invert(),u=G.clone().applyQuaternion(l).normalize(),d=new F,f=new _(-3,1,0),p=new b(-26,26,24,-24,1,130);p.position.copy(f).addScaledVector(u,70),p.lookAt(f),p.updateMatrixWorld(),p.updateProjectionMatrix();let m=new i().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(p.projectionMatrix).multiply(p.matrixWorldInverse),h=new j({depthPacking:N,side:2});h.toneMapped=!1;let g=new Map,v=new Map;for(let e of s){let n=new i().multiplyMatrices(c,e.matrixWorld),r=new t(e.geometry,h);r.matrixAutoUpdate=!1,r.matrix.copy(n),d.add(r),g.set(e,m.clone().multiply(n));let a=new _().setFromMatrixScale(n);v.set(e,.1/Math.min(a.x,a.y,a.z))}let y=new e(J,J,{minFilter:a,magFilter:a,depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1});y.texture.name=`A320 cached aircraft-only sun depth`;let x={target:o.getRenderTarget(),face:o.getActiveCubeFace(),mip:o.getActiveMipmapLevel(),colour:o.getClearColor(new R),alpha:o.getClearAlpha(),viewport:o.getViewport(new r),scissor:o.getScissor(new r),scissorTest:o.getScissorTest(),autoClear:o.autoClear,shadows:o.shadowMap.enabled,shadowAuto:o.shadowMap.autoUpdate};try{o.shadowMap.enabled=!1,o.autoClear=!0,o.setRenderTarget(y),o.setScissorTest(!1),o.setClearColor(16777215,1),o.clear(),o.render(d,p)}finally{o.setRenderTarget(x.target,x.face,x.mip),o.setViewport(x.viewport),o.setScissor(x.scissor),o.setScissorTest(x.scissorTest),o.setClearColor(x.colour,x.alpha),o.autoClear=x.autoClear,o.shadowMap.enabled=x.shadows,o.shadowMap.autoUpdate=x.shadowAuto,d.clear(),h.dispose()}return{texture:y.texture,matrices:g,normalOffsets:v,dispose:()=>y.dispose()}}function dt(e,t,n,r){let i=e.onBeforeCompile;e.onBeforeCompile=e=>{i(e),e.uniforms.airframeDepth={value:t},e.uniforms.airframeSunMatrix={value:n},e.uniforms.airframeNormalOffset={value:r},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
      uniform mat4 airframeSunMatrix;
      uniform float airframeNormalOffset;
      varying vec3 airframeSunCoord;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        airframeSunCoord = (airframeSunMatrix * vec4(transformed + normalize(objectNormal) * airframeNormalOffset, 1.)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
      uniform sampler2D airframeDepth;
      varying vec3 airframeSunCoord;`).replace(`#include <envmap_physical_pars_fragment>`,ne.envmap_physical_pars_fragment.replace(`return PI * envMapColor.rgb * envMapIntensity;`,`return PI * envMapColor.rgb * envMapIntensity * mix(vec3(.30,.245,.205),vec3(1.),smoothstep(-.15,.2,worldNormal.y));`).replace(`return envMapColor.rgb * envMapIntensity;`,`return envMapColor.rgb * envMapIntensity * mix(vec3(.30,.245,.205),vec3(1.),smoothstep(-.15,.2,reflectVec.y));`)).replace(`#include <packing>`,`#include <packing>
      float airframeSunVisibility() {
        vec3 p = airframeSunCoord;
        if (min(p.x,p.y) < .002 || max(p.x,p.y) > .998 || p.z < 0. || p.z > 1.) return 1.;
        float visibility = 0.;
        for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
          float depth = unpackRGBAToDepth(texture2D(airframeDepth,p.xy+vec2(float(x),float(y))*1.35/${J.toFixed(1)}));
          visibility += step(p.z-.00055,depth);
        }
        return visibility / 9.;
      }`).replace(`eveningKey.visible = true;`,`eveningKey.color *= mix(.16,1.,airframeSunVisibility());
      eveningKey.visible = true;`).replace(`#include <lights_fragment_end>`,`iblIrradiance *= .16;
      #include <lights_fragment_end>`)},e.customProgramCacheKey=()=>`africa-airframe-clearcoat-cached-shadow-v5`}function ft(e){let t=new O(1,8,6),n=new m({toneMapped:!1,fog:!1}),r=[{point:[-5.03,1.39,17.1],colour:[.05,.9,.24],size:.125,kind:`steady`},{point:[-5.03,1.39,-17.18],colour:[1,.035,.012],size:.125,kind:`steady`},{point:[-21.39,1.62,-.03],colour:[1,.94,.83],size:.1,kind:`steady`},{point:[-1.3,2.25,-.03],colour:[1,.025,.008],size:.12,kind:`beacon`},{point:[-1.3,-1.89,-.03],colour:[1,.025,.008],size:.09,kind:`beacon`},{point:[-6.16,1.4,17.14],colour:[1,.98,.94],size:.1,kind:`strobe`},{point:[-6.16,1.4,-17.22],colour:[1,.98,.94],size:.1,kind:`strobe`}],a=new w(t,n,r.length);a.name=`Navigation lights, beacon and wing strobes`;let o=new i,s=new R;for(let e=0;e<r.length;e++){let t=r[e];o.makeScale(t.size,t.size,t.size).setPosition(...t.point),a.setMatrixAt(e,o),a.setColorAt(e,s.setRGB(...t.colour))}a.instanceColor.setUsage(h),a.computeBoundingSphere();function c(t,n){let i=(t%1.18+1.18)%1.18,o=i<.045||i>.12&&i<.155,c=.035+.965*Math.exp(-(((i-.54)/.075)**2));for(let t=0;t<r.length;t++){let i=r[t],l=i.kind===`steady`?1.6*(1+.25*(e?.progress.value||0)):n?.4:i.kind===`beacon`?c*2.3:o?3.8:.035;a.setColorAt(t,s.setRGB(...i.colour).multiplyScalar(l))}a.instanceColor.needsUpdate=!0}return{object:a,update:c}}function pt(){let e=new T(1.025,48);e.rotateY(Math.PI/2);let t={value:0},n=new l({uniforms:{fanTime:t},side:0,fog:!1,vertexShader:`varying vec2 fanUv;
      void main() {
        fanUv = uv * 2. - 1.;
        gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position,1.);
      }`,fragmentShader:`uniform float fanTime; varying vec2 fanUv;
      void main() {
        float radius = length(fanUv), angle = atan(fanUv.y,fanUv.x);
        float blade = .5+.5*sin(24.*(angle+fanTime*9.5+radius*.21));
        float brushed = smoothstep(.12,.21,radius) * (.055+.023*blade);
        gl_FragColor = vec4(vec3(brushed*.99,brushed*.97,brushed*.92),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),r=new w(e,n,2);r.name=`Turning engine fans behind the original inlet lips`;let a=new i;return r.setMatrixAt(0,a.makeTranslation(3.8,-1.532,4.885)),r.setMatrixAt(1,a.makeTranslation(3.8,-1.532,-5.465)),r.computeBoundingSphere(),{object:r,update:(e,n)=>{t.value=n?0:e}}}async function mt({jet:e,renderer:t,livery:n,surface:r,environment:i,evening:a}){let o=[];e.traverse(e=>{e.isMesh&&o.push(e)});let s=ut(e,t,o);for(let e of o){let t=e.material,o=t.map;e.castShadow=e.receiveShadow=!1,e.material=new f({map:n,roughnessMap:r,metalnessMap:r,roughness:1,metalness:1,clearcoat:1,clearcoatRoughness:.085,envMap:i?.texture??i,envMapIntensity:1.45,transparent:!1,depthWrite:!0,fog:!1}),e.material.name=`White enamel, reflective glazing and brushed aluminium`,Ue(e.material,.8,a),dt(e.material,s.texture,s.matrices.get(e),s.normalOffsets.get(e)),o&&o!==n&&(o.dispose(),o.image?.close?.()),t.dispose()}let c=ft(a),l=pt();return e.add(c.object,l.object),c.update(0,!1),{update(e,t=!1){c.update(e,t),l.update(e,t)},dispose(){s.dispose(),c.object.dispose(),l.object.dispose()},metrics:{shadow:[J,J],cachedShadowBytes:J*J*4,cachedShadowDepthBytes:J*J*4,addedDraws:2,addedTriangles:c.object.geometry.index.count/3*c.object.count+l.object.geometry.index.count/3*l.object.count}}}var ht=`Africa Closing Italianno`,gt=`Thank you.`,Y=2048,X=768,Z=2.55,Q={width:140,height:52.5,depth:180,referenceFov:44,scale:.92,anchor:[.5,.17],pixels:[Y,X]},_t=[{name:`T cap`,duration:.22,pause:.1,start:[166,420],curves:[[137,401,120,372,140,351,29,1.3],[178,307,276,330,397,339,26,.75],[455,343,512,353,558,338,21,.75]]},{name:`T stem`,duration:.22,pause:.1,start:[452,350],curves:[[418,353,402,378,390,406,25,1.6],[366,463,347,520,317,570,26,1.7],[275,641,241,666,199,661,25,1.4],[159,657,142,634,146,581,16,1.1]]},{name:`hank`,duration:.7,pause:.2,start:[692,321],curves:[[701,286,669,280,635,293,21,1.3],[542,312,471,468,391,642,23,1.7],[426,577,492,498,531,489,12,.55],[550,483,525,532,502,579,27,1.6],[485,615,472,640,494,642,27,1.35],[522,643,570,596,606,549,13,.6],[637,503,674,477,701,492,21,.95],[673,480,634,507,601,556,24,1.2],[577,591,563,635,578,642,26,1.5],[609,643,672,571,703,509,15,.6],[715,487,727,486,735,489,22,1.1],[709,515,684,573,668,611,28,1.7],[651,646,668,652,697,634,27,1.3],[742,607,787,539,828,488,11,.55],[838,485,849,484,855,478,20,1.1],[819,533,795,589,770,646,27,1.7],[796,586,862,506,901,492,12,.55],[927,480,915,512,899,544,26,1.4],[877,586,859,627,873,640,28,1.7],[892,654,932,612,961,565,15,.8],[1003,510,1051,353,1131,305,8,.55],[1171,281,1217,281,1215,312,13,1.2],[1220,280,1170,280,1131,305,23,1.25],[1050,352,1001,519,947,641,27,1.7],[977,586,1035,508,1083,492,12,.55],[1106,483,1110,492,1104,507,22,1.2],[1081,483,1048,510,1017,545,18,.9],[1027,574,1034,626,1052,640,25,1.7],[1076,658,1121,611,1153,566,16,.8]]},{name:`y`,duration:.28,pause:.08,start:[1248,574],curves:[[1285,525,1320,491,1345,491,14,.65],[1363,486,1331,546,1312,585,28,1.7],[1295,622,1281,645,1306,642,30,1.3],[1350,637,1404,547,1428,510,13,.6],[1441,494,1454,490,1463,491,20,1.1],[1420,499,1406,608,1364,694,27,1.7],[1323,782,1244,851,1170,849,28,1.65],[1127,850,1101,821,1109,762,19,1.3]]},{name:`ou`,duration:.32,pause:.28,start:[1561,491],curves:[[1519,482,1467,553,1454,598,25,1.1],[1431,653,1467,654,1502,628,27,1.3],[1541,598,1582,533,1582,503,27,1.6],[1582,486,1570,485,1561,491,19,1.3],[1594,491,1556,568,1519,608,12,.55],[1559,615,1590,607,1631,565,14,.65],[1662,529,1685,493,1702,491,14,.65],[1717,485,1688,539,1667,583,28,1.7],[1647,622,1634,647,1660,642,27,1.35],[1706,631,1761,545,1785,493,13,.6],[1798,495,1812,489,1821,486,20,.8],[1784,512,1765,564,1749,602,27,1.7],[1730,643,1742,651,1769,637,27,1.3],[1801,622,1830,592,1852,566,14,.65]]},{name:`full stop`,duration:.05,pause:0,start:[1874,639],curves:[[1874,639,1874,639,1874,639,30,1]]}];function vt(e,t){let n=[],r=[],i=0;for(let a of _t){let o=[],s=[...a.start],c=0;for(let n of a.curves){let[r,i,a,l,u,d,f,p]=n,m=Math.hypot(r-s[0],i-s[1])+Math.hypot(a-r,l-i)+Math.hypot(u-a,d-l),h=Math.max(2,Math.ceil(m/1.2)),g=s[0],_=s[1];for(let n=0;n<=h;n++){let m=n/h,v=1-m,y=v*v*v*s[0]+3*v*v*m*r+3*v*m*m*a+m*m*m*u,b=v*v*v*s[1]+3*v*v*m*i+3*v*m*m*l+m*m*m*d;c+=Math.hypot(y-g,b-_)*p*(o.length<12?1.25:1),o.push({x:y+e,y:b+t,radius:f,distance:c}),g=y,_=b}s[0]=u,s[1]=d}let l=a.duration*Z/2.55,u=i,d=i+l;for(let e of o)e.time=c?u+e.distance/c*l:u+l*.5,r.push(e);n.push({name:a.name,start:u,end:d,points:o}),i=d+a.pause*Z/2.55}return{strokes:n,samples:r}}function yt(e,t){let n=e.getImageData(0,0,Y,X).data,r={left:Y,top:X,right:0,bottom:0},i=new Float32Array(Y*X).fill(1/0),a=Array.from({length:512},()=>[Y,X,0,0]);for(let e of t){let t=e.radius+1,n=Math.max(0,Math.floor(e.x-t)),r=Math.min(2047,Math.ceil(e.x+t)),a=Math.max(0,Math.floor(e.y-t)),o=Math.min(767,Math.ceil(e.y+t)),s=t*t;for(let t=a;t<=o;t++)for(let a=n;a<=r;a++){if((a+.5-e.x)**2+(t+.5-e.y)**2>s)continue;let n=t*Y+a;e.time<i[n]&&(i[n]=e.time)}}let o=0;for(let e=0;e<i.length;e++){if(n[e*4+3]){let t=e%Y,n=Math.floor(e/Y);r.left=Math.min(r.left,t),r.right=Math.max(r.right,t+1),r.top=Math.min(r.top,n),r.bottom=Math.max(r.bottom,n+1)}if(n[e*4+3]&&Number.isFinite(i[e])){let t=a[Math.min(511,Math.floor(i[e]/Z*512))],n=e%Y,r=Math.floor(e/Y);t[0]=Math.min(t[0],n),t[1]=Math.min(t[1],r),t[2]=Math.max(t[2],n+1),t[3]=Math.max(t[3],r+1)}n[e*4+3]&&!Number.isFinite(i[e])&&o++;let t=Math.min(65535,Math.round(i[e]/Z*65534));n[e*4]=t>>8,n[e*4+1]=t&255,n[e*4+2]=0}for(let e=1;e<a.length;e++){let t=a[e-1],n=a[e];n[0]=Math.min(n[0],t[0]),n[1]=Math.min(n[1],t[1]),n[2]=Math.max(n[2],t[2]),n[3]=Math.max(n[3],t[3])}let s=new p(n,Y,X);return s.flipY=!0,s.magFilter=D,s.minFilter=D,s.generateMipmaps=!1,s.needsUpdate=!0,{map:s,untraced:o,inkBounds:r,revealBounds:a}}async function bt(){let e=he(`world/plane-africa/fonts/Italianno-Regular.ttf`),n=new FontFace(ht,`url(${e})`,{weight:`400`,style:`normal`});await n.load(),document.fonts.add(n);let r=document.createElement(`canvas`);r.width=Y,r.height=X;let i=r.getContext(`2d`,{willReadFrequently:!0});i.font=`400 600px "${ht}"`,i.textAlign=`left`,i.textBaseline=`alphabetic`;let a=i.measureText(gt),o=(Y-a.actualBoundingBoxLeft-a.actualBoundingBoxRight)/2+a.actualBoundingBoxLeft,c=(X+a.actualBoundingBoxAscent-a.actualBoundingBoxDescent)/2;i.fillStyle=`#000000`,i.fillText(gt,o,c);let u=vt(o-120,c-650),{map:d,untraced:f,inkBounds:p,revealBounds:m}=yt(i,u.samples),h={inkMap:{value:d},writingProgress:{value:0},inkColor:{value:new R(`#151216`)}},g=new l({uniforms:h,transparent:!0,depthTest:!0,depthWrite:!1,toneMapped:!1,vertexShader:`varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`uniform sampler2D inkMap; uniform float writingProgress; uniform vec3 inkColor; varying vec2 vUv;
      void main(){
        vec4 ink=texture2D(inkMap,vUv);
        float arrival=(ink.r*65280.+ink.g*255.)/65534.;
        float alpha=ink.a*step(arrival,writingProgress);
        if(alpha<.001) discard;
        gl_FragColor=vec4(inkColor,alpha);
        #include <colorspace_fragment>
      }`}),_=new t(new s(Q.width,Q.height),g);_.name=gt,_.renderOrder=10,Object.assign(_.userData,{writingDuration:Z,writingProgress:0,writingTime:0,activeStroke:``,penDown:!1,penTip:{x:0,y:0},untracedInkPixels:f,inkBounds:p,inkRevealBounds:m,inkPixels:[Y,X],screenAnchor:Q.anchor,writingStrokes:u.strokes.map(({name:e,start:t,end:n})=>({name:e,start:t,end:n}))});let v=-1;return _.userData.setWritingTime=e=>{let t=B.clamp(e,0,Z);if(t===v)return;v=t,_.visible=t>0,g.opacity=+(t>0),h.writingProgress.value=t/Z,_.userData.writingTime=t,_.userData.writingProgress=t/Z,_.userData.revealedInkBounds=t>0?m[Math.min(511,Math.floor(t/Z*512))]:null;let n=null;for(let e of u.strokes)if(t>=e.start&&t<=e.end){n=e;break}if(_.userData.penDown=!!n&&t>0,_.userData.activeStroke=n?.name||``,n){let e=n.points[n.points.length-1];for(let r of n.points)if(r.time>=t){e=r;break}_.userData.penTip.x=e.x/Y,_.userData.penTip.y=e.y/X}},_.userData.setWritingTime(0),{object:_,disposeFont(){document.fonts.delete(n)}}}var xt=1.25;function St(e,t,n,r,{entranceRequired:i=!1}={}){let a=new _,o=new _,s=new _,c={travelTime:0,cloudTime:0},l=!1,u=!i,d=!1,f=null,p=0,m=0,h=null,g=null,v=null,y=.1,b=700,x={step:0,farewellTime:0,aircraftPathTime:0,aircraftHidden:!1,departureTime:0,departureFinished:!1,exitTime:null,textOpacity:0,writingTime:0,writingProgress:0,cameraStopped:!1,subjectOrbitTime:0,subjectOrbitRate:1,subjectOrbitStopped:!1,awaitingEntrance:!1,penDelay:xt};function S(){v&&=(v.near=y,v.far=b,v.updateProjectionMatrix(),null)}function C(e=m,t=!1){if(!d)return;let n=g===null?0:t?1:Math.max(0,e-g);Object.assign(U,{active:!0,step:x.step,departed:!1,written:x.writingProgress,writingStartedAt:h,writtenAt:g,sinceWritten:n,acknowledgementsReady:x.writingProgress===1&&n>=1})}function w(e){let n=t.userData.writingDuration||2.55;x.writingTime=B.clamp(e,0,n),x.writingProgress=x.writingTime/n,x.textOpacity=+(x.writingTime>0),t.userData.setWritingTime?t.userData.setWritingTime(x.writingTime):(t.visible=x.textOpacity>0,t.material.opacity=x.textOpacity)}function T(){f=h=g=null,x.farewellTime=0,w(0)}function E(e){e.getWorldDirection(a),t.position.copy(e.position).addScaledVector(a,Q.depth),t.quaternion.copy(e.quaternion),t.scale.setScalar(Q.scale*Math.tan(B.degToRad(e.fov/2))/Math.tan(B.degToRad(Q.referenceFov/2))),o.set(1,0,0).applyQuaternion(e.quaternion),s.set(0,1,0).applyQuaternion(e.quaternion);let n=Q.anchor,r=Q.depth*Math.tan(B.degToRad(e.fov/2))/e.zoom;t.position.addScaledVector(o,(n[0]*2-1)*r*e.aspect).addScaledVector(s,(1-n[1]*2)*r),t.userData.screenAnchor=n,t.userData.screenScale=Q.scale}return{state:x,releaseCamera:S,setActive(e){d!==!!e&&(d=!!e,d?C():Object.assign(U,{active:!1,step:0,departed:!1,written:0,writingStartedAt:null,writtenAt:null,sinceWritten:0,acknowledgementsReady:!1}))},reset(){S(),l=!1,u=!i,x.step=0,x.awaitingEntrance=!1,p=m=0,T(),r?.reset(),C(),e.visible=!0,n.object=e},setStep(e,t=p){let n=e>=1;n!==l&&(l=n,x.step=Number(n),T(),l&&u&&(f=t),x.awaitingEntrance=l&&!u,C())},setEntranceReady(e,t=p){u=!!e,l&&u&&f===null&&(f=t),x.awaitingEntrance=l&&!u},update(i,a,o,s,d=a){p=a,m=d;let _=o?.camera;if(_&&[`planeAfrica`,`planeAfricaConclusions`].includes(o.shot)?(v!==_&&(S(),v=_,y=_.userData.worldNear??_.near,b=_.userData.worldFar??_.far),(_.near!==20||_.far!==5e5)&&(_.near=20,_.far=pe,_.updateProjectionMatrix())):_&&S(),c.travelTime=c.cloudTime=a,x.aircraftPathTime=o?.shotTime??a,x.subjectOrbitTime=o?.motionTiming?.subjectOrbitTime??r?.orbitTime??a,x.subjectOrbitRate=o?.motionTiming?.subjectOrbitRate??1,e.visible=!0,n.object=e,_&&E(_),!l||!u)return w(0),C(d),c;f===null&&(f=a);let T=Math.max(0,a-f),D=t.userData.writingDuration||2.55;return x.farewellTime=T,h===null&&(h=s?d:d-T+xt),w(s?D:T-xt),x.writingProgress===1&&g===null&&(g=s?d:h+D),C(d,s),c}}}var Ct=80,$=12,wt=330,Tt=4.5,Et=Math.hypot(-20-le.x,-le.z)*de,Dt=wt/Et;function Ot(e){let n=new L,r=2106,a=new Float32Array(r*3),o=new Float32Array(r*3),s=new Float32Array(r*2),c=new Float32Array(r),u=[];for(let e=0;e<2;e++)for(let t=0;t<=Ct;t++)for(let n=0;n<=$;n++){let r=(e*81+t)*13+n;if(s.set([t/Ct,n/$],r*2),c[r]=e,t<Ct&&n<$){let e=r+$+1;u.push(r,r+1,e,r+1,e+1,e)}}n.setAttribute(`position`,new M(a,3).setUsage(h)),n.setAttribute(`normal`,new M(o,3).setUsage(h)),n.setAttribute(`wakeUv`,new M(s,2)),n.setAttribute(`wakeSeed`,new M(c,1)),n.setIndex(u);let d={wakeTime:{value:0},wakeStrength:{value:1},wakeLifetime:{value:Dt},wakeEye:{value:new _},wakeSun:{value:G}},f=new l({uniforms:d,transparent:!0,depthWrite:!1,depthTest:!0,toneMapped:!1,vertexShader:`attribute vec2 wakeUv; attribute float wakeSeed;
      varying vec2 wake; varying vec3 wakePosition,wakeNormal; varying float trailSeed;
      void main(){wake=wakeUv;trailSeed=wakeSeed;wakePosition=position;wakeNormal=normal;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform float wakeTime,wakeStrength,wakeLifetime; uniform vec3 wakeEye,wakeSun;
      varying vec2 wake; varying vec3 wakePosition,wakeNormal; varying float trailSeed;
      float hash(vec3 p){p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
      float noise(vec3 p){
        vec3 cell=floor(p),f=fract(p);f=f*f*(3.-2.*f);
        return mix(mix(mix(hash(cell),hash(cell+vec3(1,0,0)),f.x),
                       mix(hash(cell+vec3(0,1,0)),hash(cell+vec3(1,1,0)),f.x),f.y),
                   mix(mix(hash(cell+vec3(0,0,1)),hash(cell+vec3(1,0,1)),f.x),
                       mix(hash(cell+vec3(0,1,1)),hash(cell+vec3(1,1,1)),f.x),f.y),f.z);
      }
      void main(){
        vec3 n=normalize(wakeNormal), view=normalize(wakeEye-wakePosition);
        // Front-facing density integrates through the tube, fading before its polygonal rim.
        float facing=max(0.,dot(n,view));
        float fresh=1.-smoothstep(.025,.18,wake.x);
        float silhouette=pow(facing,mix(1.8,1.2,fresh));
        vec2 around=vec2(cos(wake.y*6.2831853),sin(wake.y*6.2831853));
        // Noise follows emission time, not the moving airframe. Separate seeds stop paired stamps.
        float born=wakeTime-wake.x*wakeLifetime;
        vec3 p=vec3(born*2.8+trailSeed*47.3,around*1.85+trailSeed*11.7);
        float mature=smoothstep(.015,.22,wake.x);
        p.yz+=mature*vec2(sin(born*1.7+wakeTime*.53),cos(born*.93-wakeTime*.41))*1.35;
        p.x+=mature*.28*sin(around.x*3.1+around.y*2.7+wakeTime*.38+trailSeed*2.);
        float coarse=noise(p);
        float detail=noise(p*2.4+vec3(13.1,-5.7,9.2));
        float fine=noise(p*5.6+vec3(-7.3,19.2,4.8));
        float billows=coarse*.72+detail*.22+fine*.06;
        // Eroded lobes form gaps in old ice; the fresh dense core never becomes dashed.
        float erosion=mix(.34,.49,smoothstep(.06,.60,wake.x));
        float fragments=smoothstep(erosion,erosion+.18,billows+facing*.025);
        float coherentIce=(1.-smoothstep(.14,.58,wake.x))*(.28+.18*detail);
        fragments=max(fragments,coherentIce);
        fragments=mix(fragments,.88+.12*detail,fresh);
        float density=smoothstep(0.,.012,wake.x)*(1.-smoothstep(.52,1.,wake.x));
        float fringe=smoothstep(.04,.48,facing+(.5-billows)*mature*.42);
        float sun=smoothstep(-.6,.8,dot(n,wakeSun));
        float skylight=smoothstep(-.7,.6,n.y);
        float transmitted=pow(max(0.,-dot(view,wakeSun)),3.);
        float illumination=min(1.,.28+.40*sun+.19*skylight+.32*transmitted);
        vec3 colour=mix(vec3(.83,.49,.42),vec3(1.,.86,.69),illumination);
        // Thin fringes catch warm forward scattering while the recesses stay rose.
        float silverGold=pow(1.-facing,2.)*sun*(.25+.75*transmitted);
        colour=mix(colour,vec3(1.,.91,.73),silverGold*.55);
        colour=mix(colour,vec3(1.,.83,.66),fresh*(.64+.15*transmitted));
        colour*=.95+.05*detail;
        gl_FragColor=vec4(colour,silhouette*fringe*density*fragments*mix(.9,1.,fresh)*wakeStrength);
      }`}),p=new t(n,f);p.name=`Sunlit engine condensation wakes`,p.frustumCulled=!1,p.renderOrder=6;let m=new V,g=new V,v=new i,y=new i,b=new _(0,1,0),x=new _(We.east,0,We.south).applyQuaternion(ce),S=new _,C=new _,w=new _,T=new _,E=new _,D=new _,O=new Float32Array(13),k=new Float32Array(13);for(let e=0;e<=$;e++)O[e]=Math.cos(e/$*Math.PI*2),k[e]=Math.sin(e/$*Math.PI*2);let A={draws:1,triangles:3840,textureBytes:0,maximumLengthMetres:wt,formationGapMetres:Tt,lifetimeSeconds:Dt,nozzleWidthMetres:2.1,nozzleHeightMetres:.945,maximumWidthMetres:22.93212,maximumHeightMetres:18.345696,independentEngineSeeds:!0,proceduralDensityOctaves:3,worldWindMetresPerSecond:x.toArray(),historicalEmission:!0,dissipateAfterClearanceSeconds:.9};return p.userData.contrails=A,{object:p,metrics:A,update(t,r,i=!1,s){let c=s?.exitTime==null?0:Math.max(0,s.departureTime-s.exitTime);if(d.wakeStrength.value=1-B.smoothstep(c,0,.9),p.visible=d.wakeStrength.value>0&&(e.visible||s?.exitTime!=null),!r||!p.visible)return;e.updateWorldMatrix(!0,!1);let l=i?0:s?.aircraftPathTime??t;oe(l,m),m.updateMatrix(),v.copy(m.matrix).invert().premultiply(e.matrixWorld),d.wakeEye.value.copy(r.position);let u=i?0:t;d.wakeTime.value=u;for(let e=0;e<=Ct;e++){let t=e/Ct,n=t*Dt,r=n+Tt/Et,i=u-n;g.position.copy(m.position).sub(le).applyAxisAngle(b,-r*de).add(le),g.rotation.set(-.032+Math.sin((l-r)/29)*.004,m.rotation.y-r*de,.016,`YXZ`),g.scale.copy(m.scale),g.updateMatrix(),y.multiplyMatrices(v,g.matrix),S.set(1,0,0).transformDirection(y),C.set(0,0,1).transformDirection(y),w.crossVectors(C,S).normalize();for(let r=0;r<2;r++){let s=1.05+4.85*t**.6,c=.45+.35*B.smoothstep(t,.08,.42),l=B.smoothstep(t,.005,.1),u=1+l*(Math.sin(i*2.7+n*.95+r*2.3)*.42+Math.sin(i*6.3-n*.63+r*3.7)*.16);T.set(.9,-1.53,r?-5.465:4.885).applyMatrix4(y).addScaledVector(x,n),T.addScaledVector(C,(Math.sin(i*1.6+n*1.4+r*2.2)*5.2+Math.sin(i*3.9-n*.8+r*4.1)*1.4)*l),T.y+=(Math.cos(i*1.25-n*1.05+r*1.8)*2.8+Math.sin(i*2.8+n*.7+r*3.1)*.9)*l-t*t*1.8;for(let t=0;t<=$;t++){let d=O[t],f=k[t],p=t/$*Math.PI*2,m=1+l*(Math.sin(p*2+i*2.1+n*.9+r*2.7)*.14+Math.cos(p*3-i*1.3+n*.7+r*1.9)*.09);E.copy(C).multiplyScalar(d).addScaledVector(w,f/c).normalize(),D.copy(T).addScaledVector(C,d*s*u*m).addScaledVector(w,f*s*u*m*c);let h=((r*81+e)*13+t)*3;D.toArray(a,h),E.toArray(o,h)}}}n.attributes.position.needsUpdate=!0,n.attributes.normal.needsUpdate=!0}}}function kt(){let e=0,t=0;return{get rate(){return 1},get time(){return e},get orbitTime(){return t},get orbitRate(){return 1},snapshot(){return{time:e,orbitTime:t,rate:1,orbitRate:1}},projectedAdvance(e){return Math.max(0,e)},motionTiming(e={},n=0,r){return e.timeRate=e.subjectOrbitRate=1,e.subjectOrbitTime=(r?.orbitTime??t)+Math.max(0,n),e},advance(n){if(!Number.isFinite(n)||n<0)throw RangeError(`Flight pace delta must be finite and nonnegative`);return e+=n,t+=n,n},syncOrbit(e){t=e},reset(){e=t=0}}}function At(){let e=new L,n=[],r=[],i=[],a=[[-6100,3100,-10100,480],[-8500,2700,-14800,670],[3300,2800,-17300,410]],o=new _(-.6973,-.0606,-.7142).normalize(),s=new _(.715,0,-.699),c=new _,u=new _;for(let[e,t,l,d]of a){let a=n.length/3;c.set(e,t,l);for(let e of[0,1])for(let t of[-1,1])u.copy(c).addScaledVector(o,e*12e3).addScaledVector(s,d*t*(1+e*1.1)),n.push(...u),r.push(e,t);i.push(a,a+2,a+1,a+1,a+2,a+3)}e.setAttribute(`position`,new v(n,3)),e.setAttribute(`uv`,new v(r,2)),e.setIndex(i);let d={value:0},f=new l({uniforms:{shaftTime:d},transparent:!0,depthTest:!0,depthWrite:!1,side:2,toneMapped:!1,blending:2,vertexShader:`varying vec2 beam;void main(){beam=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 beam;uniform float shaftTime;
      void main(){
        float edge=pow(max(0.,1.-beam.y*beam.y),3.);
        float lengthFade=smoothstep(0.,.15,beam.x)*(1.-smoothstep(.4,1.,beam.x));
        float breath=.85+.15*sin(shaftTime/31.+beam.x*4.);
        gl_FragColor=vec4(1.,.72,.43,edge*lengthFade*breath*.065);
      }`}),p=new t(e,f);return p.name=`Warm shafts through mountain cloud gaps`,p.renderOrder=4,p.userData.shafts={draws:1,triangles:6,textureBytes:0},{object:p,update(e){d.value=e}}}var jt=e=>he(`world/plane-africa/${e}`);async function Mt({renderer:e,scheduler:t,signal:n,onProgress:r}){let i=new u,a=[],s=new Set;i.name=`Passenger flight over East Africa`;let c={object:null},l=!1,d=!1,f=null,p=!1,m,h,g,_,v,y,b,x,S=kt({subjectOrbit:se.motion.subjectOrbit,framing:se}),w=S.motionTiming();i.userData.cameraMotion=w;let T=He(),E={progress:0,sunDirection:[0,0,0]};i.userData.evening=E;let D,O,k;async function A(e){let t=await fetch(e,{signal:n});if(!t.ok)throw Error(`Flight asset ${e}: ${t.status}`);return t.arrayBuffer()}async function j(r,i=!0,c=!1){let l=await A(c?he(`models/plane-africa/${r}`):jt(r));W(n);let u=await createImageBitmap(new Blob([l]),{imageOrientation:c?`none`:`flipY`,premultiplyAlpha:`none`,colorSpaceConversion:`none`});s.add(u),W(n);let d=e.capabilities.maxTextureSize,f=Math.min(1,d/u.width,d/u.height);if(f<1){let e=await createImageBitmap(u,{resizeWidth:Math.max(1,Math.floor(u.width*f)),resizeHeight:Math.max(1,Math.floor(u.height*f)),resizeQuality:`high`,imageOrientation:`none`,premultiplyAlpha:`none`,colorSpaceConversion:`none`});s.add(e),s.delete(u),u.close(),u=e,W(n)}return t.run(`Decode ${r}`,()=>{let t=new C(u);return t.flipY=!1,t.colorSpace=i?o:``,t.anisotropy=e.capabilities.getMaxAnisotropy(),t.needsUpdate=!0,a.push(t),t})}function M(){if(l)return;l=!0;let e=new Set;i.traverse(t=>{for(let n of t.material?[].concat(t.material):[]){v&&n.envMap===v.texture&&(n.envMap=null);for(let t of Object.values(n))t?.isTexture&&e.add(t);for(let t of Object.values(n.uniforms||{}))t.value?.isTexture&&e.add(t.value)}});for(let t of e)t.image?.close&&s.add(t.image);x?.releaseCamera(),x?.setActive(!1),b?.disposeFont(),y?.dispose(),k?.dispose(),h?.dispose?.(),v?.dispose(),ie(i),a.forEach(t=>{e.has(t)||t.dispose()}),s.forEach(e=>e.close()),i.clear()}try{let a=await A(he(`models/plane-africa/a320.glb`)),o=await new me().parseAsync(a,``);_=new u,_.name=`Airbus A320 by amvlab`,_.add(o.scene),i.add(_),W(n),oe(0,_);let s=await j(`a320-dswb-livery.webp`,!0,!0);r(.15,`Passenger jet ready`),m=await Oe({texture:j,scheduler:t,signal:n}),fe(m.object),i.add(m.object),i.userData.landscape=m.object.userData.landscape,h=await $e({texture:j,scheduler:t,heightAt:m.heightAt,sunDirection:T.sun.value}),fe(h.object),i.add(h.object),k=rt({renderer:e,clouds:h}),i.userData.cloudRenderPass=k.metrics,O=At(),fe(O.object),i.add(O.object),g=at(T,m),i.add(g.object),r(.75,`Measured mountain and cloud volumes ready`),v=await t.run(`Filter warm sky reflections`,()=>ot(e));let l=await j(`a320-surface.webp`,!1,!0);y=await t.run(`Bake aircraft self-shadow`,()=>mt({jet:_,renderer:e,livery:s,surface:l,environment:v,evening:T})),i.userData.aircraftFinish=y.metrics,D=Ot(_),i.add(D.object),i.userData.contrails=D.metrics,b=await bt(),i.add(b.object),x=St(_,b.object,c,S,{entranceRequired:!0}),i.userData.closing=x.state,r(1,`Africa closing ready`);function C(e,t,n){!d&&f===null&&(f=t-e);let r=d?0:Math.max(0,t-f),a=d?0:n?.shotTime??r;T.update(a),E.progress=T.progress.value,T.sun.value.toArray(E.sunDirection),x.setActive(p&&n?.shot===`planeAfrica`),oe(a,_),x.setEntranceReady(d||!n?.moving,r),x.update(e,r,n,d,t),y.update(r,d),D.update(r,n?.camera,d,x.state),m.update(a,n?.camera),h.update(a,n?.camera,d,{time:r,departureSeconds:0,departing:!1}),O.update(a),g.update(n?.camera,a),i.userData.flightTime=r,i.userData.flightPathTime=a,i.userData.worldMotionRate=S.rate}return{id:`planeAfrica`,object:i,atmosphericSky:!0,depthCues:!1,anchors:{},subjects:{africaClosing:c},cameraClipping:{near:20,far:pe},warmup:[{shot:`planeAfrica`,step:0},{shot:`planeAfrica`,step:1}],setStep(e){let t=e.shot??e.station,n=t===`planeAfrica`||t===`planeAfricaConclusions`;n&&!p&&(f=null,x.reset()),p=n,d=!!e.reduced,n||x.releaseCamera(),x.setActive(t===`planeAfrica`&&!e.preparing),x.setStep(t===`planeAfrica`?Math.min(1,e.step||0):0)},cameraAdvance(e,t){if(!t.moving){let t=S.advance(e);return S.motionTiming(w),t}return S.advance(e),S.syncOrbit(t.shotTime+e),S.motionTiming(w),w.timeRate=w.subjectOrbitRate=1,w.subjectOrbitTime=t.shotTime+e,e},cameraMotionTiming:w,get cameraRate(){return S.rate},prepare:k.prepare,resize:k.resize,renderBefore(e,t){k.renderBefore(t)},update:C,dispose:M}}catch(e){throw M(),e}}export{Mt as default};