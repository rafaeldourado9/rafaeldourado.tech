(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,45349,o=>{"use strict";var e=o.i(76669);o.s(["mount",0,function(o){let{palette:l}=o;return(0,e.mountShader)(o,`
    uniform float uTime; uniform vec2 uRes; uniform vec2 uPointer; uniform float uScroll;
    uniform vec3 uTop; uniform vec3 uBottom; uniform vec3 uCloud; uniform vec3 uShade;
    varying vec2 vUv;
    ${e.GLSL_NOISE}
    void main() {
      vec2 uv = gl_FragCoord.xy / uRes;
      vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
      vec3 col = mix(uBottom, uTop, smoothstep(-0.2, 1.1, uv.y + uScroll * 0.15));
      // brilho do sol atr\xe1s das nuvens
      col += vec3(1.0) * 0.18 * exp(-length(p - vec2(0.35, 0.45)) * 2.2);
      for (int l = 0; l < 3; l++) {
        float fl = float(l);
        float scale = 1.3 + fl * 1.1;
        vec2 q = p * scale;
        q += vec2(uTime * (0.015 + fl * 0.012), -uScroll * (0.4 + fl * 0.5));
        q += uPointer * (0.03 + fl * 0.05);
        float warp = fbm(q * 0.6 + uTime * 0.01 + fl * 3.1);
        float d = fbm(q + warp * 0.9);
        float band = smoothstep(0.95, -0.35, uv.y - 0.1 * fl) + 0.35 * smoothstep(0.25, 0.9, abs(p.x));
        float cover = smoothstep(0.42, 0.78, d * (0.55 + band * 0.7));
        vec3 c = mix(uShade, uCloud, smoothstep(0.35, 0.85, d + 0.15 * (1.0 - uv.y)));
        col = mix(col, c, cover * (0.5 + fl * 0.22));
      }
      col += (hash(gl_FragCoord.xy + fract(uTime)) - 0.5) * 0.02;
      gl_FragColor = vec4(col, 1.0);
    }`,{uTop:{value:(0,e.srgb)(l.accent)},uBottom:{value:(0,e.srgb)(l.accent2)},uCloud:{value:(0,e.srgb)(l.base)},uShade:{value:(0,e.srgb)(l.bg)}})}])}]);