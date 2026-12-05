(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,37423,e=>{"use strict";var t=e.i(68338),o=e.i(76669);e.s(["mount",0,function(e){let{canvas:r,palette:a,width:l,height:n,focus:i}=e,s=(0,o.makeRenderer)(r,l,n);s.toneMapping=t.NoToneMapping;let f=new t.Scene,u=new t.PerspectiveCamera(34,l/n,.1,100);u.position.set(0,0,13);let d=7,c=()=>((d=16807*d%0x7fffffff)-1)/0x7ffffffe,p=[],w=[new t.Vector3(-1.4,.6,0),new t.Vector3(1.3,-.4,-.6),new t.Vector3(.1,1.3,.9),new t.Vector3(-.3,-1.4,.4)];for(let e=0;e<150;e++){let o=e<112.5?w[e%w.length]:new t.Vector3,r=e<112.5?1.35:3.4,a=c()*Math.PI*2,l=Math.acos(2*c()-1),n=Math.cbrt(c())*r;p.push(new t.Vector3(o.x+n*Math.sin(l)*Math.cos(a)*1.25,o.y+n*Math.sin(l)*Math.sin(a)*.95,o.z+n*Math.cos(l)*.7))}let h=[],m=p.map(()=>[]),v=new Set;p.forEach((e,o)=>{for(let{j:r,d:a}of p.map((t,o)=>({j:o,d:e.distanceToSquared(t)})).filter(({j:e})=>e!==o).sort((e,t)=>e.d-t.d).slice(0,3)){if(a>2.6*2.6)continue;let l=o<r?`${o}-${r}`:`${r}-${o}`;if(v.has(l))continue;v.add(l);let n=p[r],i=e.clone().add(n).multiplyScalar(.5),s=Math.sqrt(a);i.add(new t.Vector3(c()-.5,c()-.5,c()-.5).multiplyScalar(.45*s));let f=new t.QuadraticBezierCurve3(e,i,n);h.push({a:o,b:r,pts:f.getPoints(10)}),m[o].push(h.length-1),m[r].push(h.length-1)}});let g=new t.Group;f.add(g);let M=new Float32Array(10*h.length*6);h.forEach((e,t)=>{for(let o=0;o<10;o++){let r=(10*t+o)*6;e.pts[o].toArray(M,r),e.pts[o+1].toArray(M,r+3)}});let b=new t.BufferGeometry;b.setAttribute("position",new t.BufferAttribute(M,3));let y=new t.LineSegments(b,new t.LineBasicMaterial({color:a.accent2,transparent:!0,opacity:.55,depthWrite:!1}));g.add(y);let A=Math.min(window.devicePixelRatio||1,2),S=()=>new t.ShaderMaterial({transparent:!0,depthWrite:!1,uniforms:{uPx:{value:A},uIntro:{value:0},uCold:{value:(0,o.srgb)(a.accent2)},uHot:{value:(0,o.srgb)(a.accent)}},vertexShader:`
        attribute float aSize;
        attribute float aGlow;
        uniform float uPx;
        uniform float uIntro;
        varying float vGlow;
        varying float vFade;
        void main() {
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vGlow = aGlow;
          vFade = smoothstep(19.0, 9.0, -mv.z);
          gl_PointSize = aSize * (1.0 + aGlow * 0.9) * uIntro * uPx * (14.0 / -mv.z);
          gl_Position = projectionMatrix * mv;
        }
      `,fragmentShader:`
        uniform vec3 uCold;
        uniform vec3 uHot;
        varying float vGlow;
        varying float vFade;
        void main() {
          float d = length(gl_PointCoord - 0.5) * 2.0;
          if (d > 1.0) discard;
          float core = smoothstep(0.55, 0.35, d);
          float halo = pow(1.0 - d, 2.0) * 0.45;
          vec3 color = mix(uCold, uHot, clamp(vGlow + 0.25, 0.0, 1.0));
          gl_FragColor = vec4(color, (core + halo * (0.4 + vGlow)) * (0.35 + vFade * 0.65));
        }
      `}),P=new t.BufferGeometry().setFromPoints(p),x=new Float32Array(150).map((e,t)=>t<112.5?9+9*c():5+5*c()),G=new Float32Array(150);P.setAttribute("aSize",new t.BufferAttribute(x,1)),P.setAttribute("aGlow",new t.BufferAttribute(G,1));let B=S();g.add(new t.Points(P,B));let F=Array.from({length:46},()=>({edge:Math.floor(c()*h.length),forward:c()>.5,s:c(),speed:.45+.55*c()})),z=new Float32Array(828),C=new Float32Array(276),V=new Float32Array(276).fill(1);for(let e=0;e<46;e++)for(let t=0;t<6;t++)C[6*e+t]=7*(1-t/6);let T=new t.BufferGeometry;T.setAttribute("position",new t.BufferAttribute(z,3)),T.setAttribute("aSize",new t.BufferAttribute(C,1)),T.setAttribute("aGlow",new t.BufferAttribute(V,1));let I=S(),O=new t.Points(T,I);O.frustumCulled=!1,g.add(O);let R=(e,t,o,r)=>{let a=10*Math.min(Math.max(t?o:1-o,0),1),l=Math.min(Math.floor(a),9);return r.lerpVectors(e.pts[l],e.pts[l+1],a-l)},U=0,$=(e,t)=>{s.setSize(e,t,!1),u.aspect=e/t,u.updateProjectionMatrix(),U=(0,o.rightShift)(u,13,i,.36),g.scale.setScalar(e/t<1.1?.8:1)};$(l,n);let _=new t.Vector3,j=0;return{resize:$,frame(e,t){let r=Math.min(e-j,.05);j=e;let a=(0,o.easeOut)(.7*e);B.uniforms.uIntro.value=a,I.uniforms.uIntro.value=(0,o.easeOut)((e-.9)*.8);for(let e=0;e<150;e++)G[e]=Math.max(0,G[e]-1.6*r);F.forEach((e,t)=>{let o=h[e.edge];if(e.s+=r*e.speed*2.2/o.pts[0].distanceTo(o.pts[10]),e.s>=1){let t=e.forward?o.b:o.a;G[t]=1;let r=m[t].filter(t=>t!==e.edge),a=r.length?r[Math.floor(c()*r.length)]:e.edge;e.edge=a,e.forward=h[a].a===t,e.s=0,o=h[a]}for(let r=0;r<6;r++)R(o,e.forward,e.s-.035*r,_).toArray(z,(6*t+r)*3)}),P.attributes.aGlow.needsUpdate=!0,T.attributes.position.needsUpdate=!0,g.position.set(U,-(1.6*t.scroll),0),g.rotation.set(.15-.18*t.py,.06*e+.35*t.px,.08),y.material.opacity=.5*a,s.render(f,u)},dispose:()=>(0,o.disposeScene)(f,s)}}])}]);