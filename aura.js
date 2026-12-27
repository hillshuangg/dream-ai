/* The Dreamshot aura: a haze that gathers into the logo, loosens, drifts away and gathers again.
   The logo is turned into a distance field once, then a small shader bends and softens it. */
(() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const N = 512, PAD = .2, REACH = 128;

  const load = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });

  // exact 1D squared distance transform (Felzenszwalb), run on columns then rows
  const edt = grid => {
    const f = new Float64Array(N), d = new Float64Array(N), v = new Int16Array(N), z = new Float64Array(N + 1);
    const pass = (at, step) => {
      for (let i = 0; i < N; i++) f[i] = grid[at + i * step];
      let k = 0; v[0] = 0; z[0] = -1e20; z[1] = 1e20;
      for (let q = 1; q < N; q++) {
        let s;
        do { s = (f[q] + q * q - f[v[k]] - v[k] * v[k]) / (2 * q - 2 * v[k]); } while (s <= z[k] && --k > -1);
        v[++k] = q; z[k] = s; z[k + 1] = 1e20;
      }
      for (let q = k = 0; q < N; q++) { while (z[k + 1] < q) k++; d[q] = (q - v[k]) ** 2 + f[v[k]]; }
      for (let i = 0; i < N; i++) grid[at + i * step] = d[i];
    };
    for (let i = 0; i < N; i++) pass(i, N);
    for (let i = 0; i < N; i++) pass(i * N, 1);
    return grid;
  };

  const field = (async () => {
    const parts = await Promise.all(['img/dream-ai-mark-body.svg', 'img/dream-ai-mark-star.svg'].map(load));
    const c = Object.assign(document.createElement('canvas'), { width: N, height: N }), x = c.getContext('2d', { willReadFrequently: true });
    const w = N * (1 - 2 * PAD), h = w * 820 / 873;
    parts.forEach(p => x.drawImage(p, N * PAD, (N - h) / 2, w, h));
    const a = x.getImageData(0, 0, N, N).data, out = new Float64Array(N * N), into = new Float64Array(N * N);
    for (let i = 0; i < N * N; i++) { const on = a[i * 4 + 3] > 127; out[i] = on ? 0 : 1e20; into[i] = on ? 1e20 : 0; }
    edt(out); edt(into);
    const px = new Uint8Array(N * N * 4), raw = new Float32Array(N * N), at = (x, y) => raw[Math.max(0, Math.min(N - 1, y)) * N + Math.max(0, Math.min(N - 1, x))];
    for (let i = 0; i < N * N; i++) raw[i] = Math.sqrt(out[i]) - Math.sqrt(into[i]);
    for (let i = 0; i < N * N; i++) { const x = i % N, y = i / N | 0; let d = 0; for (let v = -4; v <= 4; v += 2) for (let u = -4; u <= 4; u += 2) d += at(x + u, y + v); d /= 25; px[i * 4] = Math.max(0, Math.min(255, 128 + d / REACH * 127)); px[i * 4 + 3] = 255; }
    return px;
  })();

  const VERT = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
  const FRAG = `precision highp float;
    uniform vec2 R, C; uniform float T, G, K, P, B, D, E; uniform sampler2D S;
    float h(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * f * (f * (f * 6. - 15.) + 10.); return mix(mix(h(i), h(i + vec2(1,0)), f.x), mix(h(i + vec2(0,1)), h(i + 1.), f.x), f.y); }
    float fbm(vec2 p){ return .55 * n(p) + .3 * n(p * 2.03 + 7.1) + .15 * n(p * 4.1 + 3.7); }
    float sd(vec2 p){ return (texture2D(S, clamp(vec2(p.x + .5, .5 - p.y), .002, .998)).r - .502) * .5; }
    void main(){
      vec2 p = gl_FragCoord.xy / R - C; p.x *= R.x / R.y; p /= K;
      float L = 1. - G;
      vec2 w = vec2(fbm(p * 1.9 + vec2(T * .07, 3.)), fbm(p * 1.9 + vec2(9., -T * .06))) - .5;
      vec2 s = vec2(.34, .13) * (D > .5 ? .3 : 1.) * L * (.35 + fbm(p * 1.3 - T * .05));           // the stream that carries it off
      vec2 q = p + w * (.035 + .95 * L) - s;
      float d = sd(q), e = mix(B, .16, L);
      float body = smoothstep(e, -e * .7, d), halo = smoothstep(.20, -.04, d);
      float c1 = fbm(q * 2.2 + vec2(0., T * .05)), c2 = fbm(q * 1.7 + vec2(5.2, -T * .04));
      vec3 col = mix(vec3(.62, .82, 1.), vec3(.20, .47, .95), smoothstep(.40, .62, c1));
      col = mix(col, vec3(.66, .93, .97), smoothstep(.50, .64, c2) * .85);
      col = mix(col, vec3(.63, .69, .97), smoothstep(.44, .32, c2) * .6);
      col = mix(col, vec3(.30, .45, .78), smoothstep(.52, .78, n(q * 2.6 + 11. + T * .03)) * .45);   // a little slate, for depth
      col += (h(gl_FragCoord.xy + fract(T)) - .5) * .07;
      float a = (body * mix(.96, .78, L) + halo * .26 * (1. - body)) * P;
      a *= .8 + .4 * c1;
      if (D > .5) {                                             // the logo as light, on black
        float t = smoothstep(.40, -.34, p.y + (c1 - .5) * .7 + p.x * .18), fold = smoothstep(.22, .66, fbm(q * vec2(3.2, 1.4) + vec2(T * .06, 1.7)));
        float rim = smoothstep(.075, .0, abs(d + .02)) * (.35 + .65 * t) * .45;           // light catches the edge
        col = mix(vec3(.03, .10, .82), vec3(.04, .42, 1.), smoothstep(0., .5, t)); col = mix(col, vec3(.30, .87, 1.), smoothstep(.42, .95, t) * (.35 + .65 * fold));
        col += vec3(.18, .34, .30) * rim; col += (h(gl_FragCoord.xy + fract(T)) - .5) * .045;
        a = clamp(body * (.52 + .55 * fold) + rim * .25 * body, 0., 1.) + halo * .26 * (1. - body);
      }
      if (E > .5) {                                             // by day: the same blue, deeper and more solid, so it holds up on a bright page
        col = mix(col, vec3(.02, .22, .98), .45); a = clamp(body * (.86 + .3 * a), 0., 1.) + halo * .16 * (1. - body);
      }
      float edge = smoothstep(0., .16, gl_FragCoord.y / R.y);
      a = min(a, .92) * edge; gl_FragColor = vec4(col * a, a);
    }`;

  const smooth = t => t * t * t * (t * (6 * t - 15) + 10);
  // seconds: hold the logo a moment, let go, drift, gather again
  const CYCLE = 12.5, LET_GO = 1, LOOSE = 4.6, GATHER = 5.6, FORMED = 10.4;
  const gathered = s => { const t = s % CYCLE; return t < LET_GO ? 1 : t < LOOSE ? 1 - smooth((t - LET_GO) / (LOOSE - LET_GO)) : t < GATHER ? 0 : t < FORMED ? smooth((t - GATHER) / (FORMED - GATHER)) : 1; };

  async function start(canvas) {
    const gl = canvas.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: true, powerPreference: 'low-power' });
    if (!gl) return void canvas.classList.add('still');
    const px = await field, close = canvas.dataset.aura === 'close', dark = 'dark' in canvas.dataset;
    const make = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s)); return s; };
    const prog = gl.createProgram(); gl.attachShader(prog, make(gl.VERTEX_SHADER, VERT)); gl.attachShader(prog, make(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(prog); gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const a = gl.getAttribLocation(prog, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, N, N, 0, gl.RGBA, gl.UNSIGNED_BYTE, px);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    const u = Object.fromEntries(['R', 'C', 'T', 'G', 'K', 'P', 'B', 'D', 'E'].map(k => [k, gl.getUniformLocation(prog, k)]));

    let want = 0, have = 0, clock = +(canvas.dataset.at || (close ? 6.5 : .3)), last = 0, raf = 0, seen = false, held = false;
    const draw = () => {
      const w = canvas.clientWidth, H = canvas.clientHeight, narrow = w < 760;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(u.R, canvas.width, canvas.height); gl.uniform1f(u.T, clock * 1.7); gl.uniform1f(u.G, gathered(clock) * (close ? 1 : clock < CYCLE / 2 ? .84 : .95)); gl.uniform1f(u.B, close ? .022 : clock < CYCLE / 2 ? .07 : .045); gl.uniform1f(u.P, dark ? 1 : close ? .8 : 1); gl.uniform1f(u.D, dark ? 1 : 0); gl.uniform1f(u.E, document.documentElement.dataset.theme === 'light' ? 1 : 0); if (dark && !close) { gl.uniform1f(u.G, Math.max(gathered(clock) * (clock < CYCLE / 2 ? .9 : .96), have)); gl.uniform1f(u.B, (clock < CYCLE / 2 ? .06 : .045) - .022 * have); gl.uniform1f(u.P, 1 + .16 * have); }
      // K is the size of the field box as a share of the height; the logo fills 60% of it
      const size = (dark && !close ? (narrow ? Math.min(w * .74, H * .86) : Math.min(w * +(canvas.dataset.w || .95), H * +(canvas.dataset.h || 1.3))) : close ? Math.min(H * .92, w * .95) : narrow ? w * 1.25 : Math.min(w * .82, H * .92)) / .6;
      gl.uniform1f(u.K, size / H); gl.uniform2f(u.C, dark && !close ? (narrow ? .5 : +(canvas.dataset.x || .5)) : .5, dark && !close ? (narrow ? .55 : +(canvas.dataset.y || .6)) : close ? .5 : narrow ? .72 : .6);
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const tick = now => { raf = 0; if (now - last > 30) { const dt = Math.min(.1, (now - last) / 1000); clock += dt; have += (want - have) * Math.min(1, dt * (want ? 4.5 : 1.3)); last = now; draw(); } go(); };
    const go = () => { if (!raf && seen && !held && !calm.matches && !document.hidden) raf = requestAnimationFrame(tick); };
    // haze needs no detail, so half resolution keeps it cheap
    new ResizeObserver(() => { canvas.width = Math.max(1, canvas.clientWidth / 2 | 0); canvas.height = Math.max(1, canvas.clientHeight / 2 | 0); draw(); }).observe(canvas);
    new IntersectionObserver(([e]) => { seen = e.isIntersecting; last = performance.now(); go(); }).observe(canvas);
    document.addEventListener('visibilitychange', () => { last = performance.now(); go(); });
    document.addEventListener('theme', draw);
    calm.addEventListener('change', () => { last = performance.now(); go(); });
    canvas.aura = { gather: v => { want = v ? 1 : 0; if (calm.matches) { have = want; draw(); } }, hold: v => { held = v; last = performance.now(); go(); }, seek: s => { clock = s; draw(); } };
  }
  document.querySelectorAll('[data-aura]').forEach(c => start(c).catch(console.error));
})();
