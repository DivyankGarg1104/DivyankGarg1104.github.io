/*
  Particle field (raw WebGL, no libraries).
  Three shapes share the same particles:
    0 = globe       (geospatial roots: ISRO, Survey of India)
    1 = terrain     (data landscape)
    2 = clusters    (embedding space / AI)
  main.js calls Field.scene(n) as sections come into view.
*/
(function () {
  "use strict";
  const canvas = document.getElementById("field");
  const gl = canvas.getContext("webgl", { antialias: false, alpha: true, premultipliedAlpha: false, powerPreference: "high-performance" });
  if (!gl) { canvas.remove(); window.Field = { scene() {}, start() {} }; return; }

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const small = window.matchMedia("(max-width: 760px)").matches;
  const N = small ? 4200 : 9000;

  /* ---------- seeded random + noise ---------- */
  let s = 1234567;
  const rnd = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
  const gauss = () => { let u = 0, v = 0; while (!u) u = rnd(); while (!v) v = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
  const G = 32, grid = Array.from({ length: G * G }, rnd);
  const sm = (t) => t * t * (3 - 2 * t);
  const vn = (x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y), xf = sm(x - xi), yf = sm(y - yi);
    const g = (i, j) => grid[((j & 31) * G) + (i & 31)];
    const a = g(xi, yi) + (g(xi + 1, yi) - g(xi, yi)) * xf;
    const b = g(xi, yi + 1) + (g(xi + 1, yi + 1) - g(xi, yi + 1)) * xf;
    return a + (b - a) * yf;
  };

  /* ---------- shapes ---------- */
  const A = new Float32Array(N * 3), B = new Float32Array(N * 3), C = new Float32Array(N * 3), R = new Float32Array(N);
  const golden = Math.PI * (3 - Math.sqrt(5));
  const centers = [];
  for (let k = 0; k < 7; k++) {
    const y = 1 - (k / 6) * 2, r = Math.sqrt(1 - y * y), th = k * golden * 1.7;
    centers.push([Math.cos(th) * r * 1.55, y * 1.05, Math.sin(th) * r * 1.55]);
  }
  const side = Math.ceil(Math.sqrt(N * 1.6));
  for (let i = 0; i < N; i++) {
    R[i] = rnd();
    // globe: fibonacci sphere with a thin shell
    const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), th = i * golden;
    const shell = 1.45 + (rnd() - 0.5) * 0.04;
    A[i * 3] = Math.cos(th) * r * shell; A[i * 3 + 1] = y * shell; A[i * 3 + 2] = Math.sin(th) * r * shell;
    // terrain: grid with layered noise heights
    const gx = (i % side) / side, gz = Math.floor(i / side) / (N / side);
    const x = (gx - 0.5) * 6.2, z = (gz - 0.5) * 3.6;
    const h = vn(x * 0.7 + 3, z * 0.7 + 5) * 0.9 + vn(x * 1.6, z * 1.6) * 0.3;
    B[i * 3] = x; B[i * 3 + 1] = h - 0.85; B[i * 3 + 2] = z;
    // clusters: gaussian blobs around 7 centres, a few stragglers between
    const c = centers[i % 7], spread = rnd() < 0.12 ? 0.55 : 0.2;
    C[i * 3] = c[0] + gauss() * spread; C[i * 3 + 1] = c[1] + gauss() * spread; C[i * 3 + 2] = c[2] + gauss() * spread;
  }

  /* ---------- shaders ---------- */
  const vs = `
    attribute vec3 aA; attribute vec3 aB; attribute vec3 aC; attribute float aR;
    uniform float uMorph, uTime, uSize, uAspect, uScale;
    uniform vec2 uOffset; uniform mat3 uRot;
    varying float vT; varying float vFade;
    float ease(float t){ return t*t*(3.0-2.0*t); }
    void main(){
      float m1 = ease(clamp((uMorph - aR*0.35)/0.65, 0.0, 1.0));
      float m2 = ease(clamp((uMorph - 1.0 - aR*0.35)/0.65, 0.0, 1.0));
      vec3 b = aB;
      b.y += 0.16*sin(b.x*1.6 + uTime*0.6) * cos(b.z*1.2 + uTime*0.45);
      vec3 p = mix(mix(aA, b, m1), aC, m2);
      p += 0.018*vec3(sin(uTime*0.7 + aR*40.0), cos(uTime*0.6 + aR*31.0), sin(uTime*0.5 + aR*23.0));
      p = uRot * (p * uScale);
      float z = p.z + 4.6;
      vec2 proj = p.xy * (2.6 / z);
      gl_Position = vec4(proj.x / uAspect + uOffset.x, proj.y + uOffset.y, 0.0, 1.0);
      gl_PointSize = uSize * (3.4 / z) * (0.55 + aR * 0.9);
      vT = clamp(p.y * 0.3 + 0.5 + (aR - 0.5) * 0.25, 0.0, 1.0);
      vFade = clamp(1.25 - (z - 3.0) * 0.32, 0.25, 1.0);
    }`;
  const fs = `
    precision mediump float;
    uniform float uOpacity;
    varying float vT; varying float vFade;
    void main(){
      vec2 c = gl_PointCoord - 0.5;
      float d = length(c);
      float a = smoothstep(0.5, 0.0, d);
      vec3 teal = vec3(0.325, 0.902, 0.769);
      vec3 indigo = vec3(0.427, 0.486, 1.0);
      vec3 col = mix(indigo, teal, vT);
      float core = smoothstep(0.22, 0.0, d);
      gl_FragColor = vec4(col + core*0.35, (a*0.75 + core*0.6) * uOpacity * vFade);
    }`;
  const sh = (type, src) => { const o = gl.createShader(type); gl.shaderSource(o, src); gl.compileShader(o); return o; };
  const prog = gl.createProgram();
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, fs));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { canvas.remove(); window.Field = { scene() {}, start() {} }; return; }
  gl.useProgram(prog);
  const attr = (name, data, size) => {
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, name); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
  };
  attr("aA", A, 3); attr("aB", B, 3); attr("aC", C, 3); attr("aR", R, 1);
  const U = {}; ["uMorph", "uTime", "uSize", "uAspect", "uScale", "uOffset", "uRot", "uOpacity"].forEach((n) => (U[n] = gl.getUniformLocation(prog, n)));
  gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE); gl.clearColor(0, 0, 0, 0);

  /* ---------- scenes ---------- */
  const SCENES = small
    ? [{ morph: 0, ox: 0.35, oy: 0.3, scale: 0.62, opacity: 0.7, pitch: 0.25 },
       { morph: 1, ox: 0, oy: -0.1, scale: 0.7, opacity: 0.35, pitch: 0.5 },
       { morph: 2, ox: 0, oy: 0, scale: 0.75, opacity: 0.3, pitch: 0.3 }]
    : [{ morph: 0, ox: 0.5, oy: 0.02, scale: 0.74, opacity: 0.95, pitch: 0.25 },
       { morph: 1, ox: 0, oy: -0.18, scale: 1.0, opacity: 0.5, pitch: 0.55 },
       { morph: 2, ox: 0.25, oy: 0, scale: 0.95, opacity: 0.42, pitch: 0.3 }];
  const cur = Object.assign({}, SCENES[0], { opacity: 0 });
  let target = SCENES[0];
  let mx = 0, my = 0, tmx = 0, tmy = 0, yaw = 0, W = 0, H = 0, dpr = 1;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, small ? 1.5 : 1.75);
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
  }
  resize();
  let lastW = W;
  window.addEventListener("resize", () => { if (Math.abs(window.innerWidth - lastW) > 30 || !small) { lastW = window.innerWidth; resize(); } });
  window.addEventListener("pointermove", (e) => { tmx = e.clientX / W - 0.5; tmy = e.clientY / H - 0.5; }, { passive: true });

  let t0 = performance.now(), last = t0, running = false;
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    const k = 1 - Math.pow(0.0015, dt);       // smooth, frame-rate independent easing
    for (const key of ["morph", "ox", "oy", "scale", "opacity", "pitch"]) cur[key] += (target[key] - cur[key]) * k * (key === "morph" ? 0.55 : 1);
    mx += (tmx - mx) * k * 0.6; my += (tmy - my) * k * 0.6;
    if (!reduce) yaw += dt * 0.07;
    const ya = yaw + mx * 0.5, pi = cur.pitch + my * 0.25;
    const cy = Math.cos(ya), sy = Math.sin(ya), cp = Math.cos(pi), sp = Math.sin(pi);
    // rotation: yaw around Y, then pitch around X (column-major)
    const rot = [cy, sy * sp, -sy * cp, 0, cp, sp, sy, -cy * sp, cy * cp];
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(U.uMorph, cur.morph);
    gl.uniform1f(U.uTime, reduce ? 0 : (now - t0) / 1000);
    gl.uniform1f(U.uSize, (small ? 4.6 : 5.2) * dpr);
    gl.uniform1f(U.uAspect, W / H);
    gl.uniform1f(U.uScale, cur.scale * (W < H ? 1 : Math.min(1.15, H / 760)));
    gl.uniform2f(U.uOffset, cur.ox, cur.oy);
    gl.uniformMatrix3fv(U.uRot, false, rot);
    gl.uniform1f(U.uOpacity, cur.opacity);
    gl.drawArrays(gl.POINTS, 0, N);
    requestAnimationFrame(frame);
  }

  window.Field = {
    scene(n) { target = SCENES[n] || SCENES[0]; },
    start() { if (!running) { running = true; requestAnimationFrame((t) => { last = t; frame(t); }); } }
  };
})();
