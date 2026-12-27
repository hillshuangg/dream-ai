/* The page light: one slow, shapeless glow behind everything after the hero.
   It has no logo in it on purpose. The logo forms once, in the hero.
   It moves on its own, slides a little as you scroll, and gives the glass something to frost. */
(() => {
  const canvas = document.querySelector('.aurora'), calm = matchMedia('(prefers-reduced-motion: reduce)');
  const gl = canvas?.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: true, powerPreference: 'low-power' });
  if (!gl) return;
  const FRAG = `precision highp float;
    uniform vec2 R; uniform float T, Y, P, D;
    float h(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * f * (f * (f * 6. - 15.) + 10.); return mix(mix(h(i), h(i + vec2(1,0)), f.x), mix(h(i + vec2(0,1)), h(i + 1.), f.x), f.y); }
    float fbm(vec2 p){ return .6 * n(p) + .28 * n(p * 2.03 + 7.1) + .12 * n(p * 4.1 + 3.7); }
    void main(){
      vec2 p = gl_FragCoord.xy / R; p.x = (p.x - .5) * min(R.x / R.y, 1.8); p.y -= Y;
      vec2 w = vec2(fbm(p * .8 + vec2(T * .045, 2.)), fbm(p * .8 + vec2(8., -T * .035))) - .5;
      vec2 q = p + w * .9;
      float v = fbm(vec2(q.x * .8 + q.y * .55, q.y - q.x * .45) * 1.15 + T * .018);
      float glow = smoothstep(.27, .80, v), silk = smoothstep(.35, .8, fbm(vec2(q.x * 2.2 - q.y * 1.4, q.y * .7 + q.x * .3) + vec2(T * .03, 5.)));   // a wide glow, with soft folds running through it
      vec2 o = vec2((gl_FragCoord.x / R.x - .5) * 1.4 - .5 * sin(T * .05), gl_FragCoord.y / R.y - .5 - .28 * cos(T * .037)) + w * .5;
      glow = max(glow, .72 * exp(-2.6 * dot(o, o)));                                 // one wandering pool, so the page is never left dark
      float gut = 560. / (R.x * 3.), side = (D > .5 ? .66 : .82) + .95 * smoothstep(gut - .05, gut + .15, abs(gl_FragCoord.x / R.x - .5));   // quiet behind the words, bright in the margins
      float a; vec3 col;
      if (D > .5) { col = mix(vec3(.04, .13, .56), vec3(.07, .30, .84), glow * silk); a = glow * (.38 + .34 * silk) * side; }
      else { col = mix(vec3(.66, .79, 1.), vec3(.40, .62, 1.), glow * silk); a = glow * (.74 + .36 * silk) * side; }
      col += (h(gl_FragCoord.xy + fract(T)) - .5) * .03;
      a = clamp(a * P, 0., 1.); gl_FragColor = vec4(col * a, a);
    }`;
  const make = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(x)); return x; };
  const prog = gl.createProgram(); gl.attachShader(prog, make(gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}')); gl.attachShader(prog, make(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(prog); gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const a = gl.getAttribLocation(prog, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  const u = Object.fromEntries(['R', 'T', 'Y', 'P', 'D'].map(k => [k, gl.getUniformLocation(prog, k)]));

  let clock = 20, last = 0, raf = 0, held = false, dark = true;
  const hero = document.querySelector('.hero'), ads = document.querySelector('.close');
  // homepage: nothing while the hero is on screen, full by the first section, half strength at the end, where the ads take over. Other pages: full all the way
  const power = () => { const y = scrollY / innerHeight, end = (document.documentElement.scrollHeight - innerHeight - scrollY) / innerHeight; return (hero ? Math.max(0, Math.min(1, (y - .15) / .5)) : 1) * (ads ? 1 - .5 * Math.max(0, 1 - end) : 1); };
  const draw = () => {
    const P = power(); canvas.style.visibility = P ? '' : 'hidden'; if (!P) return;
    gl.viewport(0, 0, canvas.width, canvas.height); gl.uniform2f(u.R, canvas.width, canvas.height); gl.uniform1f(u.T, clock * 2.6); gl.uniform1f(u.Y, scrollY / innerHeight * .3); gl.uniform1f(u.P, P); gl.uniform1f(u.D, dark ? 1 : 0);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  const still = () => held || calm.matches;
  const tick = now => { raf = 0; if (now - last > 32) { clock += Math.min(.1, (now - last) / 1000); last = now; draw(); } go(); };
  const go = () => { if (!raf && !still() && !document.hidden) raf = requestAnimationFrame(tick); };
  const size = () => { canvas.width = Math.max(1, innerWidth / 3 | 0); canvas.height = Math.max(1, innerHeight / 3 | 0); draw(); };   // it is all blur, so a third of the pixels is plenty
  const theme = () => { dark = document.documentElement.dataset.theme !== 'light'; draw(); };
  addEventListener('resize', size); addEventListener('scroll', () => { if (still()) draw(); }, { passive: true });
  document.addEventListener('theme', theme); document.addEventListener('visibilitychange', () => { last = performance.now(); go(); }); calm.addEventListener('change', go);
  canvas.aura = { hold: v => { held = v; last = performance.now(); go(); }, seek: s => { clock = s; draw(); } };
  size(); theme(); go();
})();
