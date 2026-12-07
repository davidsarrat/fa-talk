import{Ht as e,Jt as t,L as n,Zn as r,rt as i,x as a}from"./talk40-pace-CbBd7Zk0.js";import{p as o}from"./renderer-DPR_V6LY.js";var s=12,c=.18,l=12,u,d=0;function f(){return u||={geometry:new t(.3,.16),material:new r({transparent:!0,depthTest:!0,depthWrite:!1,side:2,forceSinglePass:!0,blending:2,toneMapped:!1,uniforms:{green:{value:new a(`#3CFF7A`)}},vertexShader:`
        varying vec2 uvLocal; varying float strength;
        void main() {
          uvLocal = uv; strength = instanceColor.r;
          gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.);
        }`,fragmentShader:`
        varying vec2 uvLocal; varying float strength; uniform vec3 green;
        ${o}
        void main() {
          vec2 p = (uvLocal - .5) * vec2(.30, .16);
          // The message light profile swept along a short line makes a round-ended digital segment.
          p.x -= clamp(p.x, -.07, .07);
          gl_FragColor = messageLight(green, length(p) / .08, strength);
          // Keep the head green against the white R tile while retaining the message halo profile.
          gl_FragColor.rgb = mix(green, gl_FragColor.rgb, .35);
          if (gl_FragColor.a < .003) discard;
          #include <colorspace_fragment>
        }`})},d++,u}function p(t,{phase:r=0,radius:o=.72,name:p=`R session activity`}={}){let{geometry:m,material:h}=f(),g=new i(m,h,s),_=new e,v=new a;g.name=p,g.frustumCulled=!1,g.renderOrder=8,g.userData.rActivity={running:!1,head:-1};for(let e=0;e<s;e++){let t=Math.PI/2-e*Math.PI*2/s;_.position.set(Math.cos(t)*o,Math.sin(t)*o,.075),_.rotation.z=t+Math.PI/2,_.updateMatrix(),g.setMatrixAt(e,_.matrix),g.setColorAt(e,v.setRGB(c,0,0))}g.instanceColor.setUsage(n),t.add(g);let y=-1,b=!1;return{object:g,setActivity(e,t,n=!1){let i=t?n?0:((Math.floor(e*l)+r)%s+s)%s:-1;if(g.userData.rActivity.running=!!t,g.userData.rActivity.head=i,i!==y){y=i;for(let e=0;e<s;e++){let t=(i-e+s)%s,n=i<0?c:c+.8200000000000001*Math.exp(-t*.62);g.setColorAt(e,v.setRGB(n,0,0))}g.instanceColor.needsUpdate=!0}},dispose(){b||(b=!0,g.removeFromParent(),g.dispose(),--d===0&&(m.dispose(),h.dispose(),u=null))}}}export{p as t};