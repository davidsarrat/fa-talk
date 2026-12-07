import{At as e,Or as t,T as n,W as r,Y as i,Zn as a,p as o,x as s}from"./talk40-pace-C84E1diZ.js";import{t as c}from"./traffic-Dbjpwrgs.js";var l=c.replace(`void main(){`,`uniform float reveal;void main(){`).replace(`gl_FragColor=vec4(light,alpha);`,`alpha*=1.-smoothstep(reveal-.018,reveal,along);gl_FragColor=vec4(light,alpha);`),u=`
uniform vec3 a,b,c,d;
uniform float radius;
uniform float distances[25];
varying float along;
varying vec3 normalView;
varying vec3 view;
void main(){
  along=uv.x;
  float t=1.;
  for(int i=0;i<24;i++){
    if(along>=distances[i] && along<=distances[i+1]){
      t=(float(i)+(along-distances[i])/max(.00001,distances[i+1]-distances[i]))/24.;
      break;
    }
  }
  float v=1.-t;
  vec3 centre=v*v*v*a+3.*v*v*t*b+3.*v*t*t*c+t*t*t*d;
  vec3 tangent=normalize(3.*v*v*(b-a)+6.*v*t*(c-b)+3.*t*t*(d-c));
  vec3 side=normalize(cross(tangent,vec3(0.,0.,1.)));
  vec3 up=cross(side,tangent);
  vec3 ring=side*position.y+up*position.z;
  vec4 p=modelViewMatrix*vec4(centre+radius*ring,1.);
  normalView=normalize(normalMatrix*ring);view=-p.xyz;
  gl_Position=projectionMatrix*p;
}`;function d(c,d,f){let p=new i;p.name=d,c.add(p);let m=new t,h=new t,g=new t,_=new t,v=new n(m,h,g,_),y=new Float32Array(25),b=new t,x=new t,S={a:{value:m},b:{value:h},c:{value:g},d:{value:_},distances:{value:y},color:{value:new s(f)},progress:{value:0},pulseActive:{value:0},steady:{value:.32},direction:{value:1},opacity:{value:0},reveal:{value:0}},C=new o,w=[],T=[],E=[];for(let e=0;e<=64;e++)for(let t=0;t<=8;t++){let n=t/8*Math.PI*2;if(w.push(e/64,Math.cos(n),Math.sin(n)),T.push(e/64,t/8),e<64&&t<8){let n=e*9+t;E.push(n,n+8+1,n+1,n+1,n+8+1,n+8+2)}}C.setAttribute(`position`,new r(w,3)),C.setAttribute(`uv`,new r(T,2)),C.setIndex(E);let D=[];for(let t=0;t<2;t++){let n=new a({uniforms:{...S,radius:{value:t?.58:.17},aura:{value:t}},vertexShader:u,fragmentShader:l,transparent:!0,depthWrite:!1,depthTest:!0,blending:2,toneMapped:!1}),r=new e(C,n);r.name=`${d} ${t?`halo`:`core`}`,r.frustumCulled=!1,r.renderOrder=8,p.add(r),D.push(n)}function O(e,t,n,r){p.visible=e>1e-4&&t>1e-4,S.reveal.value=e>=.9999?1.02:e,S.opacity.value=t;let i=(n%3.2+3.2)%3.2;if(S.progress.value=Math.min(1,i/2.2),S.pulseActive.value=!r&&e>=.9999&&i<2.2?.7:0,!p.visible)return;x.copy(m),y[0]=0;for(let e=1;e<=24;e++)v.getPoint(e/24,b),y[e]=y[e-1]+b.distanceTo(x),x.copy(b);let a=y[24];for(let e=1;e<=24;e++)y[e]/=Math.max(1e-4,a)}function k(){p.removeFromParent(),C.dispose();for(let e of D)e.dispose()}return{object:p,a:m,b:h,c:g,d:_,update:O,dispose:k}}export{d as t};