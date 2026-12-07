import{At as e,Dr as t,Dt as n,Fr as r,Gn as i,L as a,Or as o,T as s,W as c,Y as l,Zn as u,f as d,hr as f,jt as p,kr as m,kt as h,nt as g,or as _,ot as v,pt as y,tt as b,u as x,vr as S,x as C}from"./talk40-pace-C84E1diZ.js";import{i as w,r as T}from"./three.module-DvpZSasv.js";import{t as E}from"./state-DgYyDAVJ.js";import{r as D}from"./resources-B69f_-rq.js";import{h as ee,m as te}from"./renderer-DiJw4VHm.js";import{t as O}from"./BufferGeometryUtils-D5U7_-1K.js";import{v as ne}from"./models-D79njlTh.js";import{a as re,n as k,r as A,t as ie}from"./traffic-D5WSQlkg.js";import{n as j,t as M}from"./platform-NB5J-N5A.js";import{t as N}from"./silhouette-DYYJWkrv.js";function ae(e){if(e.parts?.rack&&e.parts?.data)return{partitionData:!1,source:`vendor`};let t=e.object.getObjectByName(`supernode-rack-and-local-data`);if(!t)throw Error(`Cannot partition SuperNode: expected combined assembly is absent`);if(t.userData.worldDataPartition)return t.userData.worldDataPartition;let n=[],r=0,i=0,a=0,o=[1/0,1/0,1/0,-1/0,-1/0,-1/0];t.traverse(e=>{if(!e.isMesh)return;let t=e.geometry,s=t.getAttribute(`position`);if(t.index||!s||s.count%3||!e.matrix.equals(new h))throw Error(`Cannot partition SuperNode: expected baked, nonindexed triangles`);let c=new Float32Array(s.count);for(let e=0;e<s.count;e+=3){let t=0;for(let n=e;n<e+3;n++){let e=s.getX(n),r=s.getY(n),i=s.getZ(n);if(!Number.isFinite(e+r+i))throw Error(`Cannot partition SuperNode: nonfinite vertex`);o[0]=Math.min(o[0],e),o[1]=Math.min(o[1],r),o[2]=Math.min(o[2],i),o[3]=Math.max(o[3],e),o[4]=Math.max(o[4],r),o[5]=Math.max(o[5],i),e>.375&&r<1.52&&i>-.04&&t++}t===3?(c[e]=c[e+1]=c[e+2]=1,i++):t&&a++,r++}n.push({geometry:t,ids:c})});let s=[-1.0035,.065,-.899460435,1.041,3.082,.7945];if(r!==34704||i<8320||i>8420||a!==26||o.some((e,t)=>Math.abs(e-s[t])>1e-4))throw Error(`SuperNode partition requires review: ${r} triangles, ${i} data, ${a} boundary`);for(let{geometry:e,ids:t}of n)e.setAttribute(`worldDataPart`,new d(t,1));let c={partitionData:!0,source:`host triangle IDs`,triangles:r,dataTriangles:i,mixedTriangles:a};return t.userData.worldDataPartition=c,c}function P(e,t,n=24){let r=[];for(let a=0;a<n;a++)r.push(new i(e,t,n===8?9:3,1,(n-1-a)*Math.PI*2/n+.028,Math.PI*2/n-.056));let a=O(r,!1);a.rotateX(-Math.PI/2);for(let e of r)e.dispose();return a}function oe(t,n,r,i,a=0,o=0,s=24){let c=P(n,r,s),l=new e(c.clone(),new p({color:i,transparent:!0,opacity:.12,depthTest:!0,depthWrite:!1,toneMapped:!1})),d=n-.16,f=r+.16,m=new e(P(d,f,s),new u({transparent:!0,depthTest:!0,depthWrite:!1,blending:2,toneMapped:!1,uniforms:{color:{value:new C(i)},inner:{value:d},outer:{value:f}},vertexShader:`varying vec2 ringPoint; void main(){ringPoint=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform vec3 color;uniform float inner;uniform float outer;varying vec2 ringPoint;void main(){float r=length(ringPoint);float alpha=smoothstep(inner,inner+.16,r)*(1.-smoothstep(outer-.16,outer,r))*.36;gl_FragColor=vec4(color,alpha);
#include <colorspace_fragment>
}`})),h=new e(c,new p({color:new C(i).lerp(new C(16777215),.35),transparent:!0,opacity:1,depthTest:!0,depthWrite:!1,toneMapped:!1}));l.name=n<4?`Training ring base`:`Round ring base`,m.name=n<4?`Training ring halo`:`Round ring halo`,h.name=n<4?`Training ring core`:`Round ring core`;for(let e of[l,m,h])e.position.set(a,.26,o),t.add(e);return{base:l,halo:m,core:h,count:s,indicesPerDash:s===8?54:18}}function se(e,t,r){e.base.visible=e.halo.visible=e.core.visible=t;let i=Math.floor(n.clamp(r,0,1)*e.count)*e.indicesPerDash;e.core.geometry.setDrawRange(0,i),e.halo.geometry.setDrawRange(0,i)}function*ce(t,r){let i=new l;i.name=`Flower · six-node server constellation`,i.position.set(-82,0,0),t.add(i);let a=[],c=[],d=[],p=[];try{let t=!1,l=new C(j.global),m=new C(j.training),h=new C(9345448);function g(e,n,s=!1){let c=ne(s?`superlink`:`supernode`);if(!s){t=ae(c).partitionData||t;let e=c.object.getObjectByName(`Training progress`);e&&(e.visible=!1)}let l=new x().setFromObject(c.parts?.rack||c.object),u=new o((l.min.x+l.max.x)*.5,l.max.y,(l.min.z+l.max.z)*.5),f=(s?8.3:5.8)/c.size.h,m=s?6:4.6;return c.object.scale.setScalar(f),c.object.position.set(e,.2,n),c.object.updateMatrix(),i.add(c.object),a.push(c),p.push(r(i,{radius:m,x:e,z:n,topY:.2})),s||d.push(oe(i,3.71,3.99,j.training,e,n)),{label:c.anchors.label.clone().applyMatrix4(c.object.matrix),data:new o(e+2.45,1.6,n+.1),beam:c.anchors.port.clone().applyMatrix4(c.object.matrix),top:u.applyMatrix4(c.object.matrix)}}for(let e=0;e<6;e++){yield`Flower site`;let t=Math.PI/6+e*Math.PI/3;c.push(g(Math.sin(t)*21,Math.cos(t)*21))}yield`Flower coordinator`;let _=g(0,0,!0),v=oe(i,5.14,5.47,j.global,0,0,8),y=[];for(let t=0;t<6;t++){yield`Flower connection`;let n=_.top.clone(),r=c[t].top.clone(),a=n.clone(),o=r.clone();a.y=o.y=Math.max(n.y,r.y)+3.2;let l=new s(n,a,o,r),d={color:{value:new C(j.global)},progress:{value:.5},pulseActive:{value:0},steady:{value:0},direction:{value:1},opacity:{value:1}};function p(e){return new u({transparent:!0,depthWrite:!1,depthTest:!0,blending:2,toneMapped:!1,uniforms:{...d,aura:{value:+!!e}},vertexShader:k,fragmentShader:ie})}let m=new e(new f(l,56,.24,6,!1),p(!1)),h=new e(new f(l,56,.84,6,!1),p(!0));i.add(m,h),m.userData.route={start:n,controlStart:a,controlEnd:o,end:r},y.push({curve:l,uniforms:d,tube:m,aura:h,phase:t/6,duration:l.getLength()/10})}yield`Flower model glyphs`;let b=ee(i,y.length,{name:`Flower round message lights`}),S=new o;function w(){b.clear(),b.object.visible=!1;for(let e=0;e<y.length;e++){let t=y[e],n=t.uniforms;!t.tube.visible||n.pulseActive.value*n.opacity.value<=.001||(t.curve.getPointAt(n.progress.value,S),b.set(e,S,.24,n.color.value,n.pulseActive.value*n.opacity.value),b.object.visible=!0)}b.commit()}let T=y.reduce((e,t)=>Math.max(e,t.duration),0),E=.3,D=T*2+E+.75;i.userData.motion={worldUnitsPerSecond:10,roundSeconds:D,rounds:8};let te=A(),O=A(2.8),M=re(te,O,j.global);M.name=`Global model · shared lattice glyph`,M.position.set(0,12.4,0),M.scale.setScalar(2.8),i.add(M);let N=c.map((e,t)=>{let n=re(te,O,j.training);return n.name=`Local model ${t+1}`,n.position.copy(e.top),n.position.y+=2.2,n.scale.setScalar(1.6),i.add(n),n}),P={sites:c.map(e=>({label:e.label,data:e.data,top:e.top})),central:_.top,roundBase:new o(0,-3.2,5.8),round:1,phase:`overview`,done:!1},ce={objects:[],color:new C(j.global)},F=[],le=[a[6].object],I=a.slice(0,6).map(e=>e.object),L=a.slice(0,6).map(e=>e.parts?.rack||e.object),R=a.slice(0,6).map(e=>e.parts?.data).filter(Boolean),ue=[{objects:le,color:j.global}],de=[{objects:L,color:j.highlight,partitionData:t,dataPart:0}],z=[{objects:L,color:j.highlight,partitionData:t},{objects:R,color:j.data}],B=[`send`,`train`,`return`,`merge`],V=F,H=0,U=0,W=0,G=!0,K=0,q=!1;function J(e){H!==e&&(G=!0),H=Math.min(e,6),ce.objects=H===1||H===6?le:H===2||H===4?I:F,V=H===1||H===6?ue:H===2?z:H===4?de:F,ce.color.set(H===2||H===4?j.highlight:j.global),fe(W,!0,!0)}function fe(e,t=!1,r=!1){let o=Math.max(0,Math.min(1,e-W)),s=Math.min(.05,o);W=e,G&&=(U=e,!1),t||(K+=o),r||(i.rotation.y=t?0:Math.sin(K*Math.PI/24)*Math.PI/9);let c=Math.max(0,e-U),u=H===6,f=H===1,p=u?t&&!r?8:Math.min(8,Math.floor(c/D)):0,g=u&&p===8,_=u&&!g?c-p*D:0,b=!u||g?-1:_<T?0:_<T+E?1:_<T*2+E?2:3,x=H===3||u&&b===0,S=H===4||u&&b===1,C=H===5||u&&b===2,ee=u&&b===3;for(let r=0;r<d.length;r++){let i=t?.72+r*.035:u?n.clamp(_/D-r*.01,0,1):(c/3+r*.09)%1;se(d[r],S||u&&!g,i),a[r].setActivity(S?1:x||C||f?.42:.12),a[r].setTraining(0),a[r].update(t?0:s,t?1.5:e),N[r].visible=H>=4,N[r].rotation.set(.18,t?.4:e*.35+r*.25,.12)}for(let i of y){let a=i.uniforms;i.tube.visible=i.aura.visible=H>0;let s=t?.45:(c/i.duration+i.phase)%1,d=C,p=x||C;if(f)d=!1,p=!1;else if(u&&p){let e=x?_:_-T-E;s=n.clamp(e/i.duration,0,1),p=e<i.duration}a.pulseActive.value=+!!p,a.steady.value=f?t?.7:.7+Math.sin(e*1.3)*.045:0,p&&(a.progress.value=d?1-s:s,a.direction.value=d?-1:1),a.color.value.lerp(p||f?C?m:l:h,t&&!r?1:1-Math.exp(-o*10)),a.opacity.value=H===0?0:f&&(!t||r)?n.clamp(c/.3,0,1):S?.65:g?.5:1}w(),a[6].setActivity(x||ee||f?1:.22),a[6].setCore(.6),a[6].update(t?0:s,t?1.5:e),se(v,u,p/8),i.userData.completedRounds=P.completedRounds=p,i.userData.round=P.round=u?Math.min(8,p+1):1,P.phase=H===0?`overview`:g?`done`:u?B[b]:f?`orchestrate`:x?`send`:S?`train`:C?`return`:`explain`,P.done=g,M.visible=H===3||H>=5,M.rotation.set(.18,t||g?.4:e*.2,.12),M.scale.setScalar(2.8*(1+p*.0375)),M.userData.luminous.intensity.value=1+p*.1+(ee?.25:0)}function Y(e){for(let t of a)t.prepare(e)}function X(){if(!q){q=!0,b.dispose();for(let e of a)e.dispose()}}J(0);let pe={central:le,nodes:I,racks:L,data:R,all:a.map(e=>e.object)},me={units:a,nodes:c,central:_,links:y,platforms:p,globalModel:M,localModels:N,rings:d,centralRing:v,partitionData:t,syncMessageGlow:w};function he(e){W=e}return{group:i,anchors:P,highlights:pe,riskParts:me,outlineSelection:ce,get outlineGroups(){return V},setStep:J,update:fe,resync:he,prepare:Y,dispose:X}}catch(e){for(let e of a)e.object.removeFromParent(),e.dispose();for(let e of p)e.removeFromParent();throw D(i),i.removeFromParent(),e}}async function F(e,t=M(),n=async(e,t)=>t()){let r=ce(e,t);try{let e=r.next();for(;!e.done;)e=await n(e.value,()=>r.next());return e.value}catch(e){r.throw(e)}finally{r.return()}}F.constructionSteps=14;var le=n.clamp,I=e=>{let t=le(e,0,1);return t*t*(3-2*t)},L=`#FF4D5E`,R=1,ue=1.6;function de(t,{palette:n=j}={}){let r=t.riskParts;if(!r)throw Error(`Flower risk requires the constellation riskParts handles`);let i=new l;i.name=`Flower · two patient-data risks`,i.visible=!1,t.group.add(i);let a=new Set,c=new Set,d=e=>(a.add(e),e),p=e=>(c.add(e),e),m=n.data||j.data,h=n.training||j.training,g=new C(L),_=new C(h),v=r.links[R].tube.userData.route,y=new s(v.start.clone(),v.controlStart.clone(),v.controlEnd.clone(),v.end.clone());y.v1.y-=1.3,y.v2.y-=1.3;let b=new o(-3.7,7.8,2.7),x={color:{value:new C(L)},progress:{value:.5},pulse:{value:0},direction:{value:1},opacity:{value:1}};function S(e){return p(new u({transparent:!0,depthWrite:!1,depthTest:!0,blending:2,toneMapped:!1,uniforms:{...x,halo:{value:+!!e}},vertexShader:`varying float along;varying vec3 n;varying vec3 v;void main(){along=uv.x;vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=-p.xyz;gl_Position=projectionMatrix*p;}`,fragmentShader:te+`uniform vec3 color;uniform float progress;uniform float pulse;uniform float direction;uniform float opacity;uniform float halo;varying float along;varying vec3 n;varying vec3 v;void main(){float delta=(progress-along)*direction;float head=exp(-pow((along-progress)/.068,2.));float tail=step(0.,delta)*(1.-smoothstep(0.,.19,delta));float light=max(head,tail*.65)*pulse;float soft=pow(abs(dot(normalize(n),normalize(v))),1.7);float a=mix(.28+.72*light,(.1+.35*light)*soft,halo)*opacity;gl_FragColor=vec4(messageTint(color,head*pulse),a);
#include <colorspace_fragment>
}`}))}let w=new e(d(new f(y,64,.19,7,!1)),S(!1)),T=new e(d(new f(y,64,.65,7,!1)),S(!0));w.name=`Risk connection · red light tube`,T.name=`Risk connection · soft aura`,i.add(w,T);let E=ee(i,1,{name:`Flower risk message light`}),D=new o,O=[],ne=[],re=new Map,k=[];function A(e){O.push({target:e,visible:e.visible})}for(let e=0;e<7;e++)if(A(r.units[e].object),A(r.platforms[e]),e!==R&&e!==6)for(let t of[r.units[e].object,r.platforms[e]])t.traverse(e=>{if(!e.isMesh||!e.material)return;let t=e.material;function n(e){let t=re.get(e);if(!t){let n=e.clone();n.onBeforeCompile=e.onBeforeCompile,n.customProgramCacheKey=e.customProgramCacheKey,n.transparent=!0,n.depthWrite=!1,t={copy:n,opacity:e.opacity},re.set(e,t),c.add(n)}return t.copy}ne.push({child:e,original:t,replacement:Array.isArray(t)?t.map(n):n(t)})});let ie=[];for(let e=0;e<r.links.length;e++){let t=r.links[e];ie.push({link:t,opacity:t.uniforms.opacity.value,tubeVisible:t.tube.visible,auraVisible:t.aura.visible}),A(t.tube),A(t.aura)}let M=[r.centralRing.base,r.centralRing.halo,r.centralRing.core,r.globalModel,...r.localModels];for(let e of r.rings)M.push(e.base,e.halo,e.core);for(let e of M)A(e),k.push({target:e,visible:!1,scale:e.scale.clone()});let N=Array.from(re.values()),ae=[],P=[{objects:[r.units[6].object],color:L}],oe=r.units[R].parts?.rack||r.units[R].object,se=r.units[R].parts?.data,ce=[{objects:[r.units[6].object,oe],color:L,partitionData:r.partitionData}],F=[{objects:[oe],color:L,partitionData:r.partitionData,dataPart:0}];se?F.push({objects:[se],color:m}):F.push({objects:[oe],color:m,partitionData:r.partitionData,dataPart:1});let de={central:r.central.top.clone(),node:r.nodes[R].top.clone(),reconstruction:b},z={active:!1,step:0,phase:`closeup`,fade:0,code:!1,records:0,update:!1},B=!1,V=!1,H=0,U=0,W=0,G=0,K=!1,q=ae;function J(e,n,a=!1){let o=le(Math.floor(e||0),0,2),s=!!n;if(s&&!B){for(let e of O)e.visible=e.target.visible;for(let e of ie)e.opacity=e.link.uniforms.opacity.value,e.tubeVisible=e.link.tube.visible,e.auraVisible=e.link.aura.visible;for(let e of ne)e.child.material=e.replacement;for(let e of k)e.visible=e.target.visible,e.scale.copy(e.target.scale);G=t.group.rotation.y,W=+!!a;for(let e=0;e<7;e++)r.units[e].object.visible=!0,r.platforms[e].visible=!0;U=0}else if(!s&&B){for(let e of ne)e.child.material=e.original;for(let e of k)e.target.scale.copy(e.scale);for(let e of O)e.target.visible=e.visible;for(let e of ie)e.link.uniforms.opacity.value=e.opacity;r.syncMessageGlow(),t.group.rotation.y=G}V=!1,H!==o&&(U=0),B=s,H=o,i.visible=B,q=B?H===0?ce:H===1?F:P:ae,z.active=B,z.step=H,z.leaving=V,Y(0,0,a)}function fe(e=!1){if(B){if(e){J(0,!1,!0);return}V=!0,z.leaving=!0,H!==0&&(H=0,U=0,z.step=0),q=ae}}function Y(e,n,i=!1){if(!B||K)return;let a=i?0:Math.max(0,Number.isFinite(e)?e:0);if(U+=a,V){if(W=i?0:Math.max(0,W-a/ue),W<=0){J(0,!1,!0);return}}else W=i?1:Math.min(1,W+a/ue);let o=1-I(W);for(let e=0;e<k.length;e++){let t=k[e];t.target.scale.copy(t.scale).multiplyScalar(Math.max(o,.001)),t.target.visible=t.visible&&o>.002}t.group.rotation.y=G*o;for(let e=0;e<N.length;e++)N[e].copy.opacity=N[e].opacity*o;for(let e=0;e<6;e++)e!==R&&(r.units[e].object.visible=r.platforms[e].visible=o>.002);for(let e=0;e<ie.length;e++){let t=ie[e];t.link.uniforms.opacity.value=t.opacity*o,t.link.tube.visible=t.tubeVisible&&o>.002,t.link.aura.visible=t.auraVisible&&o>.002}if(r.syncMessageGlow(),x.opacity.value=I(W),x.pulse.value=0,x.color.value.copy(g),z.phase=`closeup`,z.code=!1,z.records=0,z.update=!1,z.fade=o,H===1){let e=i?1:U%5.6;e<1.7?(x.pulse.value=1,x.direction.value=1,x.progress.value=I(e/1.7),z.phase=`code-to-node`,z.code=!0):e<2.3?(z.phase=`code-runs`,z.code=!0):e<4?(x.pulse.value=1,x.direction.value=-1,x.progress.value=1-I((e-2.3)/1.7),z.phase=`records-return`,z.records=1):z.phase=`records-extracted`}else if(H===2){let e=i?1:U%5.2;if(e<1.9)x.color.value.copy(g).lerp(_,I(e/.3)),x.pulse.value=1,x.direction.value=-1,x.progress.value=1-I(e/1.9),z.phase=`update-return`,z.update=!0;else if(e<3.4){let t=I((e-1.9)/1.5);x.color.value.copy(_).lerp(g,t),z.phase=`update-inversion`}else z.phase=`records-reconstructed`}E.clear(),E.object.visible=x.pulse.value*x.opacity.value>.001,E.object.visible&&(y.getPointAt(x.progress.value,D),E.set(0,D,.19,x.color.value,x.pulse.value*x.opacity.value)),E.commit(),r.units[R].setActivity(H===1?.9:.2),r.units[R].update(Math.min(.1,a),i?1.5:n),r.units[6].setActivity(H===2?.9:.3),r.units[6].update(Math.min(.1,a),i?1.5:n)}function X(e){for(let t of c)for(let n of Object.keys(t))t[n]?.isTexture&&e.initTexture(t[n])}function pe(){J(0,!0,!1),W=.5,Y(0,0,!1)}function me(){if(!K){J(0,!1,!0),K=!0,E.dispose(),i.removeFromParent();for(let e of a)e.dispose();for(let e of c)e.dispose()}}return{object:i,anchors:de,diagnostics:z,setStep:J,leave:fe,update:Y,prepare:X,prepareFade:pe,dispose:me,get outlineGroups(){return q},get settled(){return!B||!V&&W>=1}}}var z=new x,B=new o,V=class extends b{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type=`LineSegmentsGeometry`,this.setIndex([0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5]),this.setAttribute(`position`,new c([-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],3)),this.setAttribute(`uv`,new c([-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new g(t,6,1);return this.setAttribute(`instanceStart`,new v(n,3,0)),this.setAttribute(`instanceEnd`,new v(n,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new g(t,6,1);return this.setAttribute(`instanceColorStart`,new v(n,3,0)),this.setAttribute(`instanceColorEnd`,new v(n,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new r(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new x);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),z.setFromBufferAttribute(t),this.boundingBox.union(z))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let r=0;for(let i=0,a=e.count;i<a;i++)B.fromBufferAttribute(e,i),r=Math.max(r,n.distanceToSquared(B)),B.fromBufferAttribute(t,i),r=Math.max(r,n.distanceToSquared(B));this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.`,this)}}toJSON(){}};w.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new t(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}},T.line={uniforms:S.merge([w.common,w.fog,w.line]),vertexShader:`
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
		`};var H=class extends u{constructor(e){super({type:`LineMaterial`,uniforms:S.clone(T.line.uniforms),vertexShader:T.line.vertexShader,fragmentShader:T.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return`WORLD_UNITS`in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS=``:delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return`USE_DASH`in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH=``:delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return`USE_ALPHA_TO_COVERAGE`in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE=``:delete this.defines.USE_ALPHA_TO_COVERAGE)}},U=new m,W=new o,G=new o,K=new m,q=new m,J=new m,fe=new o,Y=new h,X=new y,pe=new o,me=new x,he=new _,Z=new m,Q,$;function ge(e,t,n){return Z.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),Z.multiplyScalar(1/Z.w),Z.x=$/n.width,Z.y=$/n.height,Z.applyMatrix4(e.projectionMatrixInverse),Z.multiplyScalar(1/Z.w),Math.abs(Math.max(Z.x,Z.y))}function _e(e,t){let n=e.matrixWorld,r=e.geometry,i=r.attributes.instanceStart,a=r.attributes.instanceEnd,s=Math.min(r.instanceCount,i.count);for(let r=0,c=s;r<c;r++){X.start.fromBufferAttribute(i,r),X.end.fromBufferAttribute(a,r),X.applyMatrix4(n);let s=new o,c=new o;Q.distanceSqToSegment(X.start,X.end,c,s),c.distanceTo(s)<$*.5&&t.push({point:c,pointOnLine:s,distance:Q.origin.distanceTo(c),object:e,face:null,faceIndex:r,uv:null,uv1:null})}}function ve(e,t,r){let i=t.projectionMatrix,a=e.material.resolution,s=e.matrixWorld,c=e.geometry,l=c.attributes.instanceStart,u=c.attributes.instanceEnd,d=Math.min(c.instanceCount,l.count),f=-t.near;Q.at(1,J),J.w=1,J.applyMatrix4(t.matrixWorldInverse),J.applyMatrix4(i),J.multiplyScalar(1/J.w),J.x*=a.x/2,J.y*=a.y/2,J.z=0,fe.copy(J),Y.multiplyMatrices(t.matrixWorldInverse,s);for(let t=0,c=d;t<c;t++){if(K.fromBufferAttribute(l,t),q.fromBufferAttribute(u,t),K.w=1,q.w=1,K.applyMatrix4(Y),q.applyMatrix4(Y),K.z>f&&q.z>f)continue;if(K.z>f){let e=K.z-q.z,t=(K.z-f)/e;K.lerp(q,t)}else if(q.z>f){let e=q.z-K.z,t=(q.z-f)/e;q.lerp(K,t)}K.applyMatrix4(i),q.applyMatrix4(i),K.multiplyScalar(1/K.w),q.multiplyScalar(1/q.w),K.x*=a.x/2,K.y*=a.y/2,q.x*=a.x/2,q.y*=a.y/2,X.start.copy(K),X.start.z=0,X.end.copy(q),X.end.z=0;let c=X.closestPointToPointParameter(fe,!0);X.at(c,pe);let d=n.lerp(K.z,q.z,c),p=d>=-1&&d<=1,m=fe.distanceTo(pe)<$*.5;if(p&&m){X.start.fromBufferAttribute(l,t),X.end.fromBufferAttribute(u,t),X.start.applyMatrix4(s),X.end.applyMatrix4(s);let n=new o,i=new o;Q.distanceSqToSegment(X.start,X.end,i,n),r.push({point:i,pointOnLine:n,distance:Q.origin.distanceTo(i),object:e,face:null,faceIndex:t,uv:null,uv1:null})}}}var ye=class extends e{constructor(e=new V,t=new H({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type=`LineSegments2`}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,r=new Float32Array(2*t.count);for(let e=0,i=0,a=t.count;e<a;e++,i+=2)W.fromBufferAttribute(t,e),G.fromBufferAttribute(n,e),r[i]=i===0?0:r[i-1],r[i+1]=r[i]+W.distanceTo(G);let i=new g(r,2,1);return e.setAttribute(`instanceDistanceStart`,new v(i,1,0)),e.setAttribute(`instanceDistanceEnd`,new v(i,1,1)),this}raycast(e,t){let n=this.material.worldUnits,r=e.camera;r===null&&!n&&console.error(`LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.`);let i=e.params.Line2===void 0?0:e.params.Line2.threshold||0;Q=e.ray;let a=this.matrixWorld,o=this.geometry,s=this.material;$=s.linewidth+i,o.boundingSphere===null&&o.computeBoundingSphere(),he.copy(o.boundingSphere).applyMatrix4(a);let c;if(c=n?$*.5:ge(r,Math.max(r.near,he.distanceToPoint(Q.origin)),s.resolution),he.radius+=c,Q.intersectsSphere(he)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),me.copy(o.boundingBox).applyMatrix4(a);let l;l=n?$*.5:ge(r,Math.max(r.near,me.distanceToPoint(Q.origin)),s.resolution),me.expandByScalar(l),Q.intersectsBox(me)!==!1&&(n?_e(this,t):ve(this,r,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(U),this.material.uniforms.resolution.value.set(U.z,U.w))}};function be(e,t){let n=t.group.children.find(e=>e.userData.platform&&Math.abs(e.position.x)<.001&&Math.abs(e.position.z)<.001);if(!n||!t.anchors.roundBase)return()=>{};let r=[];for(let e of n.children){let t=e.geometry?.parameters;e.isMesh&&t?.radiusTop!==void 0&&(r.push({mesh:e,radius:t.radiusTop,y:t.height/2,segments:t.radialSegments,start:t.thetaStart}),r.push({mesh:e,radius:t.radiusBottom,y:-t.height/2,segments:t.radialSegments,start:t.thetaStart}))}let i=new o,a=new o,s=new o,c=new o;return function(){n.updateWorldMatrix(!0,!0),e.getWorldPosition(i),n.worldToLocal(i);let o=Math.atan2(i.x,i.z),l=Math.sin(o),u=Math.cos(o),d=1/0;for(let t of r){let n=Math.PI*2/t.segments,r=(Math.floor((o-t.start)/n)+.5)*n+t.start,i=t.radius*Math.cos(n*.5)/Math.cos(o-r);a.set(l*i,t.y,u*i).applyMatrix4(t.mesh.matrixWorld),s.copy(a).project(e),s.y<d&&(d=s.y,c.copy(a))}t.anchors.roundBase.copy(c),t.group.worldToLocal(t.anchors.roundBase)}}function xe(e,t,r){let i=new l;i.name=`Flower label leaders · scene occlusion`,i.visible=!1,e.add(i);let s=new o,c=new m,u=be(t,r),d=[{name:`SuperLink leader`,start:[390,174],bend:[424,194],anchor:r.anchors.central,color:j.global},{name:`SuperNode leader`,start:[1026,183],bend:[1026,210],anchor:r.anchors.sites[1].label,color:j.highlight},{name:`Data leader`,start:[1080,235],bend:[1060,254],anchor:r.anchors.sites[1].data,color:j.data}].map(e=>{let t=new V().setPositions(new Float32Array(12)),n=t.attributes.instanceStart.data;n.setUsage(a);let r=new H({linewidth:2.4,worldUnits:!1,color:e.color,transparent:!0,opacity:.55,depthTest:!0,depthWrite:!1,toneMapped:!1,fog:!1}),o=new ye(t,r);return o.onBeforeRender=e=>{e.getViewport(c),r.resolution.set(c.z,c.w),r.linewidth=2.4*c.w/720},o.name=e.name,o.frustumCulled=!1,o.visible=!1,i.add(o),{line:o,position:n,definition:e}}),f=!1;function p(e){if(f)return;t.updateMatrixWorld(),r.group.visible&&u();let a=e===1||e===6,o=e===2||e===4,c=e===2;if(i.visible=r.group.visible&&(a||o||c),d[0].line.visible=i.visible&&a,d[1].line.visible=i.visible&&o,d[2].line.visible=i.visible&&c,!i.visible)return;r.group.updateWorldMatrix(!0,!1);let l=110*Math.tan(n.degToRad(t.fov*.5))/t.zoom;for(let e of d){if(!e.line.visible)continue;let n=e.position.array,i=e.definition;for(let e=0;e<2;e++){let r=e===0?i.start:i.bend;s.set((r[0]/640-1)*l*t.aspect,(1-r[1]/360)*l,-110).applyMatrix4(t.matrixWorld),s.toArray(n,e*3),e===1&&s.toArray(n,6)}s.copy(i.anchor).applyMatrix4(r.group.matrixWorld),s.toArray(n,9),e.position.needsUpdate=!0}}function h(){if(!f){f=!0,i.removeFromParent();for(let{line:e}of d)e.geometry.dispose(),e.material.dispose();i.clear()}}return{object:i,update:p,dispose:h}}var Se=82,Ce=[`label`,`data`],we={flNetwork:`network`,flRisk:`flowerRisk`};async function Te({scene:e,camera:t,renderer:n,build:r=async(e,t)=>t()}){let i=new l;i.name=`DS26 · Flower network`,i.position.x=Se,i.updateMatrixWorld(!0);let a=M(),s,c,u;try{s=await F(i,a,r),c=await r(`Flower risk`,()=>de(s,{palette:j})),u=await r(`Flower leaders`,()=>xe(e,t,s));let l=null,d=``,f=`hero`,p=0,m=!1,h=!1,g=new o,_=()=>({x:0,y:0,visible:!1}),v={network:{sites:s.anchors.sites.map(()=>({label:_(),data:_()})),central:_(),roundBase:_(),round:1,phase:`overview`,done:!1},risk:Object.fromEntries(Object.keys(c.anchors).map(e=>[e,_()])),station:``,page:0},y=()=>d===`network`&&f===`hero`?p:-1;function b(e,n,r,i=!0){g.copy(e).applyMatrix4(n).project(t),r.x=(g.x+1)*640,r.y=(1-g.y)*360,r.visible=i&&g.z>-1&&g.z<1}function x(){t.updateMatrixWorld(),s.group.updateMatrixWorld(!0);let e=s.group.matrixWorld;s.anchors.sites.forEach((t,n)=>{for(let r of Ce)b(t[r],e,v.network.sites[n][r])}),b(s.anchors.central,e,v.network.central),b(s.anchors.roundBase||s.anchors.central,e,v.network.roundBase),v.network.round=s.anchors.round||1,v.network.phase=s.anchors.phase||`overview`,v.network.done=!!s.anchors.done;for(let t of Object.keys(c.anchors))b(c.anchors[t],e,v.risk[t],d===`flowerRisk`);v.station=d,E(v)}return{id:`ds26Network`,object:i,anchors:{},shadowInterval:.5,depthCues:!1,subjects:{flConstellation:s.group},async prepare(r){s.prepare(r),c.prepare(r),l=N(n,e,t),await l.prepare(s.highlights.all)},setStep(e){let t=we[e.shot??e.station]||``,n=!!t&&!h&&!i.visible,r=!!e.reduced||!!e.preparing||n;if(m=!!e.reduced,f=e.mood||`hero`,v.page=e.page,h=!!t,d=t||d,p=t?e.step:-1,t||(d=``),d===`flowerRisk`?c.setStep(p,!0,r):c.diagnostics.active?m||e.preparing||!i.visible?(c.setStep(0,!1,!0),s.setStep(-1),s.setStep(y())):h&&c.leave():s.setStep(y()),u.update(h?y():-1),l){let e=d===`flowerRisk`?c.outlineGroups:d===`network`&&f===`hero`?s.outlineGroups:[];d===`network`&&f===`hero`?l.setFade(.32,.2):l.setFade(.14,.09),l.setGroups(e,r)}},update(e,t){c.diagnostics.active?(c.update(e,t,m),c.diagnostics.active||(s.resync(t),s.setStep(y()))):s.update(t,m),u.update(h?y():-1),h&&x()},renderOverlay(e){l?.overlay(e,m)},resize(e,t,n){l?.resize(e,t,n)},dispose(){l?.dispose(),u.dispose(),c.dispose(),s.dispose(),i.removeFromParent()}}}catch(e){throw u?.dispose(),c?.dispose(),s?.dispose(),i.removeFromParent(),e}}Te.constructionSteps=F.constructionSteps+2;export{we as DS26_NETWORK_SHOTS,Te as createDs26NetworkScene};