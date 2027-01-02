(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,52400,o=>{"use strict";var e=o.i(76669);o.s(["mount",0,function(o){let{palette:u}=o;return(0,e.mountShader)(o,`
    uniform float uTime; uniform vec2 uRes; uniform vec2 uPointer; uniform float uScroll;
    uniform vec3 uC1; uniform vec3 uC2; uniform vec3 uC3; uniform vec3 uC4;
    varying vec2 vUv;
    ${e.GLSL_NOISE}
    void main() {
      vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
      p *= 1.4;
      float t = uTime * 0.05 + uScroll * 0.25;
      vec2 q = vec2(fbm(p + vec2(0.0, t)), fbm(p + vec2(5.2, 1.3) - t));
      vec2 r = vec2(
        fbm(p + 3.0 * q + vec2(1.7, 9.2) + 0.15 * uPointer + t * 1.2),
        fbm(p + 3.0 * q + vec2(8.3, 2.8) - t)
      );
      float f = fbm(p + 2.6 * r);
      vec3 col = mix(uC1, uC2, smoothstep(0.15, 0.85, f));
      col = mix(col, uC3, smoothstep(0.3, 1.0, length(q)) * 0.85);
      col = mix(col, uC4, smoothstep(0.55, 0.95, r.x) * 0.7);
      col = mix(col, uC1, smoothstep(0.4, 1.4, length(p * vec2(0.6, 1.0))) * 0.35);
      col += (hash(gl_FragCoord.xy + fract(uTime * 7.0)) - 0.5) * 0.045;
      gl_FragColor = vec4(col, 1.0);
    }`,{uC1:{value:(0,e.srgb)(u.bg)},uC2:{value:(0,e.srgb)(u.accent)},uC3:{value:(0,e.srgb)(u.accent2)},uC4:{value:(0,e.srgb)(u.base)}},1)}])}]);