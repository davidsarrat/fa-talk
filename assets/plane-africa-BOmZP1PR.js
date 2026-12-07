import{At as e,Dr as t,Dt as n,F as r,Ft as i,G as a,Hn as o,Ht as s,Jn as c,Jt as l,L as u,M as d,Mt as f,Nr as p,Or as m,P as h,Rt as g,W as _,Wn as v,Wt as y,X as b,Xn as x,Y as S,Zn as C,an as w,dr as T,en as E,et as D,f as O,j as k,jt as A,k as j,kr as M,kt as N,on as P,p as F,rt as I,sr as L,tt as ee,vt as R,x as z,xr as B,y as V,yr as H}from"./talk40-pace-C84E1diZ.js";import{n as te,t as U}from"./three.module-DvpZSasv.js";import{t as W}from"./plane-africa-state-DLv8TrHS.js";import{i as ne,r as re,t as ie}from"./resources-B69f_-rq.js";import{a as ae,c as oe,d as se,i as ce,n as le,o as ue,r as de,s as fe,t as pe}from"./renderer-DiJw4VHm.js";import{n as me,r as he,t as ge}from"./meshopt_decoder.module-BwYRi483.js";async function _e(e){let t=new DataView(e);if(t.getUint32(0,!0)!==842028102)return e;let n=t.getUint32(4,!0),r=t.getUint32(8,!0),i=t.getUint32(12,!0),a=t.getUint32(16,!0);if(e.byteLength!==20+i+a)throw Error(`Truncated compressed terrain`);await ge.ready;let o=new Uint8Array(n*20),s=new ArrayBuffer(16+n*20+r*4),c=new Uint8Array(s),l=new DataView(s);l.setUint32(0,825250886,!0),l.setUint32(4,n,!0),l.setUint32(8,r,!0),ge.decodeVertexBuffer(o,n,20,new Uint8Array(e,20,i)),ge.decodeIndexSequence(new Uint8Array(s,16+n*20),r,4,new Uint8Array(e,20+i,a));for(let e=0;e<n;e++)c.set(o.subarray(e*20,e*20+12),16+e*12),c.set(o.subarray(e*20+12,(e+1)*20),16+n*12+e*8);return s}var ve=6371e3,ye=1800,be=1.8;function xe(e){return e+Math.max(0,e-ye)*.8}function Se(e,t){return ve-Math.sqrt(Math.max(0,ve**2-e**2-t**2))}function Ce(e){let t=Se(e.x,e.z);return e.y=xe(e.y+t)-t,e}var we=e=>he(`world/plane-africa/terrain/${e}`);async function Te(e,t){let n=await fetch(e,{signal:t});if(!n.ok)throw Error(`Flight landscape ${e}: ${n.status}`);let r=await n.arrayBuffer(),i=new Uint8Array(r,0,Math.min(2,r.byteLength));if(i[0]!==31||i[1]!==139)return r;let a=new Blob([r]).stream().pipeThrough(new DecompressionStream(`gzip`));return new Response(a).arrayBuffer()}function Ee(e){let t=new DataView(e);if(t.getUint32(0,!0)!==825250886)throw Error(`Unsupported flight terrain geometry`);let n=t.getUint32(4,!0),r=t.getUint32(8,!0),i=16+n*12,a=i+n*8;if(e.byteLength!==a+r*4)throw Error(`Truncated flight terrain geometry`);let o=new F;o.setAttribute(`position`,new O(new Float32Array(e,16,n*3),3)),o.setAttribute(`uv`,new O(new Float32Array(e,i,n*2),2)),o.setIndex(new O(new Uint32Array(e,a,r),1));let s=new m,c=o.attributes.position;for(let e=0;e<c.count;e++)Ce(s.fromBufferAttribute(c,e)),c.setY(e,s.y);return o.computeBoundingBox(),o.computeBoundingSphere(),o}function De(e,t,n){return new C({defines:n?{CORRIDOR_MAP:1}:{},uniforms:{surfaceMap:{value:e},landscapeTime:t,cloudShadowStrength:{value:.13},...n?{corridorMap:{value:n.map},corridorBounds:{value:new M(...n.boundsEastNorthMetres)},corridorBlendMetres:{value:n.edgeBlendMetres}}:{}},toneMapped:!1,fog:!1,vertexShader:`varying vec2 surfaceUv;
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
      }`})}async function Oe({texture:t,scheduler:r,signal:i}){let a=new S;a.name=`Measured Kilimanjaro terrain`;let o={value:0},s=await fetch(we(`metadata.json`),{signal:i});if(!s.ok)throw Error(`Flight landscape metadata: ${s.status}`);let c=await s.json(),l=new Float32Array(await Te(we(c.heightQuery.file),i)),u=[];try{let s=c.foregroundDetail,d=s?{...s,map:await t(`terrain/${s.texture}`,!1)}:null;for(let[n,s]of Object.entries(c.meshes)){let c=await _e(await Te(we(s.geometry),i)),l=await t(`terrain/${s.texture}`,!1),f=()=>{if(i?.aborted)throw new DOMException(`Flight landscape cancelled`,`AbortError`);let t=Ee(c),r=De(l,o,d?.meshes.includes(n)?d:null);u.push(r);let s=new e(t,r);s.name=`Measured ${n} terrain`,a.add(s)};r?await r.run(`Build ${n} flight terrain`,f):f()}let f=Object.fromEntries(Object.entries(c.anchors).map(([e,t])=>[e,Ce(new m(...t))]));function p(e,t){let r=c.heightQuery,[i,a,o,s]=r.boundsEastNorthMetres,u=n.clamp((e-i)/(o-i)*(r.width-1),0,r.width-1),d=n.clamp((s-t)/(s-a)*(r.height-1),0,r.height-1),f=Math.min(Math.floor(u),r.width-2),p=Math.min(Math.floor(d),r.height-2),m=u-f,h=d-p,g=p*r.width+f;return xe(n.lerp(n.lerp(l[g],l[g+1],m),n.lerp(l[g+r.width],l[g+r.width+1],m),h))-Se(e,-t)}return a.userData.landscape={triangles:c.totalTriangles,textureBytes:c.estimatedTextureRgbaMipmappedBytes,prototype:c.prototype,displayReliefScale:be,displayReliefBaseMetres:1800},{object:a,metadata:c,anchors:f,heightAt:p,update(e){o.value=e},setCloudShadowStrength(e){u.forEach(t=>{t.uniforms.cloudShadowStrength.value=e})}}}catch(e){throw a.traverse(e=>e.geometry?.dispose()),u.forEach(e=>e.dispose()),a.clear(),e}}function ke(){let e=new Uint8Array(64**3),t=[],n=4988721,r=()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296);for(let e of[8,16,32,64])t.push({knots:e,values:Float32Array.from({length:e**3},r)});let i=[.52,.27,.14,.07],a=e=>e*e*(3-2*e);for(let n=0;n<64;n++)for(let r=0;r<64;r++)for(let o=0;o<64;o++){let s=0;for(let e=0;e<t.length;e++){let{knots:c,values:l}=t[e],u=o/64*c,d=r/64*c,f=n/64*c,p=Math.floor(u),m=Math.floor(d),h=Math.floor(f),g=a(u-p),_=a(d-m),v=a(f-h),y=0;for(let e=0;e<2;e++)for(let t=0;t<2;t++)for(let n=0;n<2;n++)y+=l[((h+e)%c*c+(m+t)%c)*c+(p+n)%c]*(n?g:1-g)*(t?_:1-_)*(e?v:1-v);s+=y*i[e]}e[(n*64+r)*64+o]=Math.round(s*255)}let s=new j(e,64,64,64);return s.format=o,s.type=H,s.minFilter=s.magFilter=R,s.wrapS=s.wrapT=s.wrapR=v,s.unpackAlignment=1,s.generateMipmaps=!1,s.needsUpdate=!0,s.name=`Seeded four-octave scalar cloud density noise`,s}var Ae=`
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
}`,Me=38e3,Ne=23e4,Pe=[26e3,35e3],Fe=[205e3,225e3],Ie=[22e3,36e3],Le=(e,t,n)=>{let r=Math.max(0,Math.min(1,(e-t)/(n-t)));return r*r*(3-2*r)},Re=e=>{let t=Math.imul(e^e>>>16,2246822507);return t=Math.imul(t^t>>>13,3266489909),((t^t>>>16)>>>0)/4294967296};function ze(e,t,n){let r=e.filter(e=>e.kind===t),i=Math.ceil(Math.sqrt(r.length)),a=Math.ceil(r.length/i),o=2*n/i,s=2*n/a;for(let e=0;e<r.length;e++){let t=r[e],a=e%i,c=Math.floor(e/i);t.x=-n+(a+.5+(Re(t.clusterId*13+81)-.5)*.78)*o,t.z=-n+(c+.5+(Re(t.clusterId*23+191)-.5)*.78)*s;let l=t.x*t.x+t.z*t.z,u=6371e3-Math.sqrt(Math.max(0,6371e3**2-l));t.y=t.nominalAltitude-u,t.current.set(t.x,t.y,t.z),t.blendDepth=-(t.x*8+t.z*28)}}function Be(e,t,n,r,i,a={}){let o=e.high||e.kind===`far`,s=o?Ne:Me,c=s*2,l=e.x+t,u=e.z+n,d=Math.floor((l-r+s)/c),f=Math.floor((u-i+s)/c);a.x=l-d*c,a.z=u-f*c,a.distance=Math.hypot(a.x-r,a.z-i);let p=o?Fe:Pe;return a.visibility=1-Le(a.distance,p[0],p[1]),e.kind===`far`&&(a.visibility*=Le(a.distance,Ie[0],Ie[1])),a.cellEast=d,a.cellSouth=f,a.generation=d===0&&f===0?0:Math.imul(d,73856093)^Math.imul(f,19349663)|0,a}function Ve({responseSeconds:e=.22}={}){let t=new N,r=new N,i=new N,a={east:0,south:0,velocityEast:-5,velocitySouth:-3,sampleCount:0,meanScreenX:0,meanScreenY:0,minimumNoseToTail:0,desiredEast:-5,desiredSouth:-3,axis:[-1,0]},o=!1,s=0,c=0;function l(e=[]){o=!1,a.east=a.south=a.sampleCount=a.meanScreenX=a.meanScreenY=0,a.velocityEast=a.desiredEast=-5,a.velocitySouth=a.desiredSouth=-3;for(let t of e)t.flowEast=t.flowSouth=0,t.velocityEast=-5,t.velocitySouth=-3;return a}function u(l,u,d,f,p=!1,m=[-1,0],h=[500,0]){if(!u||!d||!Number.isFinite(l)||l<0)return a;t.multiplyMatrices(u.matrixWorldInverse,d);let g=u.projectionMatrix.elements[0]*640,_=u.projectionMatrix.elements[5]*360;o||=(r.copy(u.matrixWorldInverse),s=g,c=_,!0),i.multiplyMatrices(r,d);let v=t.elements,y=i.elements,b=Math.hypot(...m)||1,x=m[0]/b,S=m[1]/b;a.axis[0]=x,a.axis[1]=S;let C=0,w=0,T=0,E=1/0,D=0,O=0,k=0,A=Math.exp(-l/e);for(let e of f){e.flowEast??=0,e.flowSouth??=0;let t=e.high?.2:e.kind===`far`?3:1,r=h[0]*t,i=h[1]*t,a=Math.exp(-l/1.5),o=r+((e.velocityEast??r)-r)*a,u=i+((e.velocitySouth??i)-i)*a,{x:d,y:f,z:m}=e.current,b=v[0]*d+v[4]*f+v[8]*m+v[12],j=v[1]*d+v[5]*f+v[9]*m+v[13],M=-(v[2]*d+v[6]*f+v[10]*m+v[14]),N=640+g*b/M,P=360-_*j/M,F=-(y[2]*d+y[6]*f+y[10]*m+y[14]);if(M>400&&M<24e4&&F>100&&N>-240&&N<1520&&P>-240&&P<960){let t=y[0]*d+y[4]*f+y[8]*m+y[12],r=y[1]*d+y[5]*f+y[9]*m+y[13],i=l>0?(g*b/M-s*t/F)/l:0,a=l>0?(-_*j/M+c*r/F)/l:0,p=1/(M*M),h=g*(v[0]*M+b*v[2])*p,D=g*(v[8]*M+b*v[10])*p,O=-_*(v[1]*M+j*v[2])*p,k=-_*(v[9]*M+j*v[10])*p,I=h*x+O*S,L=D*x+k*S,ee=I*I+L*L,R=i*x+a*S,z=1-n.smoothstep(M,1800,14e3),B=1-n.smoothstep(M,18e3,65e3),V=e.high?8:8+B*57+z*150;if(ee>1e-12){let e=V-R-I*o-L*u;o+=I*e/ee*(1-A),u+=L*e/ee*(1-A);let t=V*.65-R-I*o-L*u;t>0&&(o+=I*t/ee,u+=L*t/ee)}if(l>0)for(let e=0;e<4;e++){let e=d+o*l,n=m+u*l,i=6371e3,a=Math.sqrt(Math.max(1,i*i-d*d-m*m)),p=Math.sqrt(Math.max(1,i*i-e*e-n*n)),h=f+p-a,y=v[0]*e+v[4]*h+v[8]*n+v[12],b=v[1]*e+v[5]*h+v[9]*n+v[13],C=-(v[2]*e+v[6]*h+v[10]*n+v[14]);if(C<100)break;let w=((g*y/C-s*t/F)*x+(-_*b/C+c*r/F)*S)/l,T=V*.65+1-w;if(T<=0)break;let E=-e/p,D=-n/p,O=(e,t,n)=>(g*(e*C+y*n)*x-_*(t*C+b*n)*S)/(C*C),k=O(v[0]+v[4]*E,v[1]+v[5]*E,v[2]+v[6]*E),A=O(v[8]+v[4]*D,v[9]+v[5]*D,v[10]+v[6]*D),j=k*k+A*A;if(j<1e-14)break;o+=k*T/j,u+=A*T/j}let H=Math.hypot(o,u);if(H>2e5&&(o*=2e5/H,u*=2e5/H),e.visibility>.05&&N>0&&N<1280&&P>0&&P<720){let e=i+h*o+D*u,t=a+O*o+k*u;w+=e,T+=t,E=Math.min(E,e*x+t*S),C++}}else{let e=1-Math.exp(-l/2);o+=(r-o)*e,u+=(i-u)*e}!p&&l>0&&(e.flowEast+=o*l,e.flowSouth+=u*l,e.velocityEast=o,e.velocitySouth=u),D+=o,O+=u,k++}return a.sampleCount=C,a.meanScreenX=C?w/C:0,a.meanScreenY=C?T/C:0,a.minimumNoseToTail=C?E:0,a.velocityEast=a.desiredEast=D/Math.max(1,k),a.velocitySouth=a.desiredSouth=O/Math.max(1,k),!p&&l>0&&(a.east+=a.velocityEast*l,a.south+=a.velocitySouth*l),r.copy(u.matrixWorldInverse),s=g,c=_,a}return{state:a,reset:l,update:u}}var G=new m(-.40551699,.06060188,-.91207641).normalize();`${G.toArray().map(e=>e.toFixed(8)).join(`,`)}`;function He(){let e={value:G.clone()},t={value:0};return{sun:e,progress:t,update(n){t.value=1-Math.exp(-Math.max(0,n)/300),e.value.copy(G),e.value.y-=.027*t.value,e.value.normalize()}}}function Ue(e,t=1,n){e.onBeforeCompile=e=>{e.uniforms.flightSunDirection=n?.sun??{value:G},e.uniforms.flightEveningProgress=n?.progress??{value:0},e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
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
    `)},e.customProgramCacheKey=()=>`africa-apricot-evening-shaped-fill-${t}`}var We={east:-5,south:-3},Ge=185e3,Ke=[-50578,-40854,49466,48201],qe=6371e3,K=Math.atan2(We.south,We.east);function Je(e){let t=711319,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296),r=[],i=(e,t)=>qe-Math.sqrt(Math.max(0,qe**2-e*e-t*t)),a=(t,n)=>{if(t<Ke[0]||t>Ke[2]||n<Ke[1]||n>Ke[3])return-i(t,n);let r=e?.(t,-n);return Number.isFinite(r)?r:-i(t,n)};function o(e,t,o,s,c,l,u,d=`deck`){let f=i(e,t),p=a(e,t),h=c-f;if(d!==`high`&&p>h+l*.2)return;let g=n(),_=d===`tower`?2:d===`belt`?1:g<.64?0:g<.85?1:3,v=d===`high`?16+Math.floor(n()*4):_*4+Math.floor(n()*4),y=K+(n()-.5)*.9;if(d!==`high`){let e=[[1,1,1],[1.2,.97,.76],[.88,.9,1],[.8,.78,.72]][_];o*=e[0]*(.82+n()*.34),s*=e[1]*(.82+n()*.34),l*=e[2]*(.86+n()*.26),u*=_===3?.65+n()*.2:.9+n()*.1,d===`tower`&&(o=Math.max(o*1.35,l*3.1),s=Math.max(s*1.35,l*3.1)),d!==`tower`&&(c=Math.min(c,2850-l)),h=c-f}r.push({x:e,y:h,z:t,width:o,height:l,breadth:s,bearing:y,nominalAltitude:c,thickness:s*.45,opacity:u,kind:d,belt:d===`belt`,high:d===`high`,tile:v,morphology:d===`high`?`cirrus`:[`cumulus`,`stratocumulus`,`congestus`,`fragment`][_],phase:n()*Math.PI*2,evolution:n()*Math.PI*2,evolutionHeight:d===`high`?5:14,rotation:0,blendDepth:-(e*8+t*28),clusterId:r.length,current:new m(e,h,t)})}for(let e=-48e3;e<=48e3;e+=4500){let t=n()*6200;for(let r=-52e3+t;r<=52e3;r+=6200){if(n()<.19)continue;let t=e+Math.sin(r/18e3+e/11e3)*900;for(let e=0;e<2;e++){let i=r+e*1800+(n()-.5)*900,a=t+(n()-.5)*1500,s=Math.cos(K)*i-Math.sin(K)*a,c=Math.sin(K)*i+Math.cos(K)*a,l=Math.hypot(s,c);l>54e3||l>22e3&&l<35e3||o(s,c,1900+n()*1300,1450+n()*950,2200+n()*220,520+n()*330,.86+n()*.1)}}}for(let e=-37e3;e<=37e3;e+=1900){let t=n()*1900;for(let r=-37e3+t;r<=37e3;r+=1900){let t=r+(n()-.5)*1300,i=e+(n()-.5)*1200,a=Math.cos(K)*t-Math.sin(K)*i,s=Math.sin(K)*t+Math.cos(K)*i,c=Math.hypot(a,s);c<21e3||c>36500||n()<.26||o(a,s,740+n()*700,660+n()*550,2200+n()*160,280+n()*185,.84+n()*.12)}}for(let e=0;e<Math.PI*2;e+=.31){let t=13e3+2200*Math.sin(e*2.7)+n()*1700;o(-311+Math.cos(e)*t,955+Math.sin(e)*t,2300+n()*1700,1400+n()*900,2450+n()*140,420+n()*180,.78+n()*.16,`belt`),n()<.38&&o(-311+Math.cos(e+.12)*(t+2800),955+Math.sin(e+.12)*(t+2800),1800+n()*1100,1500+n()*900,2850+n()*100,1050+n()*300,.95,`tower`)}for(let e=57e3;e<=Ge;e+=15500){let t=12500/e,r=n()*t;for(let i=r;i<Math.PI*2+r;i+=t){let t=e+(n()-.5)*7e3;o(Math.cos(i)*t,Math.sin(i)*t,11500+n()*6500,5500+n()*3300,2150+n()*220,540+n()*220,.64+n()*.18,`far`)}}t=191955;for(let[e,[t,n,i,a,s,c]]of[[0,6500,2e4,28e3,6600,.92],[-6e4,6500,9e4,14e3,4e3,.9],[-2e4,6500,6e4,25200,5600,.91],[1e4,12e3,2e4,25200,6600,.9],[-1e5,6500,8e4,14e3,4e3,.9],[-1e5,6500,3e4,14e3,4e3,.91],[-1e4,6500,2e4,21e3,5e3,.9],[2e4,18e3,3e4,14e3,4e3,.88],[-1e5,6500,4e4,21e3,5e3,.9],[-6e4,6500,1e5,14e3,4e3,.91],[0,6500,4e4,33e3,5e3,.9],[5e4,6500,5e4,33e3,5e3,.9],[2e4,6500,3e4,3e4,4e3,.89],[-3e4,6500,8e4,21e3,5e3,.9],[3e4,6500,-3e4,28e3,6600,.9],[-9e4,12e3,8e4,14e3,4e3,.9],[1e4,15e3,4e4,16e3,6500,.94],[-7e4,18e3,5e4,16e3,4e3,.94],[-2e4,15e3,1e4,1e4,4e3,.94],[1e4,18e3,3e4,1e4,6500,.94],[-5e4,18e3,5e4,16e3,4e3,.94],[2e4,12e3,-1e4,1e4,4e3,.94],[1e4,12e3,1e4,1e4,4e3,.94],[5e4,15e3,-1e4,16e3,6500,.94],[-5e3,18e3,45e3,22e3,6500,.94]].entries())o(t,i,a,s,n,500,c,`high`),r.at(-1).tile=16+e%4;return ze(r,`deck`,Me),ze(r,`far`,Ne),r}var Ye=4320,q=256,Xe=Ke,Ze=(e,t)=>e.blendDepth-t.blendDepth,Qe=6371e3;async function $e({texture:r,scheduler:i,heightAt:a,sunDirection:s=G}){let c=()=>{let r=new Uint16Array(q**2);for(let e=0;e<q;e++)for(let t=0;t<q;t++){let i=n.lerp(Xe[0],Xe[2],t/255),o=n.lerp(Xe[1],Xe[3],e/255),s=a?.(i,-o)??0;r[e*q+t]=d.toHalfFloat(Number.isFinite(s)?s:0)}let i=new k(r,q,q,o,b);i.minFilter=i.magFilter=R,i.generateMipmaps=!1,i.needsUpdate=!0,i.name=`Measured cloud terrain contact heights`;let c=Je(a).sort(Ze),f=c.length;for(let e of c)e.generation=0,e.renderTile=e.tile,e.renewalScale=e.sizeScale=e.visibility=1;let p=new ee,h=new l(1,1);p.index=h.index,p.attributes={...h.attributes};let g=new Float32Array(f*3),_=new Float32Array(f*4),v=new Float32Array(f*4);p.setAttribute(`cloudCentre`,new D(g,3).setUsage(u)),p.setAttribute(`cloudShape`,new D(_,4).setUsage(u)),p.setAttribute(`cloudDetail`,new D(v,4).setUsage(u));let y=new Float32Array(f*4),x=new Float32Array(f*4);for(let e=0;e<f;e++){let t=c[e],n=e*4;x[n]=Math.sin(t.clusterId*12.9898+4.1)*43758.5453%1,x[n+1]=Math.sin(t.clusterId*78.233+19.7)*19542.3981%1,x[n+2]=Math.sin(t.clusterId*39.425+91.3)*31942.2934%1,x[n+3]=t.high?4:[`cumulus`,`stratocumulus`,`congestus`,`fragment`].indexOf(t.morphology)}p.setAttribute(`cloudVolume`,new D(y,4).setUsage(u)),p.setAttribute(`cloudSeed`,new D(x,4)),p.instanceCount=f;let S={densityNoise:{value:ke()},sceneDepth:{value:null},sceneDepthEnabled:{value:0},cloudRenderSize:{value:new t(1,1)},contactMap:{value:i},contactBounds:{value:new M(...Xe)},viewToLandscape:{value:new N},evolutionTime:{value:0},lowCloudCeiling:{value:Ye},sunInView:{value:new m},upInView:{value:new m}},w=new C({uniforms:S,transparent:!0,depthTest:!0,depthWrite:!1,fog:!1,toneMapped:!1,vertexShader:Ae,fragmentShader:je}),T=new e(p,w);T.name=`Spatial cumulus sea and high sunset streaks`,T.frustumCulled=!1,T.renderOrder=5;let E=c.filter((e,t)=>t%Math.max(1,Math.floor(f/4))===0).slice(0,4),O=new m,A={time:0,windTime:0,windSpeedScale:1,particleCount:f,clusterCount:new Set(c.map(e=>e.clusterId)).size,exampleWorldPositions:E.map(()=>[0,0,0])};T.userData.cloudMotion=A;let j=0,P=null,F=Ve(),I=new m,L=new m,z=new m,B=[-1,0],V=[500,0];A.flow=F.state;let H=new N,te=new N,U=new m,W=new m,ne={};function re(e){e&&H.multiplyMatrices(e.matrixWorldInverse,T.matrixWorld);let t=H.elements;for(let r=0;r<f;r++){let i=c[r],a=1+(i.belt?.065:.035)*Math.sin(j/83+i.evolution),o=r*4;i.current.toArray(g,r*3);let s=Math.cos(i.bearing),l=Math.sin(i.bearing),u=i.width*i.sizeScale*a,d=i.breadth*i.sizeScale/a,f=(t[0]*s+t[8]*l)*u/2,p=(t[1]*s+t[9]*l)*u/2,m=(t[2]*s+t[10]*l)*u/2,h=(-t[0]*l+t[8]*s)*d/2,b=(-t[1]*l+t[9]*s)*d/2,x=(-t[2]*l+t[10]*s)*d/2,S=t[4]*i.height,C=t[5]*i.height,w=t[6]*i.height,T=f*f+h*h+S*S,E=f*p+h*b+S*C,D=p*p+b*b+C*C,O=Math.sqrt(T),k=Math.sqrt(D),A=!1;if(e){U.copy(i.current).applyMatrix4(H);let t=Math.max(1,-U.z),n=m*m+x*x+w*w,r=f*m+h*x+S*w,a=p*m+b*x+C*w,o=(e,t,i,o=0)=>e*U.x+t*U.y+i*U.z+o+Math.sqrt(Math.max(0,e*e*T+t*t*D+i*i*n+2*(e*t*E+e*i*r+t*i*a)))<0,s=e.projectionMatrix.elements;A=o(s[0],0,-1)||o(-s[0],0,-1)||o(0,s[5],-1)||o(0,-s[5],-1)||o(0,0,-1,-e.near)||o(0,0,1,e.far);let c=t*t-n;if(!A&&c>1){let e=(e,n,r)=>{let i=-e*t-r,a=Math.sqrt(Math.max(0,i*i-c*(e*e-n)));return Math.max(Math.abs((-i-a)/c*t-e),Math.abs((-i+a)/c*t-e))};O=e(U.x,T,f*m+h*x+S*w),k=e(U.y,D,p*m+b*x+C*w)}else A||(O=Math.abs(U.x)+t/e.projectionMatrix.elements[0],k=Math.abs(U.y)+t/e.projectionMatrix.elements[5])}if(_[o]=A?0:O*2.06,_[o+1]=A?0:k*2.06,y[o]=u/2,y[o+1]=i.height,y[o+2]=d/2,y[o+3]=i.bearing,_[o+2]=i.renderTile,_[o+3]=A?0:i.opacity*i.visibility,!i.high&&e&&!A){U.copy(i.current).applyMatrix4(H);let t=Math.max(1,-U.z),r=e.projectionMatrix.elements,a=O*r[0]/t,s=k*r[5]/t;_[o+3]*=1-Math.max(n.smoothstep(a,.34,.62),n.smoothstep(s,.32,.56))}if(i.high&&e&&(U.copy(i.current).applyMatrix4(H),U.z<0)){let t=e.projectionMatrix.elements,r=(O+0)*1.08,i=(k+0)*1.08,a=640*(1+(U.x-r)/-U.z*t[0]),s=640*(1+(U.x+r)/-U.z*t[0]),c=360*(1-(U.y+i)/-U.z*t[5]),l=360*(1-(U.y-i)/-U.z*t[5]),u=Math.max(78-s,a-485,18-l,c-151),d=1-n.smoothstep(u,24,100);_[o+3]*=1-d}v[o]=0/O,v[o+2]=0/k,v[o+1]=Math.min(Math.hypot(m,x,w)*.52,i.height*.8),v[o+3]=+!!i.high}p.attributes.cloudCentre.needsUpdate=p.attributes.cloudShape.needsUpdate=p.attributes.cloudDetail.needsUpdate=p.attributes.cloudVolume.needsUpdate=!0}function ie(e){if(!e)return;T.updateWorldMatrix(!0,!1),e.updateWorldMatrix(!0,!1),te.copy(T.matrixWorld).invert(),W.setFromMatrixPosition(e.matrixWorld).applyMatrix4(te);let t=0;for(let e of c){Be(e,e.flowEast??0,e.flowSouth??0,W.x,W.z,ne);let{x:r,z:i,generation:a}=ne,o=Qe-Math.sqrt(Math.max(0,Qe**2-r*r-i*i)),s=e.nominalAltitude-o+(e.evolutionHeight??22)*(Math.sin(j/93+e.evolution)-Math.sin(e.evolution));if(a!==e.generation){let t=Math.imul(e.clusterId+17,1664525)^Math.imul(a,1013904223);t=Math.imul(t^t>>>16,2246822507)>>>0,e.renderTile=a===0?e.tile:e.high?16+t%4:t%16,e.renewalScale=a===0?1:.86+t%1024/1023*.28,e.generation=a}t+=a===0?0:1,e.visibility=ne.visibility;let c=Math.hypot(r-W.x,i-W.z);e.sizeScale=e.renewalScale*(e.kind===`far`?n.lerp(.35,1,n.smoothstep(c,5e3,25e3)):1),e.current.set(r,s,i)}re(e),S.sunInView.value.copy(s).transformDirection(e.matrixWorldInverse),S.upInView.value.set(0,1,0).transformDirection(T.matrixWorld).transformDirection(e.matrixWorldInverse),S.viewToLandscape.value.copy(T.matrixWorld).invert().multiply(e.matrixWorld),S.evolutionTime.value=j,A.time=j,A.windTime=j,A.highWindSpeedScale=A.windSpeedScale,A.renewedBanks=t;for(let e=0;e<E.length;e++)O.copy(E[e].current).applyMatrix4(T.matrixWorld).toArray(A.exampleWorldPositions[e])}re();let oe={mode:`Live procedural fBm density volumes with bounded view and light sampling`,particles:f,nearParticles:c.filter(e=>e.kind===`deck`).length,highParticles:c.filter(e=>e.high).length,beltParticles:c.filter(e=>e.belt).length,draws:1,triangles:f*2,atlas:null,densityVolumeResolution:64,densityTextureMiB:.25,nearViewSamples:10,middleViewSamples:8,farViewSamples:4,highViewSamples:8,sampleDepthBoundariesMetres:[24e3,65e3],minimumRayTransmission:.015,lightSamplesPerViewSample:2,distantLightSamplesPerViewSample:1,noiseLookupsPerDensitySample:2,morphologyCounts:Object.fromEntries([`cumulus`,`stratocumulus`,`congestus`,`fragment`,`cirrus`].map(e=>[e,c.filter(t=>t.morphology===e).length])),farParticles:c.filter(e=>e.kind===`far`).length,coverageRadiusMetres:Ge,highCloudBaseWindMetresPerSecond:We,lowCloudCeilingMetres:Ye,windTargetPixelsPerSecond:{near:215,middle:65,horizon:8,cirrus:8,minimumFraction:.65},atlasMiBWithMipmaps:0,terrainContactMiB:q**2*2/1024**2,altitudeMetres:[Math.min(...c.map(e=>e.y)),Math.max(...c.map(e=>e.y))],blendOrder:`Fixed initial local tracking axis (8, 0, 28)`,motion:`Depth-aware world-space wind maintains nose-to-tail flow through camera and lens moves; independent 2D renewal keeps the horizon populated`,nearRenewalHalfSpanMetres:Me,farRenewalHalfSpanMetres:Ne};return T.userData.cloudField=oe,{object:T,metrics:oe,generationAt(e){return c[e]?.generation??0},update(e,t,n=!1,r=null){let i=n?0:Math.max(0,r?.time??e);if(j=i,(n||P===null||i<P)&&F.reset(c),T.updateWorldMatrix(!0,!1),t){ae(e,I),I.x-=20,I.y+=42,L.copy(I).add(ue(e,z).normalize().multiplyScalar(40)),I.project(t),L.project(t);let n=(I.x-L.x)*640,r=(L.y-I.y)*360,i=Math.hypot(n,r)||1;B[0]=n/i,B[1]=r/i,te.copy(T.matrixWorld).invert(),ue(e,z).transformDirection(te).multiplyScalar(-650),V[0]=z.x,V[1]=z.z}F.update(P===null||n||i<P?0:i-P,t,T.matrixWorld,c,n,B,V),P=i,ie(t)}}};return i?i.run(`Build spatial cloud banks`,c):c()}var et=31,tt=`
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
`;function rt({renderer:n,clouds:i}){let o=i.object,s=o.layers.mask,c=new p(1,1,{format:P,type:H,minFilter:R,magFilter:R,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1});c.texture.name=`Flight half-resolution premultiplied cloud colour`,c.texture.colorSpace=``;let u=new r(1,1,B);u.format=h,u.name=`Flight full-resolution opaque depth resolve`;let d={cloudColour:{value:c.texture},sceneDepth:{value:u},cloudSize:{value:new t(1,1)}},f=new C({uniforms:d,vertexShader:tt,fragmentShader:nt,transparent:!0,premultipliedAlpha:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1}),m=new e(new l(2,2),f);m.name=`Depth-aware half-resolution cloud composite`,m.frustumCulled=!1,m.renderOrder=o.renderOrder,o.add(m),o.layers.set(et);let g=new x,_=o.material.clone();_.uniforms={...o.material.uniforms,sceneDepth:{value:u},sceneDepthEnabled:{value:1},cloudRenderSize:d.cloudSize},_.depthWrite=_.depthTest=!1;let v=new e(o.geometry,_);v.frustumCulled=!1,v.matrixAutoUpdate=!1,v.matrixWorldAutoUpdate=!1,g.add(v);let y=new t,b=new z,S=n.getContext(),w=!1,T=!1,E=!1,D=!1,O=null,k=null,A={resolutionScale:.5,draws:2,additionalDraws:1,depthBlits:1,width:1,height:1,fullWidth:1,fullHeight:1,colourFormat:`RGBA8`,depthFormat:`DEPTH24_STENCIL8`,depthType:`UnsignedInt248Type`,colourBytesPerPixel:4,depthAllocatedBytesPerPixel:4,textureMiB:8/1024**2,samples:0,preservesMainCanvasMSAA:!0};o.userData.cloudRenderPass=A;function j(){if(w)return;n.getDrawingBufferSize(y);let e=Math.max(1,y.x),t=Math.max(1,y.y),r=Math.ceil(e/2),i=Math.ceil(t/2);(c.width!==r||c.height!==i||u.image.width!==e||u.image.height!==t)&&(c.setSize(r,i),d.cloudSize.value.set(r,i),u.dispose(),u.image.width=e,u.image.height=t,u.needsUpdate=!0,Object.assign(A,{width:r,height:i,fullWidth:e,fullHeight:t,textureMiB:(r*i*4+e*t*A.depthAllocatedBytesPerPixel)/1024**2}),T=!1)}function M(e){let t=n.getRenderTarget(),r=n.getActiveCubeFace(),i=n.getActiveMipmapLevel();n.getClearColor(b);let a=n.getClearAlpha(),o=n.autoClear,s=n.shadowMap.autoUpdate,l=n.shadowMap.needsUpdate;try{return n.setRenderTarget(c),n.autoClear=!1,n.shadowMap.autoUpdate=!1,n.shadowMap.needsUpdate=!1,n.setClearColor(0,0),n.clear(!0,!1,!1),e()}finally{n.setClearColor(b,a),n.autoClear=o,n.shadowMap.autoUpdate=s,n.shadowMap.needsUpdate=l,n.setRenderTarget(t,r,i)}}function N(e){let t=S.getParameter(S.READ_FRAMEBUFFER_BINDING),r=S.getParameter(S.DRAW_FRAMEBUFFER_BINDING),i=S.isEnabled(S.SCISSOR_TEST);try{return n.state.setScissorTest(!1),e(r)}finally{n.state.bindFramebuffer(S.READ_FRAMEBUFFER,t),n.state.bindFramebuffer(S.DRAW_FRAMEBUFFER,r),n.state.setScissorTest(i)}}function F(){if(j(),!(w||T)){if(E||N(()=>{n.state.bindFramebuffer(S.DRAW_FRAMEBUFFER,null);let e=S.getFramebufferAttachmentParameter(S.DRAW_FRAMEBUFFER,S.DEPTH,S.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE),t=S.getParameter(S.DEPTH_BITS),r=S.getParameter(S.STENCIL_BITS),i=e===S.FLOAT;if(!S.getContextAttributes().stencil||r!==8||t!==(i?32:24))throw Error(`Flight clouds require a packed 24/8 or 32F/8 canvas depth attachment`);u.type=i?a:B,u.needsUpdate=!0,Object.assign(A,{depthFormat:i?`DEPTH32F_STENCIL8`:`DEPTH24_STENCIL8`,depthType:i?`FloatType`:`UnsignedInt248Type`,depthAllocatedBytesPerPixel:i?8:4,sourceDepthBits:t,sourceStencilBits:r,sourceDepthComponent:i?`FLOAT`:`UNSIGNED_NORMALIZED`}),A.textureMiB=(A.width*A.height*4+A.fullWidth*A.fullHeight*A.depthAllocatedBytesPerPixel)/1024**2,E=!0}),n.initRenderTarget(c),n.initTexture(u),k||=S.createFramebuffer(),!k)throw Error(`Flight cloud depth framebuffer unavailable`);N(()=>{if(n.state.bindFramebuffer(S.DRAW_FRAMEBUFFER,k),S.framebufferTexture2D(S.DRAW_FRAMEBUFFER,S.DEPTH_STENCIL_ATTACHMENT,S.TEXTURE_2D,n.properties.get(u).__webglTexture,0),S.drawBuffers([S.NONE]),n.state.bindFramebuffer(S.READ_FRAMEBUFFER,k),S.readBuffer(S.NONE),S.checkFramebufferStatus(S.DRAW_FRAMEBUFFER)!==S.FRAMEBUFFER_COMPLETE)throw Error(`Flight cloud depth framebuffer is incomplete`)}),M(()=>{}),T=!0}}return m.onBeforeRender=(e,t,r)=>{D&&!w&&r===O&&n.getRenderTarget()===null&&(D=!1,F(),N(e=>{n.state.bindFramebuffer(S.READ_FRAMEBUFFER,e),n.state.bindFramebuffer(S.DRAW_FRAMEBUFFER,k),S.blitFramebuffer(0,0,A.fullWidth,A.fullHeight,0,0,A.fullWidth,A.fullHeight,S.DEPTH_BUFFER_BIT,S.NEAREST)}),o.updateWorldMatrix(!0,!1),v.matrix.copy(o.matrixWorld),v.matrixWorld.copy(o.matrixWorld),M(()=>n.render(g,r)))},{metrics:A,resize:j,renderBefore(e){if(w)return;let t=!0;for(let e=o;e;e=e.parent)t&&=e.visible;m.visible=D=t,O=e},async prepare(e,{signal:t}={}){ie(t),F(),await ne(n,t)},dispose(){w||(w=!0,D=!1,o.layers.mask=s,m.removeFromParent(),m.geometry.dispose(),f.dispose(),_.dispose(),d.cloudColour.value=d.sceneDepth.value=null,c.dispose(),u.dispose(),k&&S.deleteFramebuffer(k),g.clear())}}}var it=`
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
`;function at(t,n){let r={eveningSun:t?.sun??{value:G},eveningProgress:t?.progress??{value:0},cameraWorld:{value:new N},projectionInverse:{value:new N}},i=new C({depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1,uniforms:r,vertexShader:`varying vec2 skyUv; void main(){skyUv=uv;gl_Position=vec4(position.xy,1.,1.);}`,fragmentShader:`varying vec2 skyUv; uniform mat4 cameraWorld,projectionInverse; ${it}
      void main(){
        vec3 viewRay=(projectionInverse*vec4(skyUv*2.-1.,1.,1.)).xyz;
        vec3 ray=normalize(mat3(cameraWorld)*viewRay);
        float grain=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5;
        gl_FragColor=vec4(flightSkyColour(ray)+grain/255.,1.);
      }`}),a=new e(new l(2,2),i);a.name=`Directional peach atmosphere and golden sun`,a.frustumCulled=!1,a.renderOrder=-1e3,a.raycast=()=>{},a.onBeforeRender=(e,t,n)=>{r.cameraWorld.value.copy(n.matrixWorld),r.projectionInverse.value.copy(n.projectionMatrixInverse)};let o=st(t,n),s=new S;return s.name=`Sunset sky and camera glare`,s.add(a,o.object),s.userData.sunLens=o.metrics,{object:s,update(e){o.update(e)}}}function ot(t){let n=new x,r=new U(t),i=new L(10,32,16),a=new C({side:1,toneMapped:!1,uniforms:{eveningSun:{value:G},eveningProgress:{value:0}},vertexShader:`varying vec3 skyDirection; void main(){skyDirection=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 skyDirection; ${it}
      void main(){
        vec3 ray=normalize(skyDirection), colour=flightSkyColour(ray);
        colour=mix(vec3(.20,.14,.105),colour,smoothstep(-.35,.025,ray.y));
        vec3 linearColour=mix(colour/12.92,pow((colour+.055)/1.055,vec3(2.4)),step(vec3(.04045),colour));
        // The sun retains radiance above display white in the filtered reflection source.
        float glint=exp(-pow(acos(clamp(dot(ray,eveningSun),-1.,1.)),2.)*2200.);
        linearColour+=vec3(30.,20.,8.5)*glint;
        gl_FragColor=vec4(linearColour,1.);
      }`});n.add(new e(i,a));try{return r.fromScene(n,.025,.1,100,{size:128})}finally{r.dispose(),i.dispose(),a.dispose(),n.clear()}}function st(r,i){let a={sunScreen:{value:new t},aspect:{value:16/9},strength:{value:0}},o=new C({uniforms:a,transparent:!0,blending:5,blendEquation:100,blendSrc:209,blendDst:201,blendEquationAlpha:100,blendSrcAlpha:200,blendDstAlpha:201,depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1,vertexShader:`varying vec2 lensUv;void main(){lensUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`varying vec2 lensUv;uniform vec2 sunScreen;uniform float aspect,strength;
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
      }`}),s=new e(new l(2,2),o);s.name=`Warm lens glare, ghosts and anamorphic streak`,s.frustumCulled=!1,s.renderOrder=9,s.raycast=()=>{};let c=new m,u=new m,d=new m,f=new m,p=new N,h={draws:1,triangles:2,textureBytes:0,renderTargets:0,alignment:0,strength:0,terrainVisibility:1,screen:[0,0]};s.userData.sunLens=h;function g(e){if(!e)return;let t=r?.sun.value??G;e.getWorldDirection(u);let o=n.clamp(u.dot(t),-1,1);o>.001?(c.copy(t).multiplyScalar(1e5).add(e.position).project(e),a.sunScreen.value.set((c.x+1)*.5,(c.y+1)*.5)):a.sunScreen.value.set(2,2),a.aspect.value=e.aspect;let s=1;i?.heightAt&&(i.object.updateWorldMatrix(!0,!1),p.copy(i.object.matrixWorld).invert(),d.copy(e.position).applyMatrix4(p),f.copy(t).transformDirection(p),s=lt(d,f,i.heightAt)),a.strength.value=ct(o,s),h.terrainVisibility=s,h.alignment=o,h.strength=a.strength.value,a.sunScreen.value.toArray(h.screen)}return s.onBeforeRender=(e,t,n)=>g(n),{object:s,metrics:h,update:g}}function ct(e,t=1){let r=Math.acos(n.clamp(e,-1,1));return(.22+.78*Math.exp(-r*r*8))*n.smoothstep(e,.4,.8)*t}function lt(e,t,r){let i=1/0;for(let n=500;n<=6e4;n+=500){let a=r(e.x+t.x*n,-(e.z+t.z*n));Number.isFinite(a)&&(i=Math.min(i,Math.atan2(e.y+t.y*n-a,n)))}let a=n.clamp(i/.022,-1,1);return(Math.acos(-a)+a*Math.sqrt(Math.max(0,1-a*a)))/Math.PI}var J=1024;function ut(t,n,r){t.updateWorldMatrix(!0,!0);let i=t.matrixWorld.clone().invert(),a=t.getWorldQuaternion(new E).invert(),o=G.clone().applyQuaternion(a).normalize(),s=new x,c=new m(-3,1,0),l=new y(-26,26,24,-24,1,130);l.position.copy(c).addScaledVector(o,70),l.lookAt(c),l.updateMatrixWorld(),l.updateProjectionMatrix();let u=new N().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(l.projectionMatrix).multiply(l.matrixWorldInverse),d=new f({depthPacking:w,side:2});d.toneMapped=!1;let h=new Map,_=new Map;for(let t of r){let n=new N().multiplyMatrices(i,t.matrixWorld),r=new e(t.geometry,d);r.matrixAutoUpdate=!1,r.matrix.copy(n),s.add(r),h.set(t,u.clone().multiply(n));let a=new m().setFromMatrixScale(n);_.set(t,.1/Math.min(a.x,a.y,a.z))}let v=new p(J,J,{minFilter:g,magFilter:g,depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1});v.texture.name=`A320 cached aircraft-only sun depth`;let b={target:n.getRenderTarget(),face:n.getActiveCubeFace(),mip:n.getActiveMipmapLevel(),colour:n.getClearColor(new z),alpha:n.getClearAlpha(),viewport:n.getViewport(new M),scissor:n.getScissor(new M),scissorTest:n.getScissorTest(),autoClear:n.autoClear,shadows:n.shadowMap.enabled,shadowAuto:n.shadowMap.autoUpdate};try{n.shadowMap.enabled=!1,n.autoClear=!0,n.setRenderTarget(v),n.setScissorTest(!1),n.setClearColor(16777215,1),n.clear(),n.render(s,l)}finally{n.setRenderTarget(b.target,b.face,b.mip),n.setViewport(b.viewport),n.setScissor(b.scissor),n.setScissorTest(b.scissorTest),n.setClearColor(b.colour,b.alpha),n.autoClear=b.autoClear,n.shadowMap.enabled=b.shadows,n.shadowMap.autoUpdate=b.shadowAuto,s.clear(),d.dispose()}return{texture:v.texture,matrices:h,normalOffsets:_,dispose:()=>v.dispose()}}function dt(e,t,n,r){let i=e.onBeforeCompile;e.onBeforeCompile=e=>{i(e),e.uniforms.airframeDepth={value:t},e.uniforms.airframeSunMatrix={value:n},e.uniforms.airframeNormalOffset={value:r},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
      uniform mat4 airframeSunMatrix;
      uniform float airframeNormalOffset;
      varying vec3 airframeSunCoord;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        airframeSunCoord = (airframeSunMatrix * vec4(transformed + normalize(objectNormal) * airframeNormalOffset, 1.)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
      uniform sampler2D airframeDepth;
      varying vec3 airframeSunCoord;`).replace(`#include <envmap_physical_pars_fragment>`,te.envmap_physical_pars_fragment.replace(`return PI * envMapColor.rgb * envMapIntensity;`,`return PI * envMapColor.rgb * envMapIntensity * mix(vec3(.30,.245,.205),vec3(1.),smoothstep(-.15,.2,worldNormal.y));`).replace(`return envMapColor.rgb * envMapIntensity;`,`return envMapColor.rgb * envMapIntensity * mix(vec3(.30,.245,.205),vec3(1.),smoothstep(-.15,.2,reflectVec.y));`)).replace(`#include <packing>`,`#include <packing>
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
      #include <lights_fragment_end>`)},e.customProgramCacheKey=()=>`africa-airframe-clearcoat-cached-shadow-v5`}function ft(e){let t=new L(1,8,6),n=new A({toneMapped:!1,fog:!1}),r=[{point:[-5.03,1.39,17.1],colour:[.05,.9,.24],size:.125,kind:`steady`},{point:[-5.03,1.39,-17.18],colour:[1,.035,.012],size:.125,kind:`steady`},{point:[-21.39,1.62,-.03],colour:[1,.94,.83],size:.1,kind:`steady`},{point:[-1.3,2.25,-.03],colour:[1,.025,.008],size:.12,kind:`beacon`},{point:[-1.3,-1.89,-.03],colour:[1,.025,.008],size:.09,kind:`beacon`},{point:[-6.16,1.4,17.14],colour:[1,.98,.94],size:.1,kind:`strobe`},{point:[-6.16,1.4,-17.22],colour:[1,.98,.94],size:.1,kind:`strobe`}],i=new I(t,n,r.length);i.name=`Navigation lights, beacon and wing strobes`;let a=new N,o=new z;for(let e=0;e<r.length;e++){let t=r[e];a.makeScale(t.size,t.size,t.size).setPosition(...t.point),i.setMatrixAt(e,a),i.setColorAt(e,o.setRGB(...t.colour))}i.instanceColor.setUsage(u),i.computeBoundingSphere();function s(t,n){let a=(t%1.18+1.18)%1.18,s=a<.045||a>.12&&a<.155,c=.035+.965*Math.exp(-(((a-.54)/.075)**2));for(let t=0;t<r.length;t++){let a=r[t],l=a.kind===`steady`?1.6*(1+.25*(e?.progress.value||0)):n?.4:a.kind===`beacon`?c*2.3:s?3.8:.035;i.setColorAt(t,o.setRGB(...a.colour).multiplyScalar(l))}i.instanceColor.needsUpdate=!0}return{object:i,update:s}}function pt(){let e=new V(1.025,48);e.rotateY(Math.PI/2);let t={value:0},n=new C({uniforms:{fanTime:t},side:0,fog:!1,vertexShader:`varying vec2 fanUv;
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
      }`}),r=new I(e,n,2);r.name=`Turning engine fans behind the original inlet lips`;let i=new N;return r.setMatrixAt(0,i.makeTranslation(3.8,-1.532,4.885)),r.setMatrixAt(1,i.makeTranslation(3.8,-1.532,-5.465)),r.computeBoundingSphere(),{object:r,update:(e,n)=>{t.value=n?0:e}}}async function mt({jet:e,renderer:t,livery:n,surface:r,environment:a,evening:o}){let s=[];e.traverse(e=>{e.isMesh&&s.push(e)});let c=ut(e,t,s);for(let e of s){let t=e.material,s=t.map;e.castShadow=e.receiveShadow=!1,e.material=new i({map:n,roughnessMap:r,metalnessMap:r,roughness:1,metalness:1,clearcoat:1,clearcoatRoughness:.085,envMap:a?.texture??a,envMapIntensity:1.45,transparent:!1,depthWrite:!0,fog:!1}),e.material.name=`White enamel, reflective glazing and brushed aluminium`,Ue(e.material,.8,o),dt(e.material,c.texture,c.matrices.get(e),c.normalOffsets.get(e)),s&&s!==n&&(s.dispose(),s.image?.close?.()),t.dispose()}let l=ft(o),u=pt();return e.add(l.object,u.object),l.update(0,!1),{update(e,t=!1){l.update(e,t),u.update(e,t)},dispose(){c.dispose(),l.object.dispose(),u.object.dispose()},metrics:{shadow:[J,J],cachedShadowBytes:J*J*4,cachedShadowDepthBytes:J*J*4,addedDraws:2,addedTriangles:l.object.geometry.index.count/3*l.object.count+u.object.geometry.index.count/3*u.object.count}}}var ht=`Africa Closing Italianno`,gt=`Thank you.`,Y=2048,X=768,Z=2.55,Q={width:140,height:52.5,depth:180,referenceFov:44,scale:.92,anchor:[.5,.17],pixels:[Y,X]},_t=[{name:`T cap`,duration:.22,pause:.1,start:[166,420],curves:[[137,401,120,372,140,351,29,1.3],[178,307,276,330,397,339,26,.75],[455,343,512,353,558,338,21,.75]]},{name:`T stem`,duration:.22,pause:.1,start:[452,350],curves:[[418,353,402,378,390,406,25,1.6],[366,463,347,520,317,570,26,1.7],[275,641,241,666,199,661,25,1.4],[159,657,142,634,146,581,16,1.1]]},{name:`hank`,duration:.7,pause:.2,start:[692,321],curves:[[701,286,669,280,635,293,21,1.3],[542,312,471,468,391,642,23,1.7],[426,577,492,498,531,489,12,.55],[550,483,525,532,502,579,27,1.6],[485,615,472,640,494,642,27,1.35],[522,643,570,596,606,549,13,.6],[637,503,674,477,701,492,21,.95],[673,480,634,507,601,556,24,1.2],[577,591,563,635,578,642,26,1.5],[609,643,672,571,703,509,15,.6],[715,487,727,486,735,489,22,1.1],[709,515,684,573,668,611,28,1.7],[651,646,668,652,697,634,27,1.3],[742,607,787,539,828,488,11,.55],[838,485,849,484,855,478,20,1.1],[819,533,795,589,770,646,27,1.7],[796,586,862,506,901,492,12,.55],[927,480,915,512,899,544,26,1.4],[877,586,859,627,873,640,28,1.7],[892,654,932,612,961,565,15,.8],[1003,510,1051,353,1131,305,8,.55],[1171,281,1217,281,1215,312,13,1.2],[1220,280,1170,280,1131,305,23,1.25],[1050,352,1001,519,947,641,27,1.7],[977,586,1035,508,1083,492,12,.55],[1106,483,1110,492,1104,507,22,1.2],[1081,483,1048,510,1017,545,18,.9],[1027,574,1034,626,1052,640,25,1.7],[1076,658,1121,611,1153,566,16,.8]]},{name:`y`,duration:.28,pause:.08,start:[1248,574],curves:[[1285,525,1320,491,1345,491,14,.65],[1363,486,1331,546,1312,585,28,1.7],[1295,622,1281,645,1306,642,30,1.3],[1350,637,1404,547,1428,510,13,.6],[1441,494,1454,490,1463,491,20,1.1],[1420,499,1406,608,1364,694,27,1.7],[1323,782,1244,851,1170,849,28,1.65],[1127,850,1101,821,1109,762,19,1.3]]},{name:`ou`,duration:.32,pause:.28,start:[1561,491],curves:[[1519,482,1467,553,1454,598,25,1.1],[1431,653,1467,654,1502,628,27,1.3],[1541,598,1582,533,1582,503,27,1.6],[1582,486,1570,485,1561,491,19,1.3],[1594,491,1556,568,1519,608,12,.55],[1559,615,1590,607,1631,565,14,.65],[1662,529,1685,493,1702,491,14,.65],[1717,485,1688,539,1667,583,28,1.7],[1647,622,1634,647,1660,642,27,1.35],[1706,631,1761,545,1785,493,13,.6],[1798,495,1812,489,1821,486,20,.8],[1784,512,1765,564,1749,602,27,1.7],[1730,643,1742,651,1769,637,27,1.3],[1801,622,1830,592,1852,566,14,.65]]},{name:`full stop`,duration:.05,pause:0,start:[1874,639],curves:[[1874,639,1874,639,1874,639,30,1]]}];function vt(e,t){let n=[],r=[],i=0;for(let a of _t){let o=[],s=[...a.start],c=0;for(let n of a.curves){let[r,i,a,l,u,d,f,p]=n,m=Math.hypot(r-s[0],i-s[1])+Math.hypot(a-r,l-i)+Math.hypot(u-a,d-l),h=Math.max(2,Math.ceil(m/1.2)),g=s[0],_=s[1];for(let n=0;n<=h;n++){let m=n/h,v=1-m,y=v*v*v*s[0]+3*v*v*m*r+3*v*m*m*a+m*m*m*u,b=v*v*v*s[1]+3*v*v*m*i+3*v*m*m*l+m*m*m*d;c+=Math.hypot(y-g,b-_)*p*(o.length<12?1.25:1),o.push({x:y+e,y:b+t,radius:f,distance:c}),g=y,_=b}s[0]=u,s[1]=d}let l=a.duration*Z/2.55,u=i,d=i+l;for(let e of o)e.time=c?u+e.distance/c*l:u+l*.5,r.push(e);n.push({name:a.name,start:u,end:d,points:o}),i=d+a.pause*Z/2.55}return{strokes:n,samples:r}}function yt(e,t){let n=e.getImageData(0,0,Y,X).data,r={left:Y,top:X,right:0,bottom:0},i=new Float32Array(Y*X).fill(1/0),a=Array.from({length:512},()=>[Y,X,0,0]);for(let e of t){let t=e.radius+1,n=Math.max(0,Math.floor(e.x-t)),r=Math.min(2047,Math.ceil(e.x+t)),a=Math.max(0,Math.floor(e.y-t)),o=Math.min(767,Math.ceil(e.y+t)),s=t*t;for(let t=a;t<=o;t++)for(let a=n;a<=r;a++){if((a+.5-e.x)**2+(t+.5-e.y)**2>s)continue;let n=t*Y+a;e.time<i[n]&&(i[n]=e.time)}}let o=0;for(let e=0;e<i.length;e++){if(n[e*4+3]){let t=e%Y,n=Math.floor(e/Y);r.left=Math.min(r.left,t),r.right=Math.max(r.right,t+1),r.top=Math.min(r.top,n),r.bottom=Math.max(r.bottom,n+1)}if(n[e*4+3]&&Number.isFinite(i[e])){let t=a[Math.min(511,Math.floor(i[e]/Z*512))],n=e%Y,r=Math.floor(e/Y);t[0]=Math.min(t[0],n),t[1]=Math.min(t[1],r),t[2]=Math.max(t[2],n+1),t[3]=Math.max(t[3],r+1)}n[e*4+3]&&!Number.isFinite(i[e])&&o++;let t=Math.min(65535,Math.round(i[e]/Z*65534));n[e*4]=t>>8,n[e*4+1]=t&255,n[e*4+2]=0}for(let e=1;e<a.length;e++){let t=a[e-1],n=a[e];n[0]=Math.min(n[0],t[0]),n[1]=Math.min(n[1],t[1]),n[2]=Math.max(n[2],t[2]),n[3]=Math.max(n[3],t[3])}let s=new k(n,Y,X);return s.flipY=!0,s.magFilter=R,s.minFilter=R,s.generateMipmaps=!1,s.needsUpdate=!0,{map:s,untraced:o,inkBounds:r,revealBounds:a}}async function bt(){let t=he(`world/plane-africa/fonts/Italianno-Regular.ttf`),r=new FontFace(ht,`url(${t})`,{weight:`400`,style:`normal`});await r.load(),document.fonts.add(r);let i=document.createElement(`canvas`);i.width=Y,i.height=X;let a=i.getContext(`2d`,{willReadFrequently:!0});a.font=`400 600px "${ht}"`,a.textAlign=`left`,a.textBaseline=`alphabetic`;let o=a.measureText(gt),s=(Y-o.actualBoundingBoxLeft-o.actualBoundingBoxRight)/2+o.actualBoundingBoxLeft,c=(X+o.actualBoundingBoxAscent-o.actualBoundingBoxDescent)/2;a.fillStyle=`#000000`,a.fillText(gt,s,c);let u=vt(s-120,c-650),{map:d,untraced:f,inkBounds:p,revealBounds:m}=yt(a,u.samples),h={inkMap:{value:d},writingProgress:{value:0},inkColor:{value:new z(`#151216`)}},g=new C({uniforms:h,transparent:!0,depthTest:!0,depthWrite:!1,toneMapped:!1,vertexShader:`varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`uniform sampler2D inkMap; uniform float writingProgress; uniform vec3 inkColor; varying vec2 vUv;
      void main(){
        vec4 ink=texture2D(inkMap,vUv);
        float arrival=(ink.r*65280.+ink.g*255.)/65534.;
        float alpha=ink.a*step(arrival,writingProgress);
        if(alpha<.001) discard;
        gl_FragColor=vec4(inkColor,alpha);
        #include <colorspace_fragment>
      }`}),_=new e(new l(Q.width,Q.height),g);_.name=gt,_.renderOrder=10,Object.assign(_.userData,{writingDuration:Z,writingProgress:0,writingTime:0,activeStroke:``,penDown:!1,penTip:{x:0,y:0},untracedInkPixels:f,inkBounds:p,inkRevealBounds:m,inkPixels:[Y,X],screenAnchor:Q.anchor,writingStrokes:u.strokes.map(({name:e,start:t,end:n})=>({name:e,start:t,end:n}))});let v=-1;return _.userData.setWritingTime=e=>{let t=n.clamp(e,0,Z);if(t===v)return;v=t,_.visible=t>0,g.opacity=+(t>0),h.writingProgress.value=t/Z,_.userData.writingTime=t,_.userData.writingProgress=t/Z,_.userData.revealedInkBounds=t>0?m[Math.min(511,Math.floor(t/Z*512))]:null;let r=null;for(let e of u.strokes)if(t>=e.start&&t<=e.end){r=e;break}if(_.userData.penDown=!!r&&t>0,_.userData.activeStroke=r?.name||``,r){let e=r.points[r.points.length-1];for(let n of r.points)if(n.time>=t){e=n;break}_.userData.penTip.x=e.x/Y,_.userData.penTip.y=e.y/X}},_.userData.setWritingTime(0),{object:_,disposeFont(){document.fonts.delete(r)}}}var xt=1.25;function St(e,t,r,i,{entranceRequired:a=!1}={}){let o=new m,s=new m,c=new m,l={travelTime:0,cloudTime:0},u=!1,d=!a,f=!1,p=null,h=0,g=0,_=null,v=null,y=null,b=.1,x=700,S={step:0,farewellTime:0,aircraftPathTime:0,aircraftHidden:!1,departureTime:0,departureFinished:!1,exitTime:null,textOpacity:0,writingTime:0,writingProgress:0,cameraStopped:!1,subjectOrbitTime:0,subjectOrbitRate:1,subjectOrbitStopped:!1,awaitingEntrance:!1,penDelay:xt};function C(){y&&=(y.near=b,y.far=x,y.updateProjectionMatrix(),null)}function w(e=g,t=!1){if(!f)return;let n=v===null?0:t?1:Math.max(0,e-v);Object.assign(W,{active:!0,step:S.step,departed:!1,written:S.writingProgress,writingStartedAt:_,writtenAt:v,sinceWritten:n,acknowledgementsReady:S.writingProgress===1&&n>=1})}function T(e){let r=t.userData.writingDuration||2.55;S.writingTime=n.clamp(e,0,r),S.writingProgress=S.writingTime/r,S.textOpacity=+(S.writingTime>0),t.userData.setWritingTime?t.userData.setWritingTime(S.writingTime):(t.visible=S.textOpacity>0,t.material.opacity=S.textOpacity)}function E(){p=_=v=null,S.farewellTime=0,T(0)}function D(e){e.getWorldDirection(o),t.position.copy(e.position).addScaledVector(o,Q.depth),t.quaternion.copy(e.quaternion),t.scale.setScalar(Q.scale*Math.tan(n.degToRad(e.fov/2))/Math.tan(n.degToRad(Q.referenceFov/2))),s.set(1,0,0).applyQuaternion(e.quaternion),c.set(0,1,0).applyQuaternion(e.quaternion);let r=Q.anchor,i=Q.depth*Math.tan(n.degToRad(e.fov/2))/e.zoom;t.position.addScaledVector(s,(r[0]*2-1)*i*e.aspect).addScaledVector(c,(1-r[1]*2)*i),t.userData.screenAnchor=r,t.userData.screenScale=Q.scale}return{state:S,releaseCamera:C,setActive(e){f!==!!e&&(f=!!e,f?w():Object.assign(W,{active:!1,step:0,departed:!1,written:0,writingStartedAt:null,writtenAt:null,sinceWritten:0,acknowledgementsReady:!1}))},reset(){C(),u=!1,d=!a,S.step=0,S.awaitingEntrance=!1,h=g=0,E(),i?.reset(),w(),e.visible=!0,r.object=e},setStep(e,t=h){let n=e>=1;n!==u&&(u=n,S.step=Number(n),E(),u&&d&&(p=t),S.awaitingEntrance=u&&!d,w())},setEntranceReady(e,t=h){d=!!e,u&&d&&p===null&&(p=t),S.awaitingEntrance=u&&!d},update(n,a,o,s,c=a){h=a,g=c;let f=o?.camera;if(f&&[`planeAfrica`,`planeAfricaConclusions`].includes(o.shot)?(y!==f&&(C(),y=f,b=f.userData.worldNear??f.near,x=f.userData.worldFar??f.far),(f.near!==20||f.far!==5e5)&&(f.near=20,f.far=pe,f.updateProjectionMatrix())):f&&C(),l.travelTime=l.cloudTime=a,S.aircraftPathTime=o?.shotTime??a,S.subjectOrbitTime=o?.motionTiming?.subjectOrbitTime??i?.orbitTime??a,S.subjectOrbitRate=o?.motionTiming?.subjectOrbitRate??1,e.visible=!0,r.object=e,f&&D(f),!u||!d)return T(0),w(c),l;p===null&&(p=a);let m=Math.max(0,a-p),E=t.userData.writingDuration||2.55;return S.farewellTime=m,_===null&&(_=s?c:c-m+xt),T(s?E:m-xt),S.writingProgress===1&&v===null&&(v=s?c:_+E),w(c,s),l}}}var Ct=80,$=12,wt=330,Tt=4.5,Et=Math.hypot(-20-le.x,-le.z)*de,Dt=wt/Et;function Ot(t){let r=new F,i=2106,a=new Float32Array(i*3),o=new Float32Array(i*3),c=new Float32Array(i*2),l=new Float32Array(i),d=[];for(let e=0;e<2;e++)for(let t=0;t<=Ct;t++)for(let n=0;n<=$;n++){let r=(e*81+t)*13+n;if(c.set([t/Ct,n/$],r*2),l[r]=e,t<Ct&&n<$){let e=r+$+1;d.push(r,r+1,e,r+1,e+1,e)}}r.setAttribute(`position`,new O(a,3).setUsage(u)),r.setAttribute(`normal`,new O(o,3).setUsage(u)),r.setAttribute(`wakeUv`,new O(c,2)),r.setAttribute(`wakeSeed`,new O(l,1)),r.setIndex(d);let f={wakeTime:{value:0},wakeStrength:{value:1},wakeLifetime:{value:Dt},wakeEye:{value:new m},wakeSun:{value:G}},p=new C({uniforms:f,transparent:!0,depthWrite:!1,depthTest:!0,toneMapped:!1,vertexShader:`attribute vec2 wakeUv; attribute float wakeSeed;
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
      }`}),h=new e(r,p);h.name=`Sunlit engine condensation wakes`,h.frustumCulled=!1,h.renderOrder=6;let g=new s,_=new s,v=new N,y=new N,b=new m(0,1,0),x=new m(We.east,0,We.south).applyQuaternion(ce),S=new m,w=new m,T=new m,E=new m,D=new m,k=new m,A=new Float32Array(13),j=new Float32Array(13);for(let e=0;e<=$;e++)A[e]=Math.cos(e/$*Math.PI*2),j[e]=Math.sin(e/$*Math.PI*2);let M={draws:1,triangles:3840,textureBytes:0,maximumLengthMetres:wt,formationGapMetres:Tt,lifetimeSeconds:Dt,nozzleWidthMetres:2.1,nozzleHeightMetres:.945,maximumWidthMetres:22.93212,maximumHeightMetres:18.345696,independentEngineSeeds:!0,proceduralDensityOctaves:3,worldWindMetresPerSecond:x.toArray(),historicalEmission:!0,dissipateAfterClearanceSeconds:.9};return h.userData.contrails=M,{object:h,metrics:M,update(e,i,s=!1,c){let l=c?.exitTime==null?0:Math.max(0,c.departureTime-c.exitTime);if(f.wakeStrength.value=1-n.smoothstep(l,0,.9),h.visible=f.wakeStrength.value>0&&(t.visible||c?.exitTime!=null),!i||!h.visible)return;t.updateWorldMatrix(!0,!1);let u=s?0:c?.aircraftPathTime??e;oe(u,g),g.updateMatrix(),v.copy(g.matrix).invert().premultiply(t.matrixWorld),f.wakeEye.value.copy(i.position);let d=s?0:e;f.wakeTime.value=d;for(let e=0;e<=Ct;e++){let t=e/Ct,r=t*Dt,i=r+Tt/Et,s=d-r;_.position.copy(g.position).sub(le).applyAxisAngle(b,-i*de).add(le),_.rotation.set(-.032+Math.sin((u-i)/29)*.004,g.rotation.y-i*de,.016,`YXZ`),_.scale.copy(g.scale),_.updateMatrix(),y.multiplyMatrices(v,_.matrix),S.set(1,0,0).transformDirection(y),w.set(0,0,1).transformDirection(y),T.crossVectors(w,S).normalize();for(let i=0;i<2;i++){let c=1.05+4.85*t**.6,l=.45+.35*n.smoothstep(t,.08,.42),u=n.smoothstep(t,.005,.1),d=1+u*(Math.sin(s*2.7+r*.95+i*2.3)*.42+Math.sin(s*6.3-r*.63+i*3.7)*.16);E.set(.9,-1.53,i?-5.465:4.885).applyMatrix4(y).addScaledVector(x,r),E.addScaledVector(w,(Math.sin(s*1.6+r*1.4+i*2.2)*5.2+Math.sin(s*3.9-r*.8+i*4.1)*1.4)*u),E.y+=(Math.cos(s*1.25-r*1.05+i*1.8)*2.8+Math.sin(s*2.8+r*.7+i*3.1)*.9)*u-t*t*1.8;for(let t=0;t<=$;t++){let n=A[t],f=j[t],p=t/$*Math.PI*2,m=1+u*(Math.sin(p*2+s*2.1+r*.9+i*2.7)*.14+Math.cos(p*3-s*1.3+r*.7+i*1.9)*.09);D.copy(w).multiplyScalar(n).addScaledVector(T,f/l).normalize(),k.copy(E).addScaledVector(w,n*c*d*m).addScaledVector(T,f*c*d*m*l);let h=((i*81+e)*13+t)*3;k.toArray(a,h),D.toArray(o,h)}}}r.attributes.position.needsUpdate=!0,r.attributes.normal.needsUpdate=!0}}}function kt(){let e=0,t=0;return{get rate(){return 1},get time(){return e},get orbitTime(){return t},get orbitRate(){return 1},snapshot(){return{time:e,orbitTime:t,rate:1,orbitRate:1}},projectedAdvance(e){return Math.max(0,e)},motionTiming(e={},n=0,r){return e.timeRate=e.subjectOrbitRate=1,e.subjectOrbitTime=(r?.orbitTime??t)+Math.max(0,n),e},advance(n){if(!Number.isFinite(n)||n<0)throw RangeError(`Flight pace delta must be finite and nonnegative`);return e+=n,t+=n,n},syncOrbit(e){t=e},reset(){e=t=0}}}function At(){let t=new F,n=[],r=[],i=[],a=[[-6100,3100,-10100,480],[-8500,2700,-14800,670],[3300,2800,-17300,410]],o=new m(-.6973,-.0606,-.7142).normalize(),s=new m(.715,0,-.699),c=new m,l=new m;for(let[e,t,u,d]of a){let a=n.length/3;c.set(e,t,u);for(let e of[0,1])for(let t of[-1,1])l.copy(c).addScaledVector(o,e*12e3).addScaledVector(s,d*t*(1+e*1.1)),n.push(...l),r.push(e,t);i.push(a,a+2,a+1,a+1,a+2,a+3)}t.setAttribute(`position`,new _(n,3)),t.setAttribute(`uv`,new _(r,2)),t.setIndex(i);let u={value:0},d=new C({uniforms:{shaftTime:u},transparent:!0,depthTest:!0,depthWrite:!1,side:2,toneMapped:!1,blending:2,vertexShader:`varying vec2 beam;void main(){beam=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 beam;uniform float shaftTime;
      void main(){
        float edge=pow(max(0.,1.-beam.y*beam.y),3.);
        float lengthFade=smoothstep(0.,.15,beam.x)*(1.-smoothstep(.4,1.,beam.x));
        float breath=.85+.15*sin(shaftTime/31.+beam.x*4.);
        gl_FragColor=vec4(1.,.72,.43,edge*lengthFade*breath*.065);
      }`}),f=new e(t,d);return f.name=`Warm shafts through mountain cloud gaps`,f.renderOrder=4,f.userData.shafts={draws:1,triangles:6,textureBytes:0},{object:f,update(e){u.value=e}}}var jt=e=>he(`world/plane-africa/${e}`);async function Mt({renderer:e,scheduler:t,signal:n,onProgress:r}){let i=new S,a=[],o=new Set;i.name=`Passenger flight over East Africa`;let s={object:null},l=!1,u=!1,d=null,f=!1,p,m,h,g,_,v,y,b,x=kt({subjectOrbit:se.motion.subjectOrbit,framing:se}),C=x.motionTiming();i.userData.cameraMotion=C;let w=He(),E={progress:0,sunDirection:[0,0,0]};i.userData.evening=E;let D,O,k;async function A(e){let t=await fetch(e,{signal:n});if(!t.ok)throw Error(`Flight asset ${e}: ${t.status}`);return t.arrayBuffer()}async function j(r,i=!0,s=!1){let l=await A(s?he(`models/plane-africa/${r}`):jt(r));ie(n);let u=await createImageBitmap(new Blob([l]),{imageOrientation:s?`none`:`flipY`,premultiplyAlpha:`none`,colorSpaceConversion:`none`});o.add(u),ie(n);let d=e.capabilities.maxTextureSize,f=Math.min(1,d/u.width,d/u.height);if(f<1){let e=await createImageBitmap(u,{resizeWidth:Math.max(1,Math.floor(u.width*f)),resizeHeight:Math.max(1,Math.floor(u.height*f)),resizeQuality:`high`,imageOrientation:`none`,premultiplyAlpha:`none`,colorSpaceConversion:`none`});o.add(e),o.delete(u),u.close(),u=e,ie(n)}return t.run(`Decode ${r}`,()=>{let t=new T(u);return t.flipY=!1,t.colorSpace=i?c:``,t.anisotropy=e.capabilities.getMaxAnisotropy(),t.needsUpdate=!0,a.push(t),t})}function M(){if(l)return;l=!0;let e=new Set;i.traverse(t=>{for(let n of t.material?[].concat(t.material):[]){_&&n.envMap===_.texture&&(n.envMap=null);for(let t of Object.values(n))t?.isTexture&&e.add(t);for(let t of Object.values(n.uniforms||{}))t.value?.isTexture&&e.add(t.value)}});for(let t of e)t.image?.close&&o.add(t.image);b?.releaseCamera(),b?.setActive(!1),y?.disposeFont(),v?.dispose(),k?.dispose(),m?.dispose?.(),_?.dispose(),re(i),a.forEach(t=>{e.has(t)||t.dispose()}),o.forEach(e=>e.close()),i.clear()}try{let a=await A(he(`models/plane-africa/a320.glb`)),o=await new me().parseAsync(a,``);g=new S,g.name=`Airbus A320 by amvlab`,g.add(o.scene),i.add(g),ie(n),oe(0,g);let c=await j(`a320-dswb-livery.webp`,!0,!0);r(.15,`Passenger jet ready`),p=await Oe({texture:j,scheduler:t,signal:n}),fe(p.object),i.add(p.object),i.userData.landscape=p.object.userData.landscape,m=await $e({texture:j,scheduler:t,heightAt:p.heightAt,sunDirection:w.sun.value}),fe(m.object),i.add(m.object),k=rt({renderer:e,clouds:m}),i.userData.cloudRenderPass=k.metrics,O=At(),fe(O.object),i.add(O.object),h=at(w,p),i.add(h.object),r(.75,`Measured mountain and cloud volumes ready`),_=await t.run(`Filter warm sky reflections`,()=>ot(e));let l=await j(`a320-surface.webp`,!1,!0);v=await t.run(`Bake aircraft self-shadow`,()=>mt({jet:g,renderer:e,livery:c,surface:l,environment:_,evening:w})),i.userData.aircraftFinish=v.metrics,D=Ot(g),i.add(D.object),i.userData.contrails=D.metrics,y=await bt(),i.add(y.object),b=St(g,y.object,s,x,{entranceRequired:!0}),i.userData.closing=b.state,r(1,`Africa closing ready`);function T(e,t,n){!u&&d===null&&(d=t-e);let r=u?0:Math.max(0,t-d),a=u?0:n?.shotTime??r;w.update(a),E.progress=w.progress.value,w.sun.value.toArray(E.sunDirection),b.setActive(f&&n?.shot===`planeAfrica`),oe(a,g),b.setEntranceReady(u||!n?.moving,r),b.update(e,r,n,u,t),v.update(r,u),D.update(r,n?.camera,u,b.state),p.update(a,n?.camera),m.update(a,n?.camera,u,{time:r,departureSeconds:0,departing:!1}),O.update(a),h.update(n?.camera,a),i.userData.flightTime=r,i.userData.flightPathTime=a,i.userData.worldMotionRate=x.rate}return{id:`planeAfrica`,object:i,atmosphericSky:!0,depthCues:!1,anchors:{},subjects:{africaClosing:s},cameraClipping:{near:20,far:pe},warmup:[{shot:`planeAfrica`,step:0},{shot:`planeAfrica`,step:1}],setStep(e){let t=e.shot??e.station,n=t===`planeAfrica`||t===`planeAfricaConclusions`;n&&!f&&(d=null,b.reset()),f=n,u=!!e.reduced,n||b.releaseCamera(),b.setActive(t===`planeAfrica`&&!e.preparing),b.setStep(t===`planeAfrica`?Math.min(1,e.step||0):0)},cameraAdvance(e,t){if(!t.moving){let t=x.advance(e);return x.motionTiming(C),t}return x.advance(e),x.syncOrbit(t.shotTime+e),x.motionTiming(C),C.timeRate=C.subjectOrbitRate=1,C.subjectOrbitTime=t.shotTime+e,e},cameraMotionTiming:C,get cameraRate(){return x.rate},prepare:k.prepare,resize:k.resize,renderBefore(e,t){k.renderBefore(t)},update:T,dispose:M}}catch(e){throw M(),e}}export{Mt as default};