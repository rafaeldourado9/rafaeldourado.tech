(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,24055,e=>{"use strict";var t=e.i(68338),o=e.i(76669);e.s(["mount",0,function(e){let{canvas:a,palette:i,width:r,height:n,focus:l}=e,s=(0,o.makeRenderer)(a,r,n),d=new t.Scene,u=new t.PerspectiveCamera(32,r/n,.1,100);u.position.set(0,0,10);let c=new t.Group;d.add(c);let p=[],f=[],m=[],v=Math.PI*(3-Math.sqrt(5));for(let e=0;e<9e3;e++){let a=1-e/8999*2,i=Math.sqrt(1-a*a),r=v*e,n=new t.Vector3(Math.cos(r)*i,a,Math.sin(r)*i),l=(0,o.fbm3)(1.4*n.x+3,1.4*n.y,1.4*n.z,4)>0;(l||e%4==0)&&(p.push(2.3*n.x,2.3*n.y,2.3*n.z),f.push(+!!l),l&&e%7==0&&m.push(n.clone().multiplyScalar(2.3)))}let h=new t.BufferGeometry;h.setAttribute("position",new t.Float32BufferAttribute(p,3)),h.setAttribute("aKind",new t.Float32BufferAttribute(f,1));let g=new t.ShaderMaterial({transparent:!0,depthWrite:!1,blending:i.dark?t.AdditiveBlending:t.NormalBlending,uniforms:{uTime:{value:0},uA:{value:(0,o.srgb)(i.accent)},uB:{value:(0,o.srgb)(i.accent2)},uDpr:{value:s.getPixelRatio()}},vertexShader:`
      attribute float aKind; uniform float uTime; uniform float uDpr;
      varying float vKind; varying float vFront; varying float vY;
      void main() {
        vKind = aKind; vY = position.y;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vFront = smoothstep(-2.0, 1.5, (modelMatrix * vec4(position, 1.0)).z);
        gl_PointSize = (aKind > 0.5 ? 3.6 : 1.8) * uDpr * (9.0 / -mv.z);
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      uniform vec3 uA; uniform vec3 uB; varying float vKind; varying float vFront; varying float vY;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        if (d > 0.5) discard;
        vec3 c = mix(uA, uB, smoothstep(-2.3, 2.3, vY));
        float alpha = (vKind > 0.5 ? 0.95 : 0.28) * (0.18 + vFront * 0.82) * smoothstep(0.5, 0.2, d);
        gl_FragColor = vec4(c, alpha);
      }`});c.add(new t.Points(h,g));let y=new t.Mesh(new t.SphereGeometry(2.2655,64,64),new t.MeshBasicMaterial({color:i.bg,transparent:!0,opacity:.82}));c.add(y);let w=(0,o.glowSprite)(i.accent,9.66,i.dark?.35:.22,i.dark);w.position.z=-1,d.add(w);let M=Array.from({length:16},(e,o)=>{let a=m[131*o%m.length],r=m[(197*o+53)%m.length],n=a.clone().add(r).multiplyScalar(.5);n.setLength(2.3*(1.25+.12*a.distanceTo(r)));let l=new t.QuadraticBezierCurve3(a,n,r),s=new t.BufferGeometry().setFromPoints(l.getPoints(80)),d=new t.Line(s,new t.LineBasicMaterial({color:o%2?i.accent:i.accent2,transparent:!0,opacity:.9}));return c.add(d),{line:d,offset:.37*o,period:3.5+o%5*.6}}),S=0,b=0,x=(e,t)=>{s.setSize(e,t,!1),u.aspect=e/t,u.updateProjectionMatrix(),g.uniforms.uDpr.value=s.getPixelRatio(),S=(0,o.rightShift)(u,10,l,.4),b=-(0,o.downShift)(u,10,l,.55)};return x(r,n),{resize:x,frame(e,t){let a=(0,o.easeOut)(.6*e);for(let o of(c.position.set(S,b-1.2*t.scroll,0),w.position.set(S,b-1.2*t.scroll,-1),c.scale.setScalar((.7+.3*a)*("bottom"===l?1.35:.86)),c.rotation.y=.1*e+.4*t.px,c.rotation.x=.35+.2*t.py,g.uniforms.uTime.value=e,M)){let t=(e+o.offset*o.period)%o.period/o.period,a=Math.min(1,1.8*t),i=Math.floor(80*Math.max(0,1.8*t-.8));o.line.geometry.setDrawRange(i,Math.max(0,Math.floor(80*a)-i))}s.render(d,u)},dispose:()=>(0,o.disposeScene)(d,s)}}])}]);