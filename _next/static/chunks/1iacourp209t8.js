(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,29017,e=>{"use strict";var o=e.i(76669);e.s(["mount",0,function(e){let{palette:u}=e;return(0,o.mountShader)(e,`
    uniform float uTime; uniform vec2 uRes; uniform vec2 uPointer; uniform float uScroll; uniform float uFocus;
    uniform vec3 uBg; uniform vec3 uA; uniform vec3 uB; uniform vec3 uBase; uniform float uDark;
    varying vec2 vUv;
    ${o.GLSL_NOISE}
    void main() {
      vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
      float aspect = uRes.x / uRes.y;
      vec2 center = mix(vec2(0.0, -0.5), vec2(aspect * 0.22, 0.0), uFocus);
      center += uPointer * 0.02;
      center.y -= uScroll * 0.25;
      float intro = smoothstep(0.0, 2.2, uTime);
      float R = (uFocus > 0.5 ? 0.3 : 0.32) * (0.6 + 0.4 * intro);
      vec2 d = p - center;
      float r = length(d);
      vec3 col = uBg;

      // halo
      float halo = exp(-max(r - R, 0.0) * (uDark > 0.5 ? 5.0 : 7.0));
      col = mix(col, uA, halo * (uDark > 0.5 ? 0.65 : 0.45));
      col = mix(col, uB, exp(-max(r - R, 0.0) * 14.0) * 0.35);

      // anel de part\xedculas em \xf3rbita
      float ang = atan(d.y, d.x);
      float ring = abs(r - R * 1.55 - sin(ang * 3.0 + uTime * 0.6) * 0.012);
      float sparks = step(0.82, noise(vec2(ang * 18.0 + uTime * 1.2, 1.0)));
      col = mix(col, uBase, smoothstep(0.006, 0.0, ring) * (0.35 + sparks * 0.65) * intro);

      if (r < R) {
        vec3 n = vec3(d / R, sqrt(1.0 - dot(d / R, d / R)));
        float t = uTime * 0.12;
        vec2 uv = vec2(atan(n.x, n.z) + t, n.y * 1.6);
        float f = fbm(uv * 2.2 + fbm(uv * 3.0 - t * 2.0));
        vec3 surf = mix(uB, uA, smoothstep(0.3, 0.75, f));
        surf = mix(surf, uBase, smoothstep(0.62, 0.9, f) * 0.8);
        float light = 0.45 + 0.55 * max(dot(n, normalize(vec3(-0.4, 0.5, 0.8))), 0.0);
        float rim = pow(1.0 - n.z, 2.5);
        surf = surf * light + uA * rim * 0.9;
        float edge = smoothstep(R, R - 0.004, r);
        col = mix(col, surf, edge);
      }
      col += (hash(gl_FragCoord.xy + fract(uTime)) - 0.5) * 0.03;
      gl_FragColor = vec4(col, 1.0);
    }`,{uBg:{value:(0,o.srgb)(u.bg)},uA:{value:(0,o.srgb)(u.accent)},uB:{value:(0,o.srgb)(u.accent2)},uBase:{value:(0,o.srgb)(u.base)},uDark:{value:+!!u.dark}},1.5)}])}]);