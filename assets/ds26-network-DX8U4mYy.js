import{t as e}from"./state-DgYyDAVJ.js";import{$n as t,Ar as n,C as r,D as i,K as a,Lr as o,Mt as s,Nt as c,Z as l,_r as u,br as d,cr as f,ct as p,f as m,ht as h,it as g,jr as _,jt as v,kr as y,kt as b,m as x,qn as S,r as C,rt as ee,z as w}from"./resources-DgLDWBHA.js";import{i as T,r as E}from"./three.module-BDqiPpMI.js";import{h as te,m as ne}from"./renderer-DVNUSGFw.js";import{t as D}from"./BufferGeometryUtils-zrUKymkC.js";import{v as re}from"./models-CBGEpaWR.js";import{a as ie,n as O,r as k,t as A}from"./traffic-B8MeiycY.js";import{n as j,t as M}from"./platform-C4KNbURc.js";import{t as N}from"./silhouette-0aPDJQQV.js";function ae(e){if(e.parts?.rack&&e.parts?.data)return{partitionData:!1,source:`vendor`};let t=e.object.getObjectByName(`supernode-rack-and-local-data`);if(!t)throw Error(`Cannot partition SuperNode: expected combined assembly is absent`);if(t.userData.worldDataPartition)return t.userData.worldDataPartition;let n=[],r=0,i=0,a=0,o=[1/0,1/0,1/0,-1/0,-1/0,-1/0];t.traverse(e=>{if(!e.isMesh)return;let t=e.geometry,s=t.getAttribute(`position`);if(t.index||!s||s.count%3||!e.matrix.equals(new v))throw Error(`Cannot partition SuperNode: expected baked, nonindexed triangles`);let c=new Float32Array(s.count);for(let e=0;e<s.count;e+=3){let t=0;for(let n=e;n<e+3;n++){let e=s.getX(n),r=s.getY(n),i=s.getZ(n);if(!Number.isFinite(e+r+i))throw Error(`Cannot partition SuperNode: nonfinite vertex`);o[0]=Math.min(o[0],e),o[1]=Math.min(o[1],r),o[2]=Math.min(o[2],i),o[3]=Math.max(o[3],e),o[4]=Math.max(o[4],r),o[5]=Math.max(o[5],i),e>.375&&r<1.52&&i>-.04&&t++}t===3?(c[e]=c[e+1]=c[e+2]=1,i++):t&&a++,r++}n.push({geometry:t,ids:c})});let s=[-1.0035,.065,-.899460435,1.041,3.082,.7945];if(r!==34704||i<8320||i>8420||a!==26||o.some((e,t)=>Math.abs(e-s[t])>1e-4))throw Error(`SuperNode partition requires review: ${r} triangles, ${i} data, ${a} boundary`);for(let{geometry:e,ids:t}of n)e.setAttribute(`worldDataPart`,new x(t,1));let c={partitionData:!0,source:`host triangle IDs`,triangles:r,dataTriangles:i,mixedTriangles:a};return t.userData.worldDataPartition=c,c}function P(e,t,n=24){let r=[];for(let i=0;i<n;i++)r.push(new S(e,t,n===8?9:3,1,(n-1-i)*Math.PI*2/n+.028,Math.PI*2/n-.056));let i=D(r,!1);i.rotateX(-Math.PI/2);for(let e of r)e.dispose();return i}function oe(e,n,i,a,o=0,l=0,u=24){let d=P(n,i,u),f=new s(d.clone(),new c({color:a,transparent:!0,opacity:.12,depthTest:!0,depthWrite:!1,toneMapped:!1})),p=n-.16,m=i+.16,h=new s(P(p,m,u),new t({transparent:!0,depthTest:!0,depthWrite:!1,blending:2,toneMapped:!1,uniforms:{color:{value:new r(a)},inner:{value:p},outer:{value:m}},vertexShader:`varying vec2 ringPoint; void main(){ringPoint=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform vec3 color;uniform float inner;uniform float outer;varying vec2 ringPoint;void main(){float r=length(ringPoint);float alpha=smoothstep(inner,inner+.16,r)*(1.-smoothstep(outer-.16,outer,r))*.36;gl_FragColor=vec4(color,alpha);
#include <colorspace_fragment>
}`})),g=new s(d,new c({color:new r(a).lerp(new r(16777215),.35),transparent:!0,opacity:1,depthTest:!0,depthWrite:!1,toneMapped:!1}));f.name=n<4?`Training ring base`:`Round ring base`,h.name=n<4?`Training ring halo`:`Round ring halo`,g.name=n<4?`Training ring core`:`Round ring core`;for(let t of[f,h,g])t.position.set(o,.26,l),e.add(t);return{base:f,halo:h,core:g,count:u,indicesPerDash:u===8?54:18}}function se(e,t,n){e.base.visible=e.halo.visible=e.core.visible=t;let r=Math.floor(b.clamp(n,0,1)*e.count)*e.indicesPerDash;e.core.geometry.setDrawRange(0,r),e.halo.geometry.setDrawRange(0,r)}function*ce(e,a){let o=new l;o.name=`Flower · six-node server constellation`,o.position.set(-82,0,0),e.add(o);let c=[],d=[],f=[],p=[];try{let e=!1,l=new r(j.global),h=new r(j.training),g=new r(9345448);function _(t,r,i=!1){let s=re(i?`superlink`:`supernode`);if(!i){e=ae(s).partitionData||e;let t=s.object.getObjectByName(`Training progress`);t&&(t.visible=!1)}let l=new m().setFromObject(s.parts?.rack||s.object),u=new n((l.min.x+l.max.x)*.5,l.max.y,(l.min.z+l.max.z)*.5),d=(i?8.3:5.8)/s.size.h,h=i?6:4.6;return s.object.scale.setScalar(d),s.object.position.set(t,.2,r),s.object.updateMatrix(),o.add(s.object),c.push(s),p.push(a(o,{radius:h,x:t,z:r,topY:.2})),i||f.push(oe(o,3.71,3.99,j.training,t,r)),{label:s.anchors.label.clone().applyMatrix4(s.object.matrix),data:new n(t+2.45,1.6,r+.1),beam:s.anchors.port.clone().applyMatrix4(s.object.matrix),top:u.applyMatrix4(s.object.matrix)}}for(let e=0;e<6;e++){yield`Flower site`;let t=Math.PI/6+e*Math.PI/3;d.push(_(Math.sin(t)*21,Math.cos(t)*21))}yield`Flower coordinator`;let v=_(0,0,!0),y=oe(o,5.14,5.47,j.global,0,0,8),x=[];for(let e=0;e<6;e++){yield`Flower connection`;let n=v.top.clone(),a=d[e].top.clone(),c=n.clone(),l=a.clone();c.y=l.y=Math.max(n.y,a.y)+3.2;let f=new i(n,c,l,a),p={color:{value:new r(j.global)},progress:{value:.5},pulseActive:{value:0},steady:{value:0},direction:{value:1},opacity:{value:1}};function m(e){return new t({transparent:!0,depthWrite:!1,depthTest:!0,blending:2,toneMapped:!1,uniforms:{...p,aura:{value:+!!e}},vertexShader:O,fragmentShader:A})}let h=new s(new u(f,56,.24,6,!1),m(!1)),g=new s(new u(f,56,.84,6,!1),m(!0));o.add(h,g),h.userData.route={start:n,controlStart:c,controlEnd:l,end:a},x.push({curve:f,uniforms:p,tube:h,aura:g,phase:e/6,duration:f.getLength()/10})}yield`Flower model glyphs`;let S=te(o,x.length,{name:`Flower round message lights`}),C=new n;function ee(){S.clear(),S.object.visible=!1;for(let e=0;e<x.length;e++){let t=x[e],n=t.uniforms;!t.tube.visible||n.pulseActive.value*n.opacity.value<=.001||(t.curve.getPointAt(n.progress.value,C),S.set(e,C,.24,n.color.value,n.pulseActive.value*n.opacity.value),S.object.visible=!0)}S.commit()}let w=x.reduce((e,t)=>Math.max(e,t.duration),0),T=.3,E=w*2+T+.75;o.userData.motion={worldUnitsPerSecond:10,roundSeconds:E,rounds:8};let ne=k(),D=k(2.8),M=ie(ne,D,j.global);M.name=`Global model · shared lattice glyph`,M.position.set(0,12.4,0),M.scale.setScalar(2.8),o.add(M);let N=d.map((e,t)=>{let n=ie(ne,D,j.training);return n.name=`Local model ${t+1}`,n.position.copy(e.top),n.position.y+=2.2,n.scale.setScalar(1.6),o.add(n),n}),P={sites:d.map(e=>({label:e.label,data:e.data,top:e.top})),central:v.top,roundBase:new n(0,-3.2,5.8),round:1,phase:`overview`,done:!1},ce={objects:[],color:new r(j.global)},F=[],le=[c[6].object],I=c.slice(0,6).map(e=>e.object),L=c.slice(0,6).map(e=>e.parts?.rack||e.object),R=c.slice(0,6).map(e=>e.parts?.data).filter(Boolean),ue=[{objects:le,color:j.global}],de=[{objects:L,color:j.highlight,partitionData:e,dataPart:0}],z=[{objects:L,color:j.highlight,partitionData:e},{objects:R,color:j.data}],B=[`send`,`train`,`return`,`merge`],V=F,H=0,U=0,W=0,G=!0,K=0,q=!1;function J(e){H!==e&&(G=!0),H=Math.min(e,6),ce.objects=H===1||H===6?le:H===2||H===4?I:F,V=H===1||H===6?ue:H===2?z:H===4?de:F,ce.color.set(H===2||H===4?j.highlight:j.global),fe(W,!0,!0)}function fe(e,t=!1,n=!1){let r=Math.max(0,Math.min(1,e-W)),i=Math.min(.05,r);W=e,G&&=(U=e,!1),t||(K+=r),n||(o.rotation.y=t?0:Math.sin(K*Math.PI/24)*Math.PI/9);let a=Math.max(0,e-U),s=H===6,u=H===1,d=s?t&&!n?8:Math.min(8,Math.floor(a/E)):0,p=s&&d===8,m=s&&!p?a-d*E:0,_=!s||p?-1:m<w?0:m<w+T?1:m<w*2+T?2:3,v=H===3||s&&_===0,S=H===4||s&&_===1,C=H===5||s&&_===2,te=s&&_===3;for(let n=0;n<f.length;n++){let r=t?.72+n*.035:s?b.clamp(m/E-n*.01,0,1):(a/3+n*.09)%1;se(f[n],S||s&&!p,r),c[n].setActivity(S?1:v||C||u?.42:.12),c[n].setTraining(0),c[n].update(t?0:i,t?1.5:e),N[n].visible=H>=4,N[n].rotation.set(.18,t?.4:e*.35+n*.25,.12)}for(let i of x){let o=i.uniforms;i.tube.visible=i.aura.visible=H>0;let c=t?.45:(a/i.duration+i.phase)%1,d=C,f=v||C;if(u)d=!1,f=!1;else if(s&&f){let e=v?m:m-w-T;c=b.clamp(e/i.duration,0,1),f=e<i.duration}o.pulseActive.value=+!!f,o.steady.value=u?t?.7:.7+Math.sin(e*1.3)*.045:0,f&&(o.progress.value=d?1-c:c,o.direction.value=d?-1:1),o.color.value.lerp(f||u?C?h:l:g,t&&!n?1:1-Math.exp(-r*10)),o.opacity.value=H===0?0:u&&(!t||n)?b.clamp(a/.3,0,1):S?.65:p?.5:1}ee(),c[6].setActivity(v||te||u?1:.22),c[6].setCore(.6),c[6].update(t?0:i,t?1.5:e),se(y,s,d/8),o.userData.completedRounds=P.completedRounds=d,o.userData.round=P.round=s?Math.min(8,d+1):1,P.phase=H===0?`overview`:p?`done`:s?B[_]:u?`orchestrate`:v?`send`:S?`train`:C?`return`:`explain`,P.done=p,M.visible=H===3||H>=5,M.rotation.set(.18,t||p?.4:e*.2,.12),M.scale.setScalar(2.8*(1+d*.0375)),M.userData.luminous.intensity.value=1+d*.1+(te?.25:0)}function Y(e){for(let t of c)t.prepare(e)}function X(){if(!q){q=!0,S.dispose();for(let e of c)e.dispose()}}J(0);let pe={central:le,nodes:I,racks:L,data:R,all:c.map(e=>e.object)},me={units:c,nodes:d,central:v,links:x,platforms:p,globalModel:M,localModels:N,rings:f,centralRing:y,partitionData:e,syncMessageGlow:ee};function he(e){W=e}return{group:o,anchors:P,highlights:pe,riskParts:me,outlineSelection:ce,get outlineGroups(){return V},setStep:J,update:fe,resync:he,prepare:Y,dispose:X}}catch(e){for(let e of c)e.object.removeFromParent(),e.dispose();for(let e of p)e.removeFromParent();throw C(o),o.removeFromParent(),e}}async function F(e,t=M(),n=async(e,t)=>t()){let r=ce(e,t);try{let e=r.next();for(;!e.done;)e=await n(e.value,()=>r.next());return e.value}catch(e){r.throw(e)}finally{r.return()}}F.constructionSteps=14;var le=b.clamp,I=e=>{let t=le(e,0,1);return t*t*(3-2*t)},L=`#FF4D5E`,R=1,ue=1.6;function de(e,{palette:a=j}={}){let o=e.riskParts;if(!o)throw Error(`Flower risk requires the constellation riskParts handles`);let c=new l;c.name=`Flower · two patient-data risks`,c.visible=!1,e.group.add(c);let d=new Set,f=new Set,p=e=>(d.add(e),e),m=e=>(f.add(e),e),h=a.data||j.data,g=a.training||j.training,_=new r(L),v=new r(g),y=o.links[R].tube.userData.route,b=new i(y.start.clone(),y.controlStart.clone(),y.controlEnd.clone(),y.end.clone());b.v1.y-=1.3,b.v2.y-=1.3;let x=new n(-3.7,7.8,2.7),S={color:{value:new r(L)},progress:{value:.5},pulse:{value:0},direction:{value:1},opacity:{value:1}};function C(e){return m(new t({transparent:!0,depthWrite:!1,depthTest:!0,blending:2,toneMapped:!1,uniforms:{...S,halo:{value:+!!e}},vertexShader:`varying float along;varying vec3 n;varying vec3 v;void main(){along=uv.x;vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=-p.xyz;gl_Position=projectionMatrix*p;}`,fragmentShader:ne+`uniform vec3 color;uniform float progress;uniform float pulse;uniform float direction;uniform float opacity;uniform float halo;varying float along;varying vec3 n;varying vec3 v;void main(){float delta=(progress-along)*direction;float head=exp(-pow((along-progress)/.068,2.));float tail=step(0.,delta)*(1.-smoothstep(0.,.19,delta));float light=max(head,tail*.65)*pulse;float soft=pow(abs(dot(normalize(n),normalize(v))),1.7);float a=mix(.28+.72*light,(.1+.35*light)*soft,halo)*opacity;gl_FragColor=vec4(messageTint(color,head*pulse),a);
#include <colorspace_fragment>
}`}))}let ee=new s(p(new u(b,64,.19,7,!1)),C(!1)),w=new s(p(new u(b,64,.65,7,!1)),C(!0));ee.name=`Risk connection · red light tube`,w.name=`Risk connection · soft aura`,c.add(ee,w);let T=te(c,1,{name:`Flower risk message light`}),E=new n,D=[],re=[],ie=new Map,O=[];function k(e){D.push({target:e,visible:e.visible})}for(let e=0;e<7;e++)if(k(o.units[e].object),k(o.platforms[e]),e!==R&&e!==6)for(let t of[o.units[e].object,o.platforms[e]])t.traverse(e=>{if(!e.isMesh||!e.material)return;let t=e.material;function n(e){let t=ie.get(e);if(!t){let n=e.clone();n.onBeforeCompile=e.onBeforeCompile,n.customProgramCacheKey=e.customProgramCacheKey,n.transparent=!0,n.depthWrite=!1,t={copy:n,opacity:e.opacity},ie.set(e,t),f.add(n)}return t.copy}re.push({child:e,original:t,replacement:Array.isArray(t)?t.map(n):n(t)})});let A=[];for(let e=0;e<o.links.length;e++){let t=o.links[e];A.push({link:t,opacity:t.uniforms.opacity.value,tubeVisible:t.tube.visible,auraVisible:t.aura.visible}),k(t.tube),k(t.aura)}let M=[o.centralRing.base,o.centralRing.halo,o.centralRing.core,o.globalModel,...o.localModels];for(let e of o.rings)M.push(e.base,e.halo,e.core);for(let e of M)k(e),O.push({target:e,visible:!1,scale:e.scale.clone()});let N=Array.from(ie.values()),ae=[],P=[{objects:[o.units[6].object],color:L}],oe=o.units[R].parts?.rack||o.units[R].object,se=o.units[R].parts?.data,ce=[{objects:[o.units[6].object,oe],color:L,partitionData:o.partitionData}],F=[{objects:[oe],color:L,partitionData:o.partitionData,dataPart:0}];se?F.push({objects:[se],color:h}):F.push({objects:[oe],color:h,partitionData:o.partitionData,dataPart:1});let de={central:o.central.top.clone(),node:o.nodes[R].top.clone(),reconstruction:x},z={active:!1,step:0,phase:`closeup`,fade:0,code:!1,records:0,update:!1},B=!1,V=!1,H=0,U=0,W=0,G=0,K=!1,q=ae;function J(t,n,r=!1){let i=le(Math.floor(t||0),0,2),a=!!n;if(a&&!B){for(let e of D)e.visible=e.target.visible;for(let e of A)e.opacity=e.link.uniforms.opacity.value,e.tubeVisible=e.link.tube.visible,e.auraVisible=e.link.aura.visible;for(let e of re)e.child.material=e.replacement;for(let e of O)e.visible=e.target.visible,e.scale.copy(e.target.scale);G=e.group.rotation.y,W=+!!r;for(let e=0;e<7;e++)o.units[e].object.visible=!0,o.platforms[e].visible=!0;U=0}else if(!a&&B){for(let e of re)e.child.material=e.original;for(let e of O)e.target.scale.copy(e.scale);for(let e of D)e.target.visible=e.visible;for(let e of A)e.link.uniforms.opacity.value=e.opacity;o.syncMessageGlow(),e.group.rotation.y=G}V=!1,H!==i&&(U=0),B=a,H=i,c.visible=B,q=B?H===0?ce:H===1?F:P:ae,z.active=B,z.step=H,z.leaving=V,Y(0,0,r)}function fe(e=!1){if(B){if(e){J(0,!1,!0);return}V=!0,z.leaving=!0,H!==0&&(H=0,U=0,z.step=0),q=ae}}function Y(t,n,r=!1){if(!B||K)return;let i=r?0:Math.max(0,Number.isFinite(t)?t:0);if(U+=i,V){if(W=r?0:Math.max(0,W-i/ue),W<=0){J(0,!1,!0);return}}else W=r?1:Math.min(1,W+i/ue);let a=1-I(W);for(let e=0;e<O.length;e++){let t=O[e];t.target.scale.copy(t.scale).multiplyScalar(Math.max(a,.001)),t.target.visible=t.visible&&a>.002}e.group.rotation.y=G*a;for(let e=0;e<N.length;e++)N[e].copy.opacity=N[e].opacity*a;for(let e=0;e<6;e++)e!==R&&(o.units[e].object.visible=o.platforms[e].visible=a>.002);for(let e=0;e<A.length;e++){let t=A[e];t.link.uniforms.opacity.value=t.opacity*a,t.link.tube.visible=t.tubeVisible&&a>.002,t.link.aura.visible=t.auraVisible&&a>.002}if(o.syncMessageGlow(),S.opacity.value=I(W),S.pulse.value=0,S.color.value.copy(_),z.phase=`closeup`,z.code=!1,z.records=0,z.update=!1,z.fade=a,H===1){let e=r?1:U%5.6;e<1.7?(S.pulse.value=1,S.direction.value=1,S.progress.value=I(e/1.7),z.phase=`code-to-node`,z.code=!0):e<2.3?(z.phase=`code-runs`,z.code=!0):e<4?(S.pulse.value=1,S.direction.value=-1,S.progress.value=1-I((e-2.3)/1.7),z.phase=`records-return`,z.records=1):z.phase=`records-extracted`}else if(H===2){let e=r?1:U%5.2;if(e<1.9)S.color.value.copy(_).lerp(v,I(e/.3)),S.pulse.value=1,S.direction.value=-1,S.progress.value=1-I(e/1.9),z.phase=`update-return`,z.update=!0;else if(e<3.4){let t=I((e-1.9)/1.5);S.color.value.copy(v).lerp(_,t),z.phase=`update-inversion`}else z.phase=`records-reconstructed`}T.clear(),T.object.visible=S.pulse.value*S.opacity.value>.001,T.object.visible&&(b.getPointAt(S.progress.value,E),T.set(0,E,.19,S.color.value,S.pulse.value*S.opacity.value)),T.commit(),o.units[R].setActivity(H===1?.9:.2),o.units[R].update(Math.min(.1,i),r?1.5:n),o.units[6].setActivity(H===2?.9:.3),o.units[6].update(Math.min(.1,i),r?1.5:n)}function X(e){for(let t of f)for(let n of Object.keys(t))t[n]?.isTexture&&e.initTexture(t[n])}function pe(){J(0,!0,!1),W=.5,Y(0,0,!1)}function me(){if(!K){J(0,!1,!0),K=!0,T.dispose(),c.removeFromParent();for(let e of d)e.dispose();for(let e of f)e.dispose()}}return{object:c,anchors:de,diagnostics:z,setStep:J,leave:fe,update:Y,prepare:X,prepareFade:pe,dispose:me,get outlineGroups(){return q},get settled(){return!B||!V&&W>=1}}}var z=new m,B=new n,V=class extends ee{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type=`LineSegmentsGeometry`,this.setIndex([0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5]),this.setAttribute(`position`,new a([-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],3)),this.setAttribute(`uv`,new a([-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new g(t,6,1);return this.setAttribute(`instanceStart`,new p(n,3,0)),this.setAttribute(`instanceEnd`,new p(n,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new g(t,6,1);return this.setAttribute(`instanceColorStart`,new p(n,3,0)),this.setAttribute(`instanceColorEnd`,new p(n,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new o(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new m);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),z.setFromBufferAttribute(t),this.boundingBox.union(z))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new f),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let r=0;for(let i=0,a=e.count;i<a;i++)B.fromBufferAttribute(e,i),r=Math.max(r,n.distanceToSquared(B)),B.fromBufferAttribute(t,i),r=Math.max(r,n.distanceToSquared(B));this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.`,this)}}toJSON(){}};T.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new y(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}},E.line={uniforms:d.merge([T.common,T.fog,T.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		void trimSegment( const in vec4 start, inout vec4 end ) {

			// trim end segment so it terminates between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
			float nearEstimate = - 0.5 * b / a;

			float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

			end.xyz = mix( start.xyz, end.xyz, alpha );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
				vUv = uv;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					trimSegment( start, end );

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					trimSegment( end, start );

				}

			}

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = normalize( mix( start.xyz, end.xyz, 0.5 ) );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
				clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			float alpha = opacity;
			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			#ifdef WORLD_UNITS

				// Find the closest points on the view ray and the line segment
				vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
				vec3 lineDir = worldEnd - worldStart;
				vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

				vec3 p1 = worldStart + lineDir * params.x;
				vec3 p2 = rayEnd * params.y;
				vec3 delta = p1 - p2;
				float len = length( delta );
				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};var H=class extends t{constructor(e){super({type:`LineMaterial`,uniforms:d.clone(E.line.uniforms),vertexShader:E.line.vertexShader,fragmentShader:E.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return`WORLD_UNITS`in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS=``:delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return`USE_DASH`in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH=``:delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return`USE_ALPHA_TO_COVERAGE`in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE=``:delete this.defines.USE_ALPHA_TO_COVERAGE)}},U=new _,W=new n,G=new n,K=new _,q=new _,J=new _,fe=new n,Y=new v,X=new h,pe=new n,me=new m,he=new f,Z=new _,Q,$;function ge(e,t,n){return Z.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),Z.multiplyScalar(1/Z.w),Z.x=$/n.width,Z.y=$/n.height,Z.applyMatrix4(e.projectionMatrixInverse),Z.multiplyScalar(1/Z.w),Math.abs(Math.max(Z.x,Z.y))}function _e(e,t){let r=e.matrixWorld,i=e.geometry,a=i.attributes.instanceStart,o=i.attributes.instanceEnd,s=Math.min(i.instanceCount,a.count);for(let i=0,c=s;i<c;i++){X.start.fromBufferAttribute(a,i),X.end.fromBufferAttribute(o,i),X.applyMatrix4(r);let s=new n,c=new n;Q.distanceSqToSegment(X.start,X.end,c,s),c.distanceTo(s)<$*.5&&t.push({point:c,pointOnLine:s,distance:Q.origin.distanceTo(c),object:e,face:null,faceIndex:i,uv:null,uv1:null})}}function ve(e,t,r){let i=t.projectionMatrix,a=e.material.resolution,o=e.matrixWorld,s=e.geometry,c=s.attributes.instanceStart,l=s.attributes.instanceEnd,u=Math.min(s.instanceCount,c.count),d=-t.near;Q.at(1,J),J.w=1,J.applyMatrix4(t.matrixWorldInverse),J.applyMatrix4(i),J.multiplyScalar(1/J.w),J.x*=a.x/2,J.y*=a.y/2,J.z=0,fe.copy(J),Y.multiplyMatrices(t.matrixWorldInverse,o);for(let t=0,s=u;t<s;t++){if(K.fromBufferAttribute(c,t),q.fromBufferAttribute(l,t),K.w=1,q.w=1,K.applyMatrix4(Y),q.applyMatrix4(Y),K.z>d&&q.z>d)continue;if(K.z>d){let e=K.z-q.z,t=(K.z-d)/e;K.lerp(q,t)}else if(q.z>d){let e=q.z-K.z,t=(q.z-d)/e;q.lerp(K,t)}K.applyMatrix4(i),q.applyMatrix4(i),K.multiplyScalar(1/K.w),q.multiplyScalar(1/q.w),K.x*=a.x/2,K.y*=a.y/2,q.x*=a.x/2,q.y*=a.y/2,X.start.copy(K),X.start.z=0,X.end.copy(q),X.end.z=0;let s=X.closestPointToPointParameter(fe,!0);X.at(s,pe);let u=b.lerp(K.z,q.z,s),f=u>=-1&&u<=1,p=fe.distanceTo(pe)<$*.5;if(f&&p){X.start.fromBufferAttribute(c,t),X.end.fromBufferAttribute(l,t),X.start.applyMatrix4(o),X.end.applyMatrix4(o);let i=new n,a=new n;Q.distanceSqToSegment(X.start,X.end,a,i),r.push({point:a,pointOnLine:i,distance:Q.origin.distanceTo(a),object:e,face:null,faceIndex:t,uv:null,uv1:null})}}}var ye=class extends s{constructor(e=new V,t=new H({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type=`LineSegments2`}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,r=new Float32Array(2*t.count);for(let e=0,i=0,a=t.count;e<a;e++,i+=2)W.fromBufferAttribute(t,e),G.fromBufferAttribute(n,e),r[i]=i===0?0:r[i-1],r[i+1]=r[i]+W.distanceTo(G);let i=new g(r,2,1);return e.setAttribute(`instanceDistanceStart`,new p(i,1,0)),e.setAttribute(`instanceDistanceEnd`,new p(i,1,1)),this}raycast(e,t){let n=this.material.worldUnits,r=e.camera;r===null&&!n&&console.error(`LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.`);let i=e.params.Line2===void 0?0:e.params.Line2.threshold||0;Q=e.ray;let a=this.matrixWorld,o=this.geometry,s=this.material;$=s.linewidth+i,o.boundingSphere===null&&o.computeBoundingSphere(),he.copy(o.boundingSphere).applyMatrix4(a);let c;if(c=n?$*.5:ge(r,Math.max(r.near,he.distanceToPoint(Q.origin)),s.resolution),he.radius+=c,Q.intersectsSphere(he)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),me.copy(o.boundingBox).applyMatrix4(a);let l;l=n?$*.5:ge(r,Math.max(r.near,me.distanceToPoint(Q.origin)),s.resolution),me.expandByScalar(l),Q.intersectsBox(me)!==!1&&(n?_e(this,t):ve(this,r,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(U),this.material.uniforms.resolution.value.set(U.z,U.w))}};function be(e,t){let r=t.group.children.find(e=>e.userData.platform&&Math.abs(e.position.x)<.001&&Math.abs(e.position.z)<.001);if(!r||!t.anchors.roundBase)return()=>{};let i=[];for(let e of r.children){let t=e.geometry?.parameters;e.isMesh&&t?.radiusTop!==void 0&&(i.push({mesh:e,radius:t.radiusTop,y:t.height/2,segments:t.radialSegments,start:t.thetaStart}),i.push({mesh:e,radius:t.radiusBottom,y:-t.height/2,segments:t.radialSegments,start:t.thetaStart}))}let a=new n,o=new n,s=new n,c=new n;return function(){r.updateWorldMatrix(!0,!0),e.getWorldPosition(a),r.worldToLocal(a);let n=Math.atan2(a.x,a.z),l=Math.sin(n),u=Math.cos(n),d=1/0;for(let t of i){let r=Math.PI*2/t.segments,i=(Math.floor((n-t.start)/r)+.5)*r+t.start,a=t.radius*Math.cos(r*.5)/Math.cos(n-i);o.set(l*a,t.y,u*a).applyMatrix4(t.mesh.matrixWorld),s.copy(o).project(e),s.y<d&&(d=s.y,c.copy(o))}t.anchors.roundBase.copy(c),t.group.worldToLocal(t.anchors.roundBase)}}function xe(e,t,r){let i=new l;i.name=`Flower label leaders · scene occlusion`,i.visible=!1,e.add(i);let a=new n,o=new _,s=be(t,r),c=[{name:`SuperLink leader`,start:[390,174],bend:[424,194],anchor:r.anchors.central,color:j.global},{name:`SuperNode leader`,start:[1026,183],bend:[1026,210],anchor:r.anchors.sites[1].label,color:j.highlight},{name:`Data leader`,start:[1080,235],bend:[1060,254],anchor:r.anchors.sites[1].data,color:j.data}].map(e=>{let t=new V().setPositions(new Float32Array(12)),n=t.attributes.instanceStart.data;n.setUsage(w);let r=new H({linewidth:2.4,worldUnits:!1,color:e.color,transparent:!0,opacity:.55,depthTest:!0,depthWrite:!1,toneMapped:!1,fog:!1}),a=new ye(t,r);return a.onBeforeRender=e=>{e.getViewport(o),r.resolution.set(o.z,o.w),r.linewidth=2.4*o.w/720},a.name=e.name,a.frustumCulled=!1,a.visible=!1,i.add(a),{line:a,position:n,definition:e}}),u=!1;function d(e){if(u)return;t.updateMatrixWorld(),r.group.visible&&s();let n=e===1||e===6,o=e===2||e===4,l=e===2;if(i.visible=r.group.visible&&(n||o||l),c[0].line.visible=i.visible&&n,c[1].line.visible=i.visible&&o,c[2].line.visible=i.visible&&l,!i.visible)return;r.group.updateWorldMatrix(!0,!1);let d=110*Math.tan(b.degToRad(t.fov*.5))/t.zoom;for(let e of c){if(!e.line.visible)continue;let n=e.position.array,i=e.definition;for(let e=0;e<2;e++){let r=e===0?i.start:i.bend;a.set((r[0]/640-1)*d*t.aspect,(1-r[1]/360)*d,-110).applyMatrix4(t.matrixWorld),a.toArray(n,e*3),e===1&&a.toArray(n,6)}a.copy(i.anchor).applyMatrix4(r.group.matrixWorld),a.toArray(n,9),e.position.needsUpdate=!0}}function f(){if(!u){u=!0,i.removeFromParent();for(let{line:e}of c)e.geometry.dispose(),e.material.dispose();i.clear()}}return{object:i,update:d,dispose:f}}var Se=82,Ce=[`label`,`data`],we={flNetwork:`network`,flRisk:`flowerRisk`};async function Te({scene:t,camera:r,renderer:i,build:a=async(e,t)=>t()}){let o=new l;o.name=`DS26 · Flower network`,o.position.x=Se,o.updateMatrixWorld(!0);let s=M(),c,u,d;try{c=await F(o,s,a),u=await a(`Flower risk`,()=>de(c,{palette:j})),d=await a(`Flower leaders`,()=>xe(t,r,c));let l=null,f=``,p=`hero`,m=0,h=!1,g=!1,_=new n,v=()=>({x:0,y:0,visible:!1}),y={network:{sites:c.anchors.sites.map(()=>({label:v(),data:v()})),central:v(),roundBase:v(),round:1,phase:`overview`,done:!1},risk:Object.fromEntries(Object.keys(u.anchors).map(e=>[e,v()])),station:``,page:0},b=()=>f===`network`&&p===`hero`?m:-1;function x(e,t,n,i=!0){_.copy(e).applyMatrix4(t).project(r),n.x=(_.x+1)*640,n.y=(1-_.y)*360,n.visible=i&&_.z>-1&&_.z<1}function S(){r.updateMatrixWorld(),c.group.updateMatrixWorld(!0);let t=c.group.matrixWorld;c.anchors.sites.forEach((e,n)=>{for(let r of Ce)x(e[r],t,y.network.sites[n][r])}),x(c.anchors.central,t,y.network.central),x(c.anchors.roundBase||c.anchors.central,t,y.network.roundBase),y.network.round=c.anchors.round||1,y.network.phase=c.anchors.phase||`overview`,y.network.done=!!c.anchors.done;for(let e of Object.keys(u.anchors))x(u.anchors[e],t,y.risk[e],f===`flowerRisk`);y.station=f,e(y)}return{id:`ds26Network`,object:o,anchors:{},shadowInterval:.5,depthCues:!1,subjects:{flConstellation:c.group},async prepare(e){c.prepare(e),u.prepare(e),l=N(i,t,r),await l.prepare(c.highlights.all)},setStep(e){let t=we[e.shot??e.station]||``,n=!!t&&!g&&!o.visible,r=!!e.reduced||!!e.preparing||n;if(h=!!e.reduced,p=e.mood||`hero`,y.page=e.page,g=!!t,f=t||f,m=t?e.step:-1,t||(f=``),f===`flowerRisk`?u.setStep(m,!0,r):u.diagnostics.active?h||e.preparing||!o.visible?(u.setStep(0,!1,!0),c.setStep(-1),c.setStep(b())):g&&u.leave():c.setStep(b()),d.update(g?b():-1),l){let e=f===`flowerRisk`?u.outlineGroups:f===`network`&&p===`hero`?c.outlineGroups:[];f===`network`&&p===`hero`?l.setFade(.32,.2):l.setFade(.14,.09),l.setGroups(e,r)}},update(e,t){u.diagnostics.active?(u.update(e,t,h),u.diagnostics.active||(c.resync(t),c.setStep(b()))):c.update(t,h),d.update(g?b():-1),g&&S()},renderOverlay(e){l?.overlay(e,h)},resize(e,t,n){l?.resize(e,t,n)},dispose(){l?.dispose(),d.dispose(),u.dispose(),c.dispose(),o.removeFromParent()}}}catch(e){throw d?.dispose(),u?.dispose(),c?.dispose(),o.removeFromParent(),e}}Te.constructionSteps=F.constructionSteps+2;export{we as DS26_NETWORK_SHOTS,Te as createDs26NetworkScene};