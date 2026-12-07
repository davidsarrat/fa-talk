import{Dr as e,Mt as t,Nr as n,Rt as r,Zn as i,an as a,kr as o,vt as s,x as c}from"./talk40-pace-C84E1diZ.js";import{u as l}from"./renderer-DMYPaUDk.js";function u(u,d,f){let p=[],m=new WeakMap;d.traverse(e=>{(e.isMesh||e.isLine||e.isPoints||e.isSprite)&&(m.set(e,p.length),p.push(e))});let h=new Uint8Array(p.length),g=new Uint8Array(p.length),_=Array(p.length),v=new c,y=new o,b=new o,x=new e,S=0,C=1,w=!1,T=new n(1,1,{minFilter:r,magFilter:r,depthBuffer:!0,stencilBuffer:!1});T.texture.name=`Silhouette · opaque occlusion depth`;let E=new n(1,1,{minFilter:s,magFilter:s,depthBuffer:!0,stencilBuffer:!1});E.texture.name=`Silhouette · selected shape and visibility`;let D=new t({depthPacking:a,side:2,blending:0});D.name=`Silhouette occluder depth`;let O=new i({name:`Silhouette visible shape mask`,side:2,blending:0,uniforms:{occlusionDepth:{value:T.texture},resolution:{value:new e(1,1)},shapeId:{value:0},partitionData:{value:!1},dataPart:{value:-1}},vertexShader:`
      attribute float worldDataPart;
      varying float vWorldDataPart;
      #include <batching_pars_vertex>
      #include <morphtarget_pars_vertex>
      #include <skinning_pars_vertex>
      void main() {
        vWorldDataPart = worldDataPart;
        #include <batching_vertex>
        #include <skinbase_vertex>
        #include <begin_vertex>
        #include <morphtarget_vertex>
        #include <skinning_vertex>
        #include <project_vertex>
      }
    `,fragmentShader:`
      #include <packing>
      uniform sampler2D occlusionDepth;
      uniform vec2 resolution;
      uniform float shapeId;
      uniform bool partitionData;
      uniform float dataPart;
      varying float vWorldDataPart;
      void main() {
        if (dataPart >= 0.0 && abs(vWorldDataPart - dataPart) > 0.5) discard;
        float depth = unpackRGBAToDepth(texture2D(occlusionDepth, gl_FragCoord.xy / resolution));
        float visibleShape = step(gl_FragCoord.z, depth + 0.0000001);
        // R retains the complete projected shape. G records visible surfaces.
        // B identifies the second colour. The shared depth buffer keeps only
        // the nearest selected surface, including where two classes overlap.
        gl_FragColor = vec4(1.0, visibleShape, partitionData ? vWorldDataPart : shapeId, 1.0);
      }
    `}),k=new i({name:O.name,side:2,blending:0,vertexShader:O.vertexShader,fragmentShader:O.fragmentShader,uniforms:{occlusionDepth:O.uniforms.occlusionDepth,resolution:O.uniforms.resolution,shapeId:{value:1},partitionData:{value:!1},dataPart:{value:-1}}}),A=[O,k];for(let e of A)e.defaultAttributeValues.worldDataPart=[0];let j=new i({name:`Silhouette crisp visible edge and soft halo`,transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendEquation:100,blendSrc:201,blendDst:205,blendSrcAlpha:201,blendDstAlpha:205,toneMapped:!1,uniforms:{shapeMask:{value:E.texture},texel:{value:new e(1,1)},radius:{value:2.8},edgeColors:{value:[new c(`#7EFAFF`),new c(`#F5BE72`)]},strength:{value:1},emphasizeData:{value:!1},outerOnly:{value:new e}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform sampler2D shapeMask;
      uniform vec2 texel;
      uniform float radius;
      uniform vec3 edgeColors[2];
      uniform float strength;
      uniform bool emphasizeData;
      uniform vec2 outerOnly;
      varying vec2 vUv;
      vec2 sampleEdge(vec2 offset, vec3 center) {
        vec3 neighbour = texture2D(shapeMask, vUv + offset).rgb;
        vec2 centerClass = vec2(max(0.0, center.r - center.b), center.b);
        vec2 neighbourClass = vec2(max(0.0, neighbour.r - neighbour.b), neighbour.b);
        // Interior pixels require a visible centre; exterior pixels require a
        // visible selected neighbour. A class boundary uses the colour on its
        // own visible side, not the colour of the object hidden behind it.
        vec2 interior = center.g * max(vec2(0.0), centerClass - neighbourClass);
        vec2 exterior = neighbour.g * neighbourClass * max(0.0, 1.0 - center.r);
        return max(interior, exterior);
      }
      vec2 edgeAt(float scale, vec3 center) {
        vec2 d = texel * radius * scale;
        vec2 edge = sampleEdge(vec2(d.x, 0.0), center);
        edge = max(edge, sampleEdge(vec2(-d.x, 0.0), center));
        edge = max(edge, sampleEdge(vec2(0.0, d.y), center));
        edge = max(edge, sampleEdge(vec2(0.0, -d.y), center));
        d *= 0.70710678;
        edge = max(edge, sampleEdge(vec2(d.x, d.y), center));
        edge = max(edge, sampleEdge(vec2(-d.x, d.y), center));
        edge = max(edge, sampleEdge(vec2(d.x, -d.y), center));
        return max(edge, sampleEdge(vec2(-d.x, -d.y), center));
      }
      void main() {
        vec3 center = texture2D(shapeMask, vUv).rgb;
        vec2 edge = edgeAt(1.0, center);
        if (emphasizeData) edge.y = max(edge.y, edgeAt(1.5, center).y);
        vec2 glow = edgeAt(2.0, center) * 0.16 + edgeAt(3.3, center) * 0.045;
        if (outerOnly.x + outerOnly.y > 0.0) {
          // Moving the whole band outside preserves its full visible width.
          edge = mix(edge, edgeAt(2.0, center), outerOnly);
          glow = mix(glow, edgeAt(4.0, center) * 0.16 + edgeAt(6.6, center) * 0.045, outerOnly);
        }
        vec2 band = edge * 0.96 + glow;
        // Strictly exclude every covered monitor pixel, including soft glow.
        band *= mix(vec2(1.0), vec2(step(center.r, 0.001)), outerOnly);
        float rackAlpha = min(1.0, band.x) * strength;
        float dataAlpha = min(1.0, band.y * 1.18) * strength;
        float total = rackAlpha + dataAlpha;
        vec3 color = (edgeColors[0] * rackAlpha + edgeColors[1] * dataAlpha) / max(0.0001, total);
        gl_FragColor = vec4(color, dataAlpha);
        #include <colorspace_fragment>
        // Premultiply after output encoding, matching the original additive
        // rack blend exactly wherever no data contour is present.
        gl_FragColor.rgb *= total;
      }
    `}),M=new l(j);function N(e){let t=m.get(e);t!==void 0&&e.isMesh&&(h[t]||S++,h[t]=C)}function P(e=[],t=`#7EFAFF`){h.fill(0),S=0,C=1;for(let e of A)e.uniforms.partitionData.value=!1,e.uniforms.dataPart.value=-1;j.uniforms.emphasizeData.value=!1,j.uniforms.outerOnly.value.set(0,0);for(let t=0;t<e.length;t++)e[t]?.traverse(N);j.uniforms.edgeColors.value[0].set(t)}let F=[],I=null,L=1,R=`steady`,z=null,B=.3,V=.18;function H(e=.3,t=.18){B=Math.max(.01,e),V=Math.max(.01,t)}function U(e=[],t=!1){if(e!==F||I){if(t||!S){I=null,G(e),L=+!!t,R=t?`steady`:`in`;return}I=e,R=`out`}}function W(e,t){let n=z===null?0:Math.max(0,Math.min(.1,e-z));if(z=e,t){I&&=(G(I),null),L=1,R=`steady`;return}R===`out`?(L-=n/V,L<=0&&(L=0,G(I||[]),I=null,R=`in`)):R===`in`&&(L+=n/B,L>=1&&(L=1,R=`steady`))}function G(e=[]){if(F=e,e.length>2)throw RangeError(`Silhouette supports up to two simultaneous colours`);h.fill(0),S=0;for(let e of A)e.uniforms.partitionData.value=!1,e.uniforms.dataPart.value=-1;j.uniforms.emphasizeData.value=e.length>1,j.uniforms.outerOnly.value.set(0,0);for(let t=0;t<e.length;t++){C=t+1,j.uniforms.edgeColors.value[t].set(e[t].color),j.uniforms.outerOnly.value.setComponent(t,+!!e[t].outerOnly),A[t].uniforms.partitionData.value=!!e[t].partitionData;let n=e[t].dataPart??-1;if(n!==-1&&n!==0&&n!==1)throw RangeError(`Silhouette dataPart must be -1, 0 or 1`);A[t].uniforms.dataPart.value=n;let r=e[t].objects;for(let e=0;e<r.length;e++)r[e]?.traverse(N)}}function K(e){return e&&e.visible&&e.opacity>=.45&&e.blending!==2&&!(e.isShaderMaterial&&e.transparent&&!e.depthWrite)}function q(e){if(!e.isMesh)return!1;let t=e.material;if(!Array.isArray(t))return K(t);for(let e=0;e<t.length;e++)if(K(t[e]))return!0;return!1}function J(e,t,n=u.getPixelRatio()){let r=Math.max(1,Math.round(e*n)),i=Math.max(1,Math.round(t*n));T.setSize(r,i),E.setSize(r,i),O.uniforms.resolution.value.set(r,i),j.uniforms.texel.value.set(1/r,1/i),j.uniforms.radius.value=2.8*i/1080}u.getDrawingBufferSize(x),J(x.x,x.y,1);function Y(e,t,n=!1){let r=u.getRenderTarget(),i=u.autoClear,a=u.getScissorTest(),o=u.getClearAlpha(),s=d.overrideMaterial,c=d.background,l=u.shadowMap.autoUpdate,m=u.shadowMap.needsUpdate;u.getClearColor(v),u.getViewport(y),u.getScissor(b);for(let e=0;e<p.length;e++)g[e]=+!!p[e].visible,_[e]=p[e].material;try{u.autoClear=!1,u.shadowMap.autoUpdate=!1,u.shadowMap.needsUpdate=!1,d.background=null,d.overrideMaterial=D;for(let e=0;e<p.length;e++){let t=h[e]&&A[h[e]-1].uniforms.dataPart.value>=0;p[e].visible=!!g[e]&&(!h[e]||t)&&q(p[e])}u.setRenderTarget(T),u.setScissorTest(!1),u.setClearColor(16777215,1),u.clear(),n&&(u.setScissor(0,0,128/u.getPixelRatio(),72/u.getPixelRatio()),u.setScissorTest(!0)),u.render(d,f),d.overrideMaterial=null;for(let e=0;e<p.length;e++){let t=p[e];t.visible=!!g[e]&&!!h[e]&&q(t),t.visible&&(t.material=A[h[e]-1])}u.setRenderTarget(E),u.setScissorTest(!1),u.setClearColor(0,0),u.clear(),n&&(u.setScissor(0,0,128/u.getPixelRatio(),72/u.getPixelRatio()),u.setScissorTest(!0)),u.render(d,f),u.setRenderTarget(r),u.setViewport(y),u.setScissor(b),u.setScissorTest(a),j.uniforms.strength.value=(t?.94:.9+Math.sin(e*1.7)*.1)*(L*L*(3-2*L)),M.render(u)}finally{for(let e=0;e<p.length;e++)p[e].visible=!!g[e],p[e].material=_[e];d.overrideMaterial=s,d.background=c,u.shadowMap.autoUpdate=l,u.shadowMap.needsUpdate=m,u.setRenderTarget(r),u.setViewport(y),u.setScissor(b),u.setScissorTest(a),u.setClearColor(v,o),u.autoClear=i}}function X(e,t=!1){W(e,t),u.render(d,f),S&&!w&&Y(e,t)}async function Z(e=[],t){let n=h.slice(),r=S,i=j.uniforms.edgeColors.value[0].clone(),a=j.uniforms.edgeColors.value[1].clone(),o=O.uniforms.partitionData.value,s=k.uniforms.partitionData.value,c=O.uniforms.dataPart.value,l=k.uniforms.dataPart.value,m=j.uniforms.emphasizeData.value,g=j.uniforms.outerOnly.value.clone(),v=u.getRenderTarget(),y=d.overrideMaterial;try{try{P(e),u.initRenderTarget(T),u.initRenderTarget(E);for(let e=0;e<p.length;e++)_[e]=p[e].material;for(let e=0;e<p.length;e++)p[e].material=p[e].isMesh?D:null;if(d.overrideMaterial=null,u.setRenderTarget(T),t?.(`Silhouette depth shaders`),await u.compileAsync(d,f),w)return;for(let e=0;e<p.length;e++)p[e].material=p[e].isMesh?A[e%2]:null,h[e]&&(h[e]=e%2+1);O.uniforms.partitionData.value=!0,O.uniforms.dataPart.value=0,k.uniforms.dataPart.value=1,j.uniforms.emphasizeData.value=!0,j.uniforms.outerOnly.value.set(1,0),u.setRenderTarget(E),t?.(`Silhouette mask shaders`),await u.compileAsync(d,f)}finally{for(let e=0;e<p.length;e++)_[e]&&(p[e].material=_[e]);d.overrideMaterial=y,u.setRenderTarget(v)}w||(t?.(`Silhouette warm pass`),Y(0,!0,!0))}finally{h.set(n),S=r,j.uniforms.edgeColors.value[0].copy(i),j.uniforms.edgeColors.value[1].copy(a),O.uniforms.partitionData.value=o,k.uniforms.partitionData.value=s,O.uniforms.dataPart.value=c,k.uniforms.dataPart.value=l,j.uniforms.emphasizeData.value=m,j.uniforms.outerOnly.value.copy(g)}}function Q(){w||(w=!0,T.dispose(),E.dispose(),D.dispose(),O.dispose(),k.dispose(),j.dispose(),M.dispose())}function $(e,t=!1){W(e,t),S&&!w&&Y(e,t)}return{setSelected:P,setGroups:U,setFade:H,render:X,overlay:$,resize:J,prepare:Z,dispose:Q}}export{u as t};