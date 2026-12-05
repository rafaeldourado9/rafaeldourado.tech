(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,8313,e=>{"use strict";var t=e.i(68338),o=e.i(76669);e.s(["mount",0,function(e){let{canvas:i,palette:r,width:n,height:a}=e,u=(0,o.makeRenderer)(i,n,a),l=new t.Scene,s=new t.PerspectiveCamera(45,n/a,.1,100);s.position.set(0,4.6,7),s.lookAt(0,-.6,-3);let p=new Float32Array(54e3),v=0;for(let e=0;e<90;e++)for(let t=0;t<200;t++)p[v++]=(t/199-.5)*34,p[v++]=0,p[v++]=-(e/89*28)+6;let d=new t.BufferGeometry;d.setAttribute("position",new t.BufferAttribute(p,3));let m=new t.ShaderMaterial({transparent:!0,depthWrite:!1,blending:r.dark?t.AdditiveBlending:t.NormalBlending,uniforms:{uTime:{value:0},uPointer:{value:new t.Vector2},uScroll:{value:0},uA:{value:(0,o.srgb)(r.accent)},uB:{value:(0,o.srgb)(r.accent2)},uDpr:{value:u.getPixelRatio()}},vertexShader:`
      uniform float uTime; uniform vec2 uPointer; uniform float uScroll; uniform float uDpr;
      varying float vH; varying float vFade;
      void main() {
        vec3 p = position;
        float t = uTime * 0.9;
        float h = sin(p.x * 0.28 + t) * 0.45 + sin(p.z * 0.42 + t * 1.25) * 0.35 + sin((p.x + p.z) * 0.18 - t * 0.7) * 0.5;
        vec2 hit = vec2(uPointer.x * 9.0, 2.0 - uPointer.y * 6.0);
        float d = distance(p.xz, hit);
        h += sin(d * 1.4 - uTime * 3.0) * exp(-d * 0.25) * 0.55;
        // Intro: a superf\xedcie sobe do plano nos primeiros segundos.
        h *= smoothstep(0.0, 2.5, uTime);
        p.y = h - uScroll * 1.5;
        vH = h;
        vFade = smoothstep(-22.0, -6.0, p.z) * smoothstep(9.0, 3.0, p.z) * smoothstep(17.0, 10.0, abs(p.x));
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_PointSize = (6.0 + h * 2.0) * uDpr * (8.0 / -mv.z);
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      uniform vec3 uA; uniform vec3 uB; varying float vH; varying float vFade;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        if (d > 0.5) discard;
        vec3 c = mix(uA, uB, smoothstep(-0.6, 1.0, vH));
        gl_FragColor = vec4(c, vFade * smoothstep(0.5, 0.3, d));
      }`});l.add(new t.Points(d,m));let c=(e,t)=>{u.setSize(e,t,!1),s.aspect=e/t,s.fov=s.aspect<.8?60:45,s.updateProjectionMatrix(),m.uniforms.uDpr.value=u.getPixelRatio()};return c(n,a),{resize:c,frame(e,t){m.uniforms.uTime.value=e,m.uniforms.uPointer.value.set(t.px,t.py),m.uniforms.uScroll.value=t.scroll,s.position.x=.8*t.px,s.lookAt(0,-.6,-3),u.render(l,s)},dispose:()=>(0,o.disposeScene)(l,u)}}])}]);