import{$ as e,Dt as t,Er as n,Et as r,Hn as i,Jn as a,K as o,Mr as s,Ot as c,P as l,Q as u,S as d,Tr as f,V as p,fr as m,hr as h,l as g,rr as _,rt as v,s as y,ut as b,v as x,wr as S,wt as C}from"./three.core-BWqOGJ2w.js";import{i as w,r as T}from"./three.module-05AGZFx_.js";import{t as E}from"./state-DgYyDAVJ.js";import{r as D}from"./resources-B69f_-rq.js";import{h as ee,m as te}from"./renderer-DO_D50hy.js";import{t as O}from"./BufferGeometryUtils-BTVTv0Uu.js";import{v as ne}from"./models-Du8GiUGk.js";import{a as re,n as k,r as A,t as ie}from"./traffic-CE9s5kWB.js";import{n as j,t as M}from"./platform-B7QyXaz6.js";import{t as N}from"./silhouette-pk6pFeEb.js";function ae(e){if(e.parts?.rack&&e.parts?.data)return{partitionData:!1,source:`vendor`};let t=e.object.getObjectByName(`supernode-rack-and-local-data`);if(!t)throw Error(`Cannot partition SuperNode: expected combined assembly is absent`);if(t.userData.worldDataPartition)return t.userData.worldDataPartition;let n=[],i=0,a=0,o=0,s=[1/0,1/0,1/0,-1/0,-1/0,-1/0];t.traverse(e=>{if(!e.isMesh)return;let t=e.geometry,c=t.getAttribute(`position`);if(t.index||!c||c.count%3||!e.matrix.equals(new r))throw Error(`Cannot partition SuperNode: expected baked, nonindexed triangles`);let l=new Float32Array(c.count);for(let e=0;e<c.count;e+=3){let t=0;for(let n=e;n<e+3;n++){let e=c.getX(n),r=c.getY(n),i=c.getZ(n);if(!Number.isFinite(e+r+i))throw Error(`Cannot partition SuperNode: nonfinite vertex`);s[0]=Math.min(s[0],e),s[1]=Math.min(s[1],r),s[2]=Math.min(s[2],i),s[3]=Math.max(s[3],e),s[4]=Math.max(s[4],r),s[5]=Math.max(s[5],i),e>.375&&r<1.52&&i>-.04&&t++}t===3?(l[e]=l[e+1]=l[e+2]=1,a++):t&&o++,i++}n.push({geometry:t,ids:l})});let c=[-1.0035,.065,-.899460435,1.041,3.082,.7945];if(i!==34704||a<8320||a>8420||o!==26||s.some((e,t)=>Math.abs(e-c[t])>1e-4))throw Error(`SuperNode partition requires review: ${i} triangles, ${a} data, ${o} boundary`);for(let{geometry:e,ids:t}of n)e.setAttribute(`worldDataPart`,new g(t,1));let l={partitionData:!0,source:`host triangle IDs`,triangles:i,dataTriangles:a,mixedTriangles:o};return t.userData.worldDataPartition=l,l}function P(e,t,n=24){let r=[];for(let a=0;a<n;a++)r.push(new i(e,t,n===8?9:3,1,(n-1-a)*Math.PI*2/n+.028,Math.PI*2/n-.056));let a=O(r,!1);a.rotateX(-Math.PI/2);for(let e of r)e.dispose();return a}function oe(e,n,r,i,o=0,s=0,l=24){let u=P(n,r,l),d=new t(u.clone(),new c({color:i,transparent:!0,opacity:.12,depthTest:!0,depthWrite:!1,toneMapped:!1})),f=n-.16,p=r+.16,m=new t(P(f,p,l),new a({transparent:!0,depthTest:!0,depthWrite:!1,blending:2,toneMapped:!1,uniforms:{color:{value:new x(i)},inner:{value:f},outer:{value:p}},vertexShader:`varying vec2 ringPoint; void main(){ringPoint=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform vec3 color;uniform float inner;uniform float outer;varying vec2 ringPoint;void main(){float r=length(ringPoint);float alpha=smoothstep(inner,inner+.16,r)*(1.-smoothstep(outer-.16,outer,r))*.36;gl_FragColor=vec4(color,alpha);
#include <colorspace_fragment>
}`})),h=new t(u,new c({color:new x(i).lerp(new x(16777215),.35),transparent:!0,opacity:1,depthTest:!0,depthWrite:!1,toneMapped:!1}));d.name=n<4?`Training ring base`:`Round ring base`,m.name=n<4?`Training ring halo`:`Round ring halo`,h.name=n<4?`Training ring core`:`Round ring core`;for(let t of[d,m,h])t.position.set(o,.26,s),e.add(t);return{base:d,halo:m,core:h,count:l,indicesPerDash:l===8?54:18}}function se(e,t,n){e.base.visible=e.halo.visible=e.core.visible=t;let r=Math.floor(C.clamp(n,0,1)*e.count)*e.indicesPerDash;e.core.geometry.setDrawRange(0,r),e.halo.geometry.setDrawRange(0,r)}function*ce(e,n){let r=new o;r.name=`Flower · six-node server constellation`,r.position.set(-82,0,0),e.add(r);let i=[],s=[],c=[],l=[];try{let e=!1,o=new x(j.global),u=new x(j.training),p=new x(9345448);function h(t,a,o=!1){let s=ne(o?`superlink`:`supernode`);if(!o){e=ae(s).partitionData||e;let t=s.object.getObjectByName(`Training progress`);t&&(t.visible=!1)}let u=new y().setFromObject(s.parts?.rack||s.object),d=new f((u.min.x+u.max.x)*.5,u.max.y,(u.min.z+u.max.z)*.5),p=(o?8.3:5.8)/s.size.h,m=o?6:4.6;return s.object.scale.setScalar(p),s.object.position.set(t,.2,a),s.object.updateMatrix(),r.add(s.object),i.push(s),l.push(n(r,{radius:m,x:t,z:a,topY:.2})),o||c.push(oe(r,3.71,3.99,j.training,t,a)),{label:s.anchors.label.clone().applyMatrix4(s.object.matrix),data:new f(t+2.45,1.6,a+.1),beam:s.anchors.port.clone().applyMatrix4(s.object.matrix),top:d.applyMatrix4(s.object.matrix)}}for(let e=0;e<6;e++){yield`Flower site`;let t=Math.PI/6+e*Math.PI/3;s.push(h(Math.sin(t)*21,Math.cos(t)*21))}yield`Flower coordinator`;let g=h(0,0,!0),_=oe(r,5.14,5.47,j.global,0,0,8),v=[];for(let e=0;e<6;e++){yield`Flower connection`;let n=g.top.clone(),i=s[e].top.clone(),o=n.clone(),c=i.clone();o.y=c.y=Math.max(n.y,i.y)+3.2;let l=new d(n,o,c,i),u={color:{value:new x(j.global)},progress:{value:.5},pulseActive:{value:0},steady:{value:0},direction:{value:1},opacity:{value:1}};function f(e){return new a({transparent:!0,depthWrite:!1,depthTest:!0,blending:2,toneMapped:!1,uniforms:{...u,aura:{value:+!!e}},vertexShader:k,fragmentShader:ie})}let p=new t(new m(l,56,.24,6,!1),f(!1)),h=new t(new m(l,56,.84,6,!1),f(!0));r.add(p,h),p.userData.route={start:n,controlStart:o,controlEnd:c,end:i},v.push({curve:l,uniforms:u,tube:p,aura:h,phase:e/6,duration:l.getLength()/10})}yield`Flower model glyphs`;let b=ee(r,v.length,{name:`Flower round message lights`}),S=new f;function w(){b.clear(),b.object.visible=!1;for(let e=0;e<v.length;e++){let t=v[e],n=t.uniforms;!t.tube.visible||n.pulseActive.value*n.opacity.value<=.001||(t.curve.getPointAt(n.progress.value,S),b.set(e,S,.24,n.color.value,n.pulseActive.value*n.opacity.value),b.object.visible=!0)}b.commit()}let T=v.reduce((e,t)=>Math.max(e,t.duration),0),E=.3,D=T*2+E+.75;r.userData.motion={worldUnitsPerSecond:10,roundSeconds:D,rounds:8};let te=A(),O=A(2.8),M=re(te,O,j.global);M.name=`Global model · shared lattice glyph`,M.position.set(0,12.4,0),M.scale.setScalar(2.8),r.add(M);let N=s.map((e,t)=>{let n=re(te,O,j.training);return n.name=`Local model ${t+1}`,n.position.copy(e.top),n.position.y+=2.2,n.scale.setScalar(1.6),r.add(n),n}),P={sites:s.map(e=>({label:e.label,data:e.data,top:e.top})),central:g.top,roundBase:new f(0,-3.2,5.8),round:1,phase:`overview`,done:!1},ce={objects:[],color:new x(j.global)},F=[],le=[i[6].object],I=i.slice(0,6).map(e=>e.object),L=i.slice(0,6).map(e=>e.parts?.rack||e.object),R=i.slice(0,6).map(e=>e.parts?.data).filter(Boolean),ue=[{objects:le,color:j.global}],de=[{objects:L,color:j.highlight,partitionData:e,dataPart:0}],z=[{objects:L,color:j.highlight,partitionData:e},{objects:R,color:j.data}],B=[`send`,`train`,`return`,`merge`],V=F,H=0,U=0,W=0,G=!0,K=0,q=!1;function J(e){H!==e&&(G=!0),H=Math.min(e,6),ce.objects=H===1||H===6?le:H===2||H===4?I:F,V=H===1||H===6?ue:H===2?z:H===4?de:F,ce.color.set(H===2||H===4?j.highlight:j.global),fe(W,!0,!0)}function fe(e,t=!1,n=!1){let a=Math.max(0,Math.min(1,e-W)),s=Math.min(.05,a);W=e,G&&=(U=e,!1),t||(K+=a),n||(r.rotation.y=t?0:Math.sin(K*Math.PI/24)*Math.PI/9);let l=Math.max(0,e-U),d=H===6,f=H===1,m=d?t&&!n?8:Math.min(8,Math.floor(l/D)):0,h=d&&m===8,g=d&&!h?l-m*D:0,y=!d||h?-1:g<T?0:g<T+E?1:g<T*2+E?2:3,b=H===3||d&&y===0,x=H===4||d&&y===1,S=H===5||d&&y===2,ee=d&&y===3;for(let n=0;n<c.length;n++){let r=t?.72+n*.035:d?C.clamp(g/D-n*.01,0,1):(l/3+n*.09)%1;se(c[n],x||d&&!h,r),i[n].setActivity(x?1:b||S||f?.42:.12),i[n].setTraining(0),i[n].update(t?0:s,t?1.5:e),N[n].visible=H>=4,N[n].rotation.set(.18,t?.4:e*.35+n*.25,.12)}for(let r of v){let i=r.uniforms;r.tube.visible=r.aura.visible=H>0;let s=t?.45:(l/r.duration+r.phase)%1,c=S,m=b||S;if(f)c=!1,m=!1;else if(d&&m){let e=b?g:g-T-E;s=C.clamp(e/r.duration,0,1),m=e<r.duration}i.pulseActive.value=+!!m,i.steady.value=f?t?.7:.7+Math.sin(e*1.3)*.045:0,m&&(i.progress.value=c?1-s:s,i.direction.value=c?-1:1),i.color.value.lerp(m||f?S?u:o:p,t&&!n?1:1-Math.exp(-a*10)),i.opacity.value=H===0?0:f&&(!t||n)?C.clamp(l/.3,0,1):x?.65:h?.5:1}w(),i[6].setActivity(b||ee||f?1:.22),i[6].setCore(.6),i[6].update(t?0:s,t?1.5:e),se(_,d,m/8),r.userData.completedRounds=P.completedRounds=m,r.userData.round=P.round=d?Math.min(8,m+1):1,P.phase=H===0?`overview`:h?`done`:d?B[y]:f?`orchestrate`:b?`send`:x?`train`:S?`return`:`explain`,P.done=h,M.visible=H===3||H>=5,M.rotation.set(.18,t||h?.4:e*.2,.12),M.scale.setScalar(2.8*(1+m*.0375)),M.userData.luminous.intensity.value=1+m*.1+(ee?.25:0)}function Y(e){for(let t of i)t.prepare(e)}function X(){if(!q){q=!0,b.dispose();for(let e of i)e.dispose()}}J(0);let pe={central:le,nodes:I,racks:L,data:R,all:i.map(e=>e.object)},me={units:i,nodes:s,central:g,links:v,platforms:l,globalModel:M,localModels:N,rings:c,centralRing:_,partitionData:e,syncMessageGlow:w};function he(e){W=e}return{group:r,anchors:P,highlights:pe,riskParts:me,outlineSelection:ce,get outlineGroups(){return V},setStep:J,update:fe,resync:he,prepare:Y,dispose:X}}catch(e){for(let e of i)e.object.removeFromParent(),e.dispose();for(let e of l)e.removeFromParent();throw D(r),r.removeFromParent(),e}}async function F(e,t=M(),n=async(e,t)=>t()){let r=ce(e,t);try{let e=r.next();for(;!e.done;)e=await n(e.value,()=>r.next());return e.value}catch(e){r.throw(e)}finally{r.return()}}F.constructionSteps=14;var le=C.clamp,I=e=>{let t=le(e,0,1);return t*t*(3-2*t)},L=`#FF4D5E`,R=1,ue=1.6;function de(e,{palette:n=j}={}){let r=e.riskParts;if(!r)throw Error(`Flower risk requires the constellation riskParts handles`);let i=new o;i.name=`Flower · two patient-data risks`,i.visible=!1,e.group.add(i);let s=new Set,c=new Set,l=e=>(s.add(e),e),u=e=>(c.add(e),e),p=n.data||j.data,h=n.training||j.training,g=new x(L),_=new x(h),v=r.links[R].tube.userData.route,y=new d(v.start.clone(),v.controlStart.clone(),v.controlEnd.clone(),v.end.clone());y.v1.y-=1.3,y.v2.y-=1.3;let b=new f(-3.7,7.8,2.7),S={color:{value:new x(L)},progress:{value:.5},pulse:{value:0},direction:{value:1},opacity:{value:1}};function C(e){return u(new a({transparent:!0,depthWrite:!1,depthTest:!0,blending:2,toneMapped:!1,uniforms:{...S,halo:{value:+!!e}},vertexShader:`varying float along;varying vec3 n;varying vec3 v;void main(){along=uv.x;vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=-p.xyz;gl_Position=projectionMatrix*p;}`,fragmentShader:te+`uniform vec3 color;uniform float progress;uniform float pulse;uniform float direction;uniform float opacity;uniform float halo;varying float along;varying vec3 n;varying vec3 v;void main(){float delta=(progress-along)*direction;float head=exp(-pow((along-progress)/.068,2.));float tail=step(0.,delta)*(1.-smoothstep(0.,.19,delta));float light=max(head,tail*.65)*pulse;float soft=pow(abs(dot(normalize(n),normalize(v))),1.7);float a=mix(.28+.72*light,(.1+.35*light)*soft,halo)*opacity;gl_FragColor=vec4(messageTint(color,head*pulse),a);
#include <colorspace_fragment>
}`}))}let w=new t(l(new m(y,64,.19,7,!1)),C(!1)),T=new t(l(new m(y,64,.65,7,!1)),C(!0));w.name=`Risk connection · red light tube`,T.name=`Risk connection · soft aura`,i.add(w,T);let E=ee(i,1,{name:`Flower risk message light`}),D=new f,O=[],ne=[],re=new Map,k=[];function A(e){O.push({target:e,visible:e.visible})}for(let e=0;e<7;e++)if(A(r.units[e].object),A(r.platforms[e]),e!==R&&e!==6)for(let t of[r.units[e].object,r.platforms[e]])t.traverse(e=>{if(!e.isMesh||!e.material)return;let t=e.material;function n(e){let t=re.get(e);if(!t){let n=e.clone();n.onBeforeCompile=e.onBeforeCompile,n.customProgramCacheKey=e.customProgramCacheKey,n.transparent=!0,n.depthWrite=!1,t={copy:n,opacity:e.opacity},re.set(e,t),c.add(n)}return t.copy}ne.push({child:e,original:t,replacement:Array.isArray(t)?t.map(n):n(t)})});let ie=[];for(let e=0;e<r.links.length;e++){let t=r.links[e];ie.push({link:t,opacity:t.uniforms.opacity.value,tubeVisible:t.tube.visible,auraVisible:t.aura.visible}),A(t.tube),A(t.aura)}let M=[r.centralRing.base,r.centralRing.halo,r.centralRing.core,r.globalModel,...r.localModels];for(let e of r.rings)M.push(e.base,e.halo,e.core);for(let e of M)A(e),k.push({target:e,visible:!1,scale:e.scale.clone()});let N=Array.from(re.values()),ae=[],P=[{objects:[r.units[6].object],color:L}],oe=r.units[R].parts?.rack||r.units[R].object,se=r.units[R].parts?.data,ce=[{objects:[r.units[6].object,oe],color:L,partitionData:r.partitionData}],F=[{objects:[oe],color:L,partitionData:r.partitionData,dataPart:0}];se?F.push({objects:[se],color:p}):F.push({objects:[oe],color:p,partitionData:r.partitionData,dataPart:1});let de={central:r.central.top.clone(),node:r.nodes[R].top.clone(),reconstruction:b},z={active:!1,step:0,phase:`closeup`,fade:0,code:!1,records:0,update:!1},B=!1,V=!1,H=0,U=0,W=0,G=0,K=!1,q=ae;function J(t,n,a=!1){let o=le(Math.floor(t||0),0,2),s=!!n;if(s&&!B){for(let e of O)e.visible=e.target.visible;for(let e of ie)e.opacity=e.link.uniforms.opacity.value,e.tubeVisible=e.link.tube.visible,e.auraVisible=e.link.aura.visible;for(let e of ne)e.child.material=e.replacement;for(let e of k)e.visible=e.target.visible,e.scale.copy(e.target.scale);G=e.group.rotation.y,W=+!!a;for(let e=0;e<7;e++)r.units[e].object.visible=!0,r.platforms[e].visible=!0;U=0}else if(!s&&B){for(let e of ne)e.child.material=e.original;for(let e of k)e.target.scale.copy(e.scale);for(let e of O)e.target.visible=e.visible;for(let e of ie)e.link.uniforms.opacity.value=e.opacity;r.syncMessageGlow(),e.group.rotation.y=G}V=!1,H!==o&&(U=0),B=s,H=o,i.visible=B,q=B?H===0?ce:H===1?F:P:ae,z.active=B,z.step=H,z.leaving=V,Y(0,0,a)}function fe(e=!1){if(B){if(e){J(0,!1,!0);return}V=!0,z.leaving=!0,H!==0&&(H=0,U=0,z.step=0),q=ae}}function Y(t,n,i=!1){if(!B||K)return;let a=i?0:Math.max(0,Number.isFinite(t)?t:0);if(U+=a,V){if(W=i?0:Math.max(0,W-a/ue),W<=0){J(0,!1,!0);return}}else W=i?1:Math.min(1,W+a/ue);let o=1-I(W);for(let e=0;e<k.length;e++){let t=k[e];t.target.scale.copy(t.scale).multiplyScalar(Math.max(o,.001)),t.target.visible=t.visible&&o>.002}e.group.rotation.y=G*o;for(let e=0;e<N.length;e++)N[e].copy.opacity=N[e].opacity*o;for(let e=0;e<6;e++)e!==R&&(r.units[e].object.visible=r.platforms[e].visible=o>.002);for(let e=0;e<ie.length;e++){let t=ie[e];t.link.uniforms.opacity.value=t.opacity*o,t.link.tube.visible=t.tubeVisible&&o>.002,t.link.aura.visible=t.auraVisible&&o>.002}if(r.syncMessageGlow(),S.opacity.value=I(W),S.pulse.value=0,S.color.value.copy(g),z.phase=`closeup`,z.code=!1,z.records=0,z.update=!1,z.fade=o,H===1){let e=i?1:U%5.6;e<1.7?(S.pulse.value=1,S.direction.value=1,S.progress.value=I(e/1.7),z.phase=`code-to-node`,z.code=!0):e<2.3?(z.phase=`code-runs`,z.code=!0):e<4?(S.pulse.value=1,S.direction.value=-1,S.progress.value=1-I((e-2.3)/1.7),z.phase=`records-return`,z.records=1):z.phase=`records-extracted`}else if(H===2){let e=i?1:U%5.2;if(e<1.9)S.color.value.copy(g).lerp(_,I(e/.3)),S.pulse.value=1,S.direction.value=-1,S.progress.value=1-I(e/1.9),z.phase=`update-return`,z.update=!0;else if(e<3.4){let t=I((e-1.9)/1.5);S.color.value.copy(_).lerp(g,t),z.phase=`update-inversion`}else z.phase=`records-reconstructed`}E.clear(),E.object.visible=S.pulse.value*S.opacity.value>.001,E.object.visible&&(y.getPointAt(S.progress.value,D),E.set(0,D,.19,S.color.value,S.pulse.value*S.opacity.value)),E.commit(),r.units[R].setActivity(H===1?.9:.2),r.units[R].update(Math.min(.1,a),i?1.5:n),r.units[6].setActivity(H===2?.9:.3),r.units[6].update(Math.min(.1,a),i?1.5:n)}function X(e){for(let t of c)for(let n of Object.keys(t))t[n]?.isTexture&&e.initTexture(t[n])}function pe(){J(0,!0,!1),W=.5,Y(0,0,!1)}function me(){if(!K){J(0,!1,!0),K=!0,E.dispose(),i.removeFromParent();for(let e of s)e.dispose();for(let e of c)e.dispose()}}return{object:i,anchors:de,diagnostics:z,setStep:J,leave:fe,update:Y,prepare:X,prepareFade:pe,dispose:me,get outlineGroups(){return q},get settled(){return!B||!V&&W>=1}}}var z=new y,B=new f,V=class extends u{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type=`LineSegmentsGeometry`,this.setIndex([0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5]),this.setAttribute(`position`,new p([-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],3)),this.setAttribute(`uv`,new p([-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let n;t instanceof Float32Array?n=t:Array.isArray(t)&&(n=new Float32Array(t));let r=new e(n,6,1);return this.setAttribute(`instanceStart`,new v(r,3,0)),this.setAttribute(`instanceEnd`,new v(r,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let n;t instanceof Float32Array?n=t:Array.isArray(t)&&(n=new Float32Array(t));let r=new e(n,6,1);return this.setAttribute(`instanceColorStart`,new v(r,3,0)),this.setAttribute(`instanceColorEnd`,new v(r,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new s(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new y);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),z.setFromBufferAttribute(t),this.boundingBox.union(z))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let r=0;for(let i=0,a=e.count;i<a;i++)B.fromBufferAttribute(e,i),r=Math.max(r,n.distanceToSquared(B)),B.fromBufferAttribute(t,i),r=Math.max(r,n.distanceToSquared(B));this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.`,this)}}toJSON(){}};w.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new S(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}},T.line={uniforms:h.merge([w.common,w.fog,w.line]),vertexShader:`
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
		`};var H=class extends a{constructor(e){super({type:`LineMaterial`,uniforms:h.clone(T.line.uniforms),vertexShader:T.line.vertexShader,fragmentShader:T.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return`WORLD_UNITS`in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS=``:delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return`USE_DASH`in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH=``:delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return`USE_ALPHA_TO_COVERAGE`in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE=``:delete this.defines.USE_ALPHA_TO_COVERAGE)}},U=new n,W=new f,G=new f,K=new n,q=new n,J=new n,fe=new f,Y=new r,X=new b,pe=new f,me=new y,he=new _,Z=new n,Q,$;function ge(e,t,n){return Z.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),Z.multiplyScalar(1/Z.w),Z.x=$/n.width,Z.y=$/n.height,Z.applyMatrix4(e.projectionMatrixInverse),Z.multiplyScalar(1/Z.w),Math.abs(Math.max(Z.x,Z.y))}function _e(e,t){let n=e.matrixWorld,r=e.geometry,i=r.attributes.instanceStart,a=r.attributes.instanceEnd,o=Math.min(r.instanceCount,i.count);for(let r=0,s=o;r<s;r++){X.start.fromBufferAttribute(i,r),X.end.fromBufferAttribute(a,r),X.applyMatrix4(n);let o=new f,s=new f;Q.distanceSqToSegment(X.start,X.end,s,o),s.distanceTo(o)<$*.5&&t.push({point:s,pointOnLine:o,distance:Q.origin.distanceTo(s),object:e,face:null,faceIndex:r,uv:null,uv1:null})}}function ve(e,t,n){let r=t.projectionMatrix,i=e.material.resolution,a=e.matrixWorld,o=e.geometry,s=o.attributes.instanceStart,c=o.attributes.instanceEnd,l=Math.min(o.instanceCount,s.count),u=-t.near;Q.at(1,J),J.w=1,J.applyMatrix4(t.matrixWorldInverse),J.applyMatrix4(r),J.multiplyScalar(1/J.w),J.x*=i.x/2,J.y*=i.y/2,J.z=0,fe.copy(J),Y.multiplyMatrices(t.matrixWorldInverse,a);for(let t=0,o=l;t<o;t++){if(K.fromBufferAttribute(s,t),q.fromBufferAttribute(c,t),K.w=1,q.w=1,K.applyMatrix4(Y),q.applyMatrix4(Y),K.z>u&&q.z>u)continue;if(K.z>u){let e=K.z-q.z,t=(K.z-u)/e;K.lerp(q,t)}else if(q.z>u){let e=q.z-K.z,t=(q.z-u)/e;q.lerp(K,t)}K.applyMatrix4(r),q.applyMatrix4(r),K.multiplyScalar(1/K.w),q.multiplyScalar(1/q.w),K.x*=i.x/2,K.y*=i.y/2,q.x*=i.x/2,q.y*=i.y/2,X.start.copy(K),X.start.z=0,X.end.copy(q),X.end.z=0;let o=X.closestPointToPointParameter(fe,!0);X.at(o,pe);let l=C.lerp(K.z,q.z,o),d=l>=-1&&l<=1,p=fe.distanceTo(pe)<$*.5;if(d&&p){X.start.fromBufferAttribute(s,t),X.end.fromBufferAttribute(c,t),X.start.applyMatrix4(a),X.end.applyMatrix4(a);let r=new f,i=new f;Q.distanceSqToSegment(X.start,X.end,i,r),n.push({point:i,pointOnLine:r,distance:Q.origin.distanceTo(i),object:e,face:null,faceIndex:t,uv:null,uv1:null})}}}var ye=class extends t{constructor(e=new V,t=new H({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type=`LineSegments2`}computeLineDistances(){let t=this.geometry,n=t.attributes.instanceStart,r=t.attributes.instanceEnd,i=new Float32Array(2*n.count);for(let e=0,t=0,a=n.count;e<a;e++,t+=2)W.fromBufferAttribute(n,e),G.fromBufferAttribute(r,e),i[t]=t===0?0:i[t-1],i[t+1]=i[t]+W.distanceTo(G);let a=new e(i,2,1);return t.setAttribute(`instanceDistanceStart`,new v(a,1,0)),t.setAttribute(`instanceDistanceEnd`,new v(a,1,1)),this}raycast(e,t){let n=this.material.worldUnits,r=e.camera;r===null&&!n&&console.error(`LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.`);let i=e.params.Line2===void 0?0:e.params.Line2.threshold||0;Q=e.ray;let a=this.matrixWorld,o=this.geometry,s=this.material;$=s.linewidth+i,o.boundingSphere===null&&o.computeBoundingSphere(),he.copy(o.boundingSphere).applyMatrix4(a);let c;if(c=n?$*.5:ge(r,Math.max(r.near,he.distanceToPoint(Q.origin)),s.resolution),he.radius+=c,Q.intersectsSphere(he)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),me.copy(o.boundingBox).applyMatrix4(a);let l;l=n?$*.5:ge(r,Math.max(r.near,me.distanceToPoint(Q.origin)),s.resolution),me.expandByScalar(l),Q.intersectsBox(me)!==!1&&(n?_e(this,t):ve(this,r,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(U),this.material.uniforms.resolution.value.set(U.z,U.w))}};function be(e,t){let n=t.group.children.find(e=>e.userData.platform&&Math.abs(e.position.x)<.001&&Math.abs(e.position.z)<.001);if(!n||!t.anchors.roundBase)return()=>{};let r=[];for(let e of n.children){let t=e.geometry?.parameters;e.isMesh&&t?.radiusTop!==void 0&&(r.push({mesh:e,radius:t.radiusTop,y:t.height/2,segments:t.radialSegments,start:t.thetaStart}),r.push({mesh:e,radius:t.radiusBottom,y:-t.height/2,segments:t.radialSegments,start:t.thetaStart}))}let i=new f,a=new f,o=new f,s=new f;return function(){n.updateWorldMatrix(!0,!0),e.getWorldPosition(i),n.worldToLocal(i);let c=Math.atan2(i.x,i.z),l=Math.sin(c),u=Math.cos(c),d=1/0;for(let t of r){let n=Math.PI*2/t.segments,r=(Math.floor((c-t.start)/n)+.5)*n+t.start,i=t.radius*Math.cos(n*.5)/Math.cos(c-r);a.set(l*i,t.y,u*i).applyMatrix4(t.mesh.matrixWorld),o.copy(a).project(e),o.y<d&&(d=o.y,s.copy(a))}t.anchors.roundBase.copy(s),t.group.worldToLocal(t.anchors.roundBase)}}function xe(e,t,r){let i=new o;i.name=`Flower label leaders · scene occlusion`,i.visible=!1,e.add(i);let a=new f,s=new n,c=be(t,r),u=[{name:`SuperLink leader`,start:[390,174],bend:[424,194],anchor:r.anchors.central,color:j.global},{name:`SuperNode leader`,start:[1026,183],bend:[1026,210],anchor:r.anchors.sites[1].label,color:j.highlight},{name:`Data leader`,start:[1080,235],bend:[1060,254],anchor:r.anchors.sites[1].data,color:j.data}].map(e=>{let t=new V().setPositions(new Float32Array(12)),n=t.attributes.instanceStart.data;n.setUsage(l);let r=new H({linewidth:2.4,worldUnits:!1,color:e.color,transparent:!0,opacity:.55,depthTest:!0,depthWrite:!1,toneMapped:!1,fog:!1}),a=new ye(t,r);return a.onBeforeRender=e=>{e.getViewport(s),r.resolution.set(s.z,s.w),r.linewidth=2.4*s.w/720},a.name=e.name,a.frustumCulled=!1,a.visible=!1,i.add(a),{line:a,position:n,definition:e}}),d=!1;function p(e){if(d)return;t.updateMatrixWorld(),r.group.visible&&c();let n=e===1||e===6,o=e===2||e===4,s=e===2;if(i.visible=r.group.visible&&(n||o||s),u[0].line.visible=i.visible&&n,u[1].line.visible=i.visible&&o,u[2].line.visible=i.visible&&s,!i.visible)return;r.group.updateWorldMatrix(!0,!1);let l=110*Math.tan(C.degToRad(t.fov*.5))/t.zoom;for(let e of u){if(!e.line.visible)continue;let n=e.position.array,i=e.definition;for(let e=0;e<2;e++){let r=e===0?i.start:i.bend;a.set((r[0]/640-1)*l*t.aspect,(1-r[1]/360)*l,-110).applyMatrix4(t.matrixWorld),a.toArray(n,e*3),e===1&&a.toArray(n,6)}a.copy(i.anchor).applyMatrix4(r.group.matrixWorld),a.toArray(n,9),e.position.needsUpdate=!0}}function m(){if(!d){d=!0,i.removeFromParent();for(let{line:e}of u)e.geometry.dispose(),e.material.dispose();i.clear()}}return{object:i,update:p,dispose:m}}var Se=82,Ce=[`label`,`data`],we={flNetwork:`network`,flRisk:`flowerRisk`};async function Te({scene:e,camera:t,renderer:n,build:r=async(e,t)=>t()}){let i=new o;i.name=`DS26 · Flower network`,i.position.x=Se,i.updateMatrixWorld(!0);let a=M(),s,c,l;try{s=await F(i,a,r),c=await r(`Flower risk`,()=>de(s,{palette:j})),l=await r(`Flower leaders`,()=>xe(e,t,s));let o=null,u=``,d=`hero`,p=0,m=!1,h=!1,g=new f,_=()=>({x:0,y:0,visible:!1}),v={network:{sites:s.anchors.sites.map(()=>({label:_(),data:_()})),central:_(),roundBase:_(),round:1,phase:`overview`,done:!1},risk:Object.fromEntries(Object.keys(c.anchors).map(e=>[e,_()])),station:``,page:0},y=()=>u===`network`&&d===`hero`?p:-1;function b(e,n,r,i=!0){g.copy(e).applyMatrix4(n).project(t),r.x=(g.x+1)*640,r.y=(1-g.y)*360,r.visible=i&&g.z>-1&&g.z<1}function x(){t.updateMatrixWorld(),s.group.updateMatrixWorld(!0);let e=s.group.matrixWorld;s.anchors.sites.forEach((t,n)=>{for(let r of Ce)b(t[r],e,v.network.sites[n][r])}),b(s.anchors.central,e,v.network.central),b(s.anchors.roundBase||s.anchors.central,e,v.network.roundBase),v.network.round=s.anchors.round||1,v.network.phase=s.anchors.phase||`overview`,v.network.done=!!s.anchors.done;for(let t of Object.keys(c.anchors))b(c.anchors[t],e,v.risk[t],u===`flowerRisk`);v.station=u,E(v)}return{id:`ds26Network`,object:i,anchors:{},shadowInterval:.5,depthCues:!1,subjects:{flConstellation:s.group},async prepare(r){s.prepare(r),c.prepare(r),o=N(n,e,t),await o.prepare(s.highlights.all)},setStep(e){let t=we[e.shot??e.station]||``,n=!!t&&!h&&!i.visible,r=!!e.reduced||!!e.preparing||n;if(m=!!e.reduced,d=e.mood||`hero`,v.page=e.page,h=!!t,u=t||u,p=t?e.step:-1,t||(u=``),u===`flowerRisk`?c.setStep(p,!0,r):c.diagnostics.active?m||e.preparing||!i.visible?(c.setStep(0,!1,!0),s.setStep(-1),s.setStep(y())):h&&c.leave():s.setStep(y()),l.update(h?y():-1),o){let e=u===`flowerRisk`?c.outlineGroups:u===`network`&&d===`hero`?s.outlineGroups:[];u===`network`&&d===`hero`?o.setFade(.32,.2):o.setFade(.14,.09),o.setGroups(e,r)}},update(e,t){c.diagnostics.active?(c.update(e,t,m),c.diagnostics.active||(s.resync(t),s.setStep(y()))):s.update(t,m),l.update(h?y():-1),h&&x()},renderOverlay(e){o?.overlay(e,m)},resize(e,t,n){o?.resize(e,t,n)},dispose(){o?.dispose(),l.dispose(),c.dispose(),s.dispose(),i.removeFromParent()}}}catch(e){throw l?.dispose(),c?.dispose(),s?.dispose(),i.removeFromParent(),e}}Te.constructionSteps=F.constructionSteps+2;export{we as DS26_NETWORK_SHOTS,Te as createDs26NetworkScene};