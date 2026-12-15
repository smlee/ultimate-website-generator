/* Quern. One file for every page: the sand, the synth, the instrument, the enamels and the order form. No libraries. */
(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement, calm = matchMedia('(prefers-reduced-motion: reduce)');
const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), TAU = Math.PI * 2;
const store = { get(k) { try { return localStorage.getItem('quern-' + k); } catch { return null; } }, set(k, v) { try { localStorage.setItem('quern-' + k, v); } catch { /* private window: nothing is remembered */ } } };

/* ---------- The patches: knob positions 0 to 1, sixteen steps as MIDI notes, 0 is a rest ---------- */
const PATCHES = {
  kettle: { name: 'Kettle', k: [.22, .62, .56, .06, .5, .42], s: [69, 0, 72, 0, 76, 0, 0, 74, 0, 72, 0, 0, 67, 0, 0, 0] },
  thimble: { name: 'Thimble', k: [.4, .72, .14, .05, .34, .6], s: [72, 76, 0, 79, 0, 76, 72, 0, 74, 0, 77, 81, 0, 77, 74, 0] },
  'low-tide': { name: 'Low Tide', k: [.42, .3, .92, .18, .5, .12], s: [45, 0, 0, 0, 0, 0, 0, 48, 0, 0, 0, 0, 0, 43, 0, 0] },
  moth: { name: 'Moth', k: [.6, .5, .1, .14, .6, .84], s: [81, 84, 81, 0, 88, 0, 81, 84, 0, 86, 81, 0, 79, 0, 84, 0] },
  gravel: { name: 'Gravel', k: [.95, .42, .26, .86, .1, .5], s: [40, 0, 40, 43, 0, 40, 0, 47, 40, 0, 45, 0, 43, 0, 38, 0] },
  choir: { name: 'Choir', k: [.5, .46, .84, .05, .64, .26], s: [60, 0, 0, 64, 0, 0, 67, 0, 0, 71, 0, 0, 67, 0, 0, 64] },
  hiccup: { name: 'Hiccup', k: [.8, .56, .2, .4, .36, .58], s: [0, 57, 0, 57, 64, 0, 0, 60, 0, 57, 0, 69, 0, 0, 64, 0] },
  'porch-light': { name: 'Porch Light', k: [.12, .4, .72, 0, .74, .3], s: [64, 0, 0, 0, 71, 0, 0, 0, 69, 0, 0, 67, 0, 0, 0, 0] },
};
const KNOBS = ['Shape', 'Tone', 'Length', 'Grit', 'Echo', 'Speed'];
const NOTE = ['C', 'C sharp', 'D', 'D sharp', 'E', 'F', 'F sharp', 'G', 'G sharp', 'A', 'A sharp', 'B'];
const noteName = (m) => NOTE[m % 12] + ' ' + (Math.floor(m / 12) - 1), hz = (m) => 440 * 2 ** ((m - 69) / 12);

/* ---------- Sand. A figure is a standing wave; grains leave where it moves and stay where it is still ---------- */
const J = (n, x) => { const N = 36 + (x | 0); let s = 0; for (let i = 0; i < N; i++) { const t = Math.PI * (i + .5) / N; s += Math.cos(n * t - x * Math.sin(t)); } return s / N; };
function figureOf(midi, bright = .4) { // higher notes have more petals and finer lines; a brighter sound adds detail
  const p = clamp((midi - 36) / 60, 0, 1), i = Math.round(midi);
  return { n: 3 + ((i * 5) % 7) + Math.round(p * 4), k: 8 + p * 19, m: 5 + p * 13 + (i % 3), a: .28 + Math.round(clamp(bright, 0, 1) * 4) / 4 * .5 };
}
class Plate {
  constructor(canvas, o = {}) {
    this.c = canvas; this.x = canvas.getContext('2d'); this.o = { grains: 9000, size: 1.5, round: true, jump: 1, ...o };
    this.amp = 0; this.fig = null; this.key = ''; this.seen = false; this.hits = []; this.resize(); plates.add(this);
    new ResizeObserver(() => this.resize()).observe(canvas);
    new IntersectionObserver((e) => { this.seen = e[0].isIntersecting; }, { rootMargin: '300px' }).observe(canvas);
  }
  resize() {
    const r = this.c.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2); let w = Math.round((this.c.offsetWidth || r.width) * d), h = Math.round((this.c.offsetHeight || r.height) * d);
    const f = Math.min(1, 1500 / Math.max(w, h, 1)); w = Math.round(w * f); h = Math.round(h * f); if (this.o.round) h = w;
    if (!w || !h || (w === this.w && h === this.h)) return; const first = !this.w; this.w = w; this.h = h; this.d = d * f; this.c.width = w; this.c.height = h;
    this.img = this.x.createImageData(w, h); this.px = new Uint32Array(this.img.data.buffer); this.asp = this.o.round ? 1 : w / h;
    const n = Math.round(this.o.round ? this.o.grains : this.o.grains * clamp(w * h / 1.2e6, .35, innerWidth < 700 ? .5 : 1));
    if (first || n !== this.n) { this.n = n; this.P = new Float32Array(n * 2); this.H = new Float32Array(n); this.V = new Float32Array(n); for (let i = 0; i < n; i++) this.drop(i); }
    this.color(); this.key = ''; if (this.fig) this.figure(this.fig); this.settle(this.o.settle ?? 90);
  }
  drop(i) { if (this.o.round) { const a = Math.random() * TAU, r = Math.sqrt(Math.random()) * .95; this.P[i * 2] = Math.cos(a) * r; this.P[i * 2 + 1] = Math.sin(a) * r; } else { this.P[i * 2] = (Math.random() * 2 - 1) * this.asp; this.P[i * 2 + 1] = Math.random() * 2 - 1; } }
  color() { const s = getComputedStyle(this.c), p = (n, f) => { const m = (s.getPropertyValue(n).trim() || f).replace('#', ''); return [0, 2, 4].map((i) => parseInt(m.slice(i, i + 2), 16)); }; const pack = ([r, g, b], a = 255) => ((a << 24) | (b << 16) | (g << 8) | r) >>> 0; const q = (c, k) => c.map((v) => clamp(v * k, 0, 255)); const c = p('--sand', '#ffe7cf'); this.ink = [pack(c), pack(q(c, .84)), pack(q(c, 1.12)), pack(q(c, .7))]; this.sh = pack(p('--sand-shadow', '#04120c'), 120); }
  figure(f) { this.fig = f; }
  field() { // build the wave and its slope on a grid once, when the plate is first needed; every grain then reads it
    const f = this.fig; if (!f || !this.w) return; const k = [f.n, f.k.toFixed(1), f.m.toFixed(1), f.a, this.asp.toFixed(2)].join(); if (k === this.key) return; this.key = k;
    const G = this.G = this.o.round ? 168 : 180, W = this.W = Math.round(G * this.asp), v = new Float32Array(W * G), gx = this.gx = new Float32Array(W * G), gy = this.gy = new Float32Array(W * G); this.v = v;
    if (this.o.round) { const N = 260, A = new Float32Array(N), B = new Float32Array(N); let mx = 0; for (let i = 0; i < N; i++) { A[i] = J(f.n, f.k * i / N * 1.02); B[i] = J(0, f.m * i / N * 1.02); mx = Math.max(mx, Math.abs(A[i])); }
      for (let j = 0; j < G; j++) for (let i = 0; i < W; i++) { const X = (i + .5) / W * 2 - 1, Y = (j + .5) / G * 2 - 1, r = Math.min(N - 1, Math.hypot(X, Y) * N | 0); v[j * W + i] = clamp((A[r] * Math.cos(f.n * Math.atan2(X, -Y)) + f.a * B[r]) / mx * 1.1, -1, 1); }
    } else { // the sheet is one huge plate whose center sits right of the middle; the swell is evened out so the far petals still draw
      const N = 700, cx = this.asp > 1 ? this.asp * .55 : 0, cy = this.asp > 1 ? 0 : -.42, R = this.asp + cx + 1, A = new Float32Array(N), B = new Float32Array(N), K = f.k * .8, M = f.m * .8; for (let i = 0; i < N; i++) { const r = i / N * R, w = Math.sqrt(1 + K * r * .9); A[i] = J(f.n, K * r) * w; B[i] = J(0, M * r) * w; }
      for (let j = 0; j < G; j++) for (let i = 0; i < W; i++) { const X = ((i + .5) / W * 2 - 1) * this.asp - cx, Y = (j + .5) / G * 2 - 1 - cy, r = Math.min(N - 1, Math.hypot(X, Y) / R * N | 0); v[j * W + i] = clamp((A[r] * Math.cos(f.n * Math.atan2(X, -Y)) + f.a * .9 * B[r]) * 1.1, -1, 1); } }
    for (let j = 0; j < G; j++) for (let i = 0; i < W; i++) { const o = j * W + i, l = v[o - (i > 0)], r = v[o + (i < W - 1)], u = v[o - (j > 0 ? W : 0)], d = v[o + (j < G - 1 ? W : 0)], c = v[o]; let x = c * (r - l), y = c * (d - u); const m = Math.hypot(x, y); const s = m > 1e-6 ? Math.min(1, m * 26) / m : 0; gx[o] = x * s; gy[o] = y * s; }
  }
  settle(n) { this.todo = Math.max(this.todo || 0, n); } // sand finds its figure in slices between frames, so the page never waits for it
  work(end) { if (!this.todo || !this.fig || !this.w) return; do { this.step(.9, true); } while (--this.todo && performance.now() < end); if (!this.todo || !calm.matches) this.draw(); }
  hit(x, y, f = 1) { this.hits.push([x, y, f]); this.amp = Math.max(this.amp, .25); }
  step(A, still) {
    this.field();
    const { P, H, V, n, G, W, v, gx, gy, asp } = this, round = this.o.round, jit = .016 * A, pull = .0135 * Math.min(1, Math.sqrt(A) * 1.15), up = this.o.jump * A * .042; if (!v) return; const Q = this.o.round ? 190 : 260, QW = Math.ceil(Q * asp), occ = this.occ?.length === QW * Q ? this.occ.fill(0) : (this.occ = new Uint8Array(QW * Q));
    for (const h of this.hits) { for (let i = 0; i < n; i++) { const dx = P[i * 2] - h[0], dy = P[i * 2 + 1] - h[1], q = dx * dx + dy * dy; if (q < .05) { const w = (1 - q / .05) * h[2], l = Math.sqrt(q) + .02; P[i * 2] += dx / l * w * .07; P[i * 2 + 1] += dy / l * w * .07; V[i] += w * .03 * Math.random(); } } } this.hits.length = 0;
    for (let i = 0; i < n; i++) {
      const a = i * 2; let x = P[a], y = P[a + 1]; const gi = clamp((x / asp + 1) * .5 * W | 0, 0, W - 1), gj = clamp((y + 1) * .5 * G | 0, 0, G - 1), o = gj * W + gi; const e = Math.abs(v[o]), k = jit * (e + .1), w = e < .07 ? 0 : pull * (.25 + e); // grains within a bank have nowhere better to go
      x += (Math.random() - .5) * k * 2 - gx[o] * w; y += (Math.random() - .5) * k * 2 - gy[o] * w;
      const q = clamp((y + 1) * .5 * Q | 0, 0, Q - 1) * QW + clamp((x / asp + 1) * .5 * QW | 0, 0, QW - 1); if (occ[q]++ > 1 && A > .05) { x += (Math.random() - .5) * .03; y += (Math.random() - .5) * .03; } // full spot: spill over, so lines become banks
      if (round) { const r = x * x + y * y; if (r > .93) { const s = Math.sqrt(.93 / r) * .995; x *= s; y *= s; } } else { if (x > asp || x < -asp || y > 1 || y < -1) { this.drop(i); x = P[a]; y = P[a + 1]; } }
      P[a] = x; P[a + 1] = y;
      if (!still) { if (H[i] <= 0 && e * A > .09 && Math.random() < .3) V[i] = e * up * (.4 + Math.random()); if (H[i] > 0 || V[i] > 0) { H[i] += V[i]; V[i] -= .0045; if (H[i] < 0) { H[i] = 0; V[i] = 0; } } }
    }
  }
  draw() {
    if (!this.px) return;
    const { px, w, h, P, H, n, ink, sh, asp } = this, s = Math.max(2, Math.round(this.o.size * this.d)), hw = w / 2 / asp, hh = h / 2; px.fill(0);
    for (let i = 0; i < n; i++) { const X = (P[i * 2] + asp) * hw | 0, Y = (P[i * 2 + 1] + 1) * hh | 0, z = H[i] * hh | 0, c = ink[i & 3], g = (i % 5 === 0 && s > 1) ? s - 1 : s; let o = (Y + 1) * w + X + 1 + (z >> 1);
      if (X < 0 || X + g + 1 >= w || Y - z < 0 || Y + g + 1 >= h) continue;
      for (let j = 0; j < g; j++, o += w) for (let q = 0; q < g; q++) if (!px[o + q]) px[o + q] = sh;
      o = (Y - z) * w + X; for (let j = 0; j < g; j++, o += w) for (let q = 0; q < g; q++) px[o + q] = c; }
    this.x.putImageData(this.img, 0, 0);
  }
  tick() { if (!this.seen || !this.w) return; if (this.amp < .012 && !this.hits.length && !this.air) return; const A = clamp(this.amp, 0, 1); this.step(A); this.air = false; for (let i = 0; i < this.n; i += 7) if (this.H[i] > 0) { this.air = true; break; } this.draw(); this.amp *= .93; }
}
const plates = new Set(), frames = new Set();

/* ---------- The synth. Visual time runs with or without sound, so the sand moves either way ---------- */
const synth = {
  ctx: null, on: false, muted: false, vol: .6, running: false, k: PATCHES.kettle.k.slice(), steps: PATCHES.kettle.s.slice(), patch: 'kettle', oct: 0, last: 72, pos: -1, held: new Map(), queue: [], sim: { m: 69, t: -9, d: 1, b: .4 }, subs: new Set(),
  tell(e, d) { for (const f of this.subs) f(e, d); },
  now() { return this.ctx && this.on ? this.ctx.currentTime : performance.now() / 1000; },
  build() {
    const c = this.ctx = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive' });
    this.bus = c.createGain(); this.bus.gain.value = .5; this.drive = c.createWaveShaper(); this.drive.oversample = '2x'; this.post = c.createGain(); this.wet = c.createGain(); this.dly = c.createDelay(2); this.fb = c.createGain(); const lp = c.createBiquadFilter(); lp.frequency.value = 2400; const hp = c.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 160;
    this.lim = c.createDynamicsCompressor(); this.lim.threshold.value = -16; this.lim.ratio.value = 12; this.lim.attack.value = .003; this.lim.release.value = .18;
    this.out = c.createGain(); this.out.gain.value = 0; this.an = c.createAnalyser(); this.an.fftSize = 4096; this.an.smoothingTimeConstant = .35; this.an.minDecibels = -78; this.an.maxDecibels = -12; this.bins = new Uint8Array(this.an.frequencyBinCount); this.wave = new Float32Array(1024);
    this.bus.connect(this.drive).connect(this.post); this.post.connect(this.lim); this.post.connect(this.dly); this.dly.connect(hp).connect(lp); lp.connect(this.fb).connect(this.dly); lp.connect(this.wet).connect(this.lim); this.lim.connect(this.an); this.lim.connect(this.out).connect(c.destination); this.tables = {}; this.apply();
  },
  async sound(v) { // only ever called from a press or a key
    if (v) this.asked = true; if (v && !this.ctx) { try { this.build(); } catch { this.tell('nosound'); return; } }
    if (v) { await this.ctx.resume(); this.on = true; this.muted = false; this.next = this.ctx.currentTime + .06; this.queue.length = 0; } else this.muted = true; this.level(); this.tell('sound');
  },
  level() { if (this.ctx) this.out.gain.setTargetAtTime(this.muted ? 0 : this.vol ** 1.6 * .8, this.ctx.currentTime, .03); },
  set(i, v) { this.k[i] = clamp(v, 0, 1); this.apply(i); this.tell('knob', i); },
  apply(i) { if (!this.ctx) return; const t = this.ctx.currentTime, [, , , g, e] = this.k; if (i === undefined || i === 3) { const n = 1024, c = new Float32Array(n), d = 1 + g * g * 38; for (let j = 0; j < n; j++) { const x = j / (n - 1) * 2 - 1; let y = Math.tanh(x * d); if (g > .45) { const q = 2 ** (9 - (g - .45) * 11); y = y * (1 - (g - .45)) + Math.round(y * q) / q * (g - .45); } c[j] = y; } this.drive.curve = c; this.post.gain.setTargetAtTime(1 / (1 + g * 1.7), t, .02); } if (i === undefined || i === 4 || i === 5) { this.dly.delayTime.setTargetAtTime(Math.min(1.9, this.stepLen() * 3), t, .08); this.fb.gain.setTargetAtTime(e * .72, t, .05); this.wet.gain.setTargetAtTime(e * .75, t, .05); } },
  stepLen() { return 60 / (56 + this.k[5] * 124) / 4 * 1.0; },
  table(s) { const q = Math.round(s * 14); return this.tables[q] ||= (() => { const n = 40, re = new Float32Array(n), im = new Float32Array(n), p = 4.2 - q / 14 * 3.25; for (let i = 1; i < n; i++) im[i] = (i % 2 ? 1 : .25 + q / 14 * .75) / i ** p; return this.ctx.createPeriodicWave(re, im); })(); },
  voice(m, t, gate) { // two slightly detuned oscillators, one filter, one envelope
    if (!this.on) return null; const c = this.ctx, [sh, tone, len] = this.k, f = hz(m), g = c.createGain(), l = c.createBiquadFilter(), d = .09 + len * len * 3.2, cut = 180 * 2 ** (tone * 5.6) + f * .6, lo = Math.max(1, (84 - m) / 30); l.type = 'lowpass'; l.Q.value = 1 + tone * 4; l.frequency.setValueAtTime(Math.min(15000, cut * (1.6 + sh)), t); l.frequency.setTargetAtTime(Math.min(12000, cut), t, d * .35);
    const os = [-1, 1].map((s) => { const o = c.createOscillator(); o.setPeriodicWave(this.table(sh)); o.frequency.value = f; o.detune.value = s * (2 + sh * 7); o.connect(l); o.start(t); return o; });
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.3 * Math.min(1.5, lo ** .3), t + .004 + len * .012); g.gain.setTargetAtTime(.0001, t + .012, d * .42); l.connect(g).connect(this.bus); const end = t + d * 3.2 + .1; os.forEach((o) => o.stop(end)); const v = { g, os, m, t, end };
    v.off = (at, r = .05 + len * .25) => { g.gain.cancelScheduledValues(at); g.gain.setTargetAtTime(0, at, r); os.forEach((o) => { try { o.stop(at + r * 6); } catch { /* already over */ } }); };
    this.voices = (this.voices || []).filter((q) => q.end > t); if (this.voices.length >= 6) { const q = this.voices.shift(); q.off(t, .01); } this.voices.push(v); if (gate) v.off(t + gate); return v; },
  see(m, t) { this.queue.push({ m, t }); },
  down(m, id) { this.last = m; if (this.held.has(id)) return; if (!this.on && !this.asked) { this.asked = true; this.sound(true).then(() => { const h = this.held.get(id), v = this.voice(m, this.now()); if (h) h.v = v; else v?.off(this.now() + .12); }); } const t = this.now(); this.held.set(id, { m, v: this.voice(m, t) }); this.see(m, t); this.tell('keys'); this.tell('played'); },
  up(id) { const h = this.held.get(id); if (!h) return; this.held.delete(id); h.v?.off(this.now()); this.tell('keys'); },
  run(v) { this.running = v; this.next = this.now() + .05; this.n = 0; if (!v) { this.pos = -1; this.queue = this.queue.filter((q) => q.s === undefined); } this.tell('run'); },
  load(id) { const p = PATCHES[id]; if (!p) return; this.patch = id; this.k = p.k.slice(); this.steps = p.s.slice(); this.apply(); this.tell('patch'); },
  schedule() { if (!this.running) return; const t = this.now(); if (this.next < t - .3) this.next = t; while (this.next < t + .12) { const i = this.n % 16, m = this.steps[i]; this.queue.push({ s: i, m: m ? m + this.oct * 12 : 0, t: this.next }); if (m) this.voice(m + this.oct * 12, this.next); this.next += this.stepLen(); this.n++; } },
  read() { // what the sand should do now: from the analyser when there is sound, from the same envelope when there is not
    const t = this.now(); while (this.queue.length && this.queue[0].t <= t) { const q = this.queue.shift(); if (q.s !== undefined) { this.pos = q.s; this.tell('step', q.s); } if (q.m) this.sim = { m: q.m, t, d: .09 + this.k[2] ** 2 * 3.2, b: this.k[0] * .5 + this.k[1] * .5 }; }
    if (this.queue.length > 1 && this.queue[0].t > this.queue[this.queue.length - 1].t) this.queue.sort((a, b) => a.t - b.t);
    if (this.on) { this.an.getFloatTimeDomainData(this.wave); let e = 0; for (let i = 0; i < 1024; i++) e += this.wave[i] ** 2; e = Math.sqrt(e / 1024); this.an.getByteFrequencyData(this.bins); let b = 0, bi = 0, s = 0, w = 0; const r = this.ctx.sampleRate / 4096, N = Math.min(1400, 9000 / r | 0); for (let i = 4; i < N; i++) { const v = this.bins[i]; if (v > b) { b = v; bi = i; } w += v; s += v * i; }
      if (b > 60) { const m = Math.round(69 + 12 * Math.log2(bi * r / 440)); this.peak = Math.abs(m - this.sim.m) % 12 === 0 || Math.abs(m - this.sim.m) < 2 ? this.sim.m : m; this.bright = clamp(s / (w || 1) * r / 2600, 0, 1); } return { a: clamp(e * 5.2, 0, 1), m: this.peak || this.sim.m, b: this.bright ?? .4 }; }
    const a = Math.exp(-(t - this.sim.t) / (this.sim.d * .5 + .12)); return { a: a * .85, m: this.sim.m, b: this.sim.b }; },
};
let was = 0, load = 2; // a slow machine gets fewer grains, never fewer frames
function loop(t) { const dt = t - was; was = t; synth.schedule(); const r = synth.read(); for (const f of frames) f(t, r, dt); const c = performance.now(); for (const p of plates) p.tick(); const d = performance.now(); for (const p of plates) if (p.seen && performance.now() - d < 7) p.work(d + 7); load += ((d - c) - load) * .05; if (load > 11) { load = 5; for (const p of plates) if (p.n > 4000) p.n = Math.round(p.n * .7); } requestAnimationFrame(loop); }
setInterval(() => { if (document.hidden) return; synth.schedule(); }, 40);
document.addEventListener('pointerup', () => { if (synth.asked && !synth.on) synth.ctx?.resume(); }); // a touch only counts as a press when the finger lifts
document.addEventListener('visibilitychange', () => { if (!synth.ctx || !synth.on) return; if (document.hidden) synth.ctx.suspend(); else synth.ctx.resume(); });

/* ---------- The instrument. Pictures come from tools/render; the positions below use the same camera ---------- */
const C = Math.cos(.26), S = Math.sin(.26), PX = (x) => (x + 3.2) / 6.4 * 100, PY = (y, z) => (4.8 - (y * C + z * S)) / 9.6 * 100, LETTERS = ['A', 'W', 'S', 'E', 'D', 'F', 'T', 'G', 'Y', 'H', 'U', 'J', 'K'];
const el = (t, c, a = {}) => { const e = document.createElement(t); if (c) e.className = c; for (const k in a) e.setAttribute(k, a[k]); return e; };
const place = (e, x, y, w, h) => { e.style.left = x + '%'; e.style.top = y + '%'; e.style.width = w + '%'; e.style.height = h + '%'; };
function instrument(box) {
  const face = $('.q-face', box), keys = [], steps = [], knobs = [];
  const sand = el('canvas', 'q-sand', { 'aria-hidden': 'true' }), cw = 4.46 / 6.4 * 100, chh = 4.46 * C / 9.6 * 100; place(sand, 50 - cw / 2, PY(1.45, .76) - chh / 2, cw, chh); face.append(sand);
  const glass = el('div', 'q-glass', { 'aria-hidden': 'true' }); face.append(glass);
  const plate = new Plate(sand, { grains: innerWidth < 700 ? 8000 : 13000, size: 1.6 }); plate.figure(figureOf(69, .4)); plate.settle(110);
  sand.addEventListener('pointerdown', (e) => { const r = sand.getBoundingClientRect(); plate.hit((e.clientX - r.left) / r.width * 2 - 1, (e.clientY - r.top) / r.height * 2 - 1, 1.4); const m = 48 + Math.round((1 - (e.clientY - r.top) / r.height) * 36); synth.down(m, 'plate'); setTimeout(() => synth.up('plate'), 160); });
  // ring of sixteen steps
  const ring = el('div', 'q-ring', { role: 'group', 'aria-label': 'Sixteen steps. Arrow keys move around the ring, Enter turns a step on or off with the last note you played.' });
  for (let i = 0; i < 16; i++) { const a = i / 16 * TAU, b = el('button', 'q-step', { type: 'button', tabindex: i ? -1 : 0 }); const x = Math.sin(a) * 2.6, y = 1.45 + Math.cos(a) * 2.6; place(b, PX(x) - 4.6, PY(y, 1.02) - 3.07, 9.2, 6.14); b.append(el('i')); b.firstChild.style.setProperty('--bx', PX(x)); b.firstChild.style.setProperty('--by', PY(y, 1.02)); b.addEventListener('click', () => { synth.steps[i] = synth.steps[i] ? 0 : clamp(synth.last - synth.oct * 12, 24, 100); if (synth.steps[i]) synth.see(synth.steps[i] + synth.oct * 12, synth.now()), synth.on && !synth.running && synth.voice(synth.steps[i] + synth.oct * 12, synth.now()); paintSteps(); synth.tell('edit'); });
    b.addEventListener('keydown', (e) => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return; e.preventDefault(); const n = steps[(i + d + 16) % 16]; steps.forEach((s) => { s.tabIndex = -1; }); n.tabIndex = 0; n.focus(); }); steps.push(b); ring.append(b); }
  face.append(ring);
  // six knobs: drag up or down, wheel, arrow keys, double click for the patch's own setting
  KNOBS.forEach((name, i) => { const b = el('div', 'q-knob', { role: 'slider', tabindex: 0, 'aria-label': name, 'aria-valuemin': 0, 'aria-valuemax': 100 }); const w = 100 / 6.4, h = 100 / 9.6; place(b, PX((i - 2.5) * .92) - w / 2, PY(-1.83, .6) - h / 2, w, h); let y0, v0, x0;
    b.addEventListener('pointerdown', (e) => { b.setPointerCapture(e.pointerId); y0 = e.clientY; x0 = e.clientX; v0 = synth.k[i]; b.classList.add('held'); if (!synth.running) synth.see(synth.last, synth.now()); }); b.addEventListener('pointermove', (e) => { if (y0 === undefined) return; synth.set(i, v0 + ((y0 - e.clientY) + (e.clientX - x0) * .6) / 170); }); const end = () => { y0 = undefined; b.classList.remove('held'); }; b.addEventListener('pointerup', end); b.addEventListener('pointercancel', end);
    b.addEventListener('dblclick', () => synth.set(i, PATCHES[synth.patch].k[i])); b.addEventListener('keydown', (e) => { const d = { ArrowUp: .04, ArrowRight: .04, ArrowDown: -.04, ArrowLeft: -.04, PageUp: .2, PageDown: -.2 }[e.key]; if (d) { e.preventDefault(); synth.set(i, synth.k[i] + d); } else if (e.key === 'Home' || e.key === 'End') { e.preventDefault(); synth.set(i, e.key === 'End' ? 1 : 0); } });
    const tip = el('span', 'q-tip', { 'aria-hidden': 'true' }); b.append(tip); knobs.push(b); face.append(b); });
  // thirteen keys
  const bed = el('div', 'q-keys', { role: 'group', 'aria-label': 'Keyboard, one octave. The letters A to K play it too.' }); const whites = [0, 2, 4, 5, 7, 9, 11, 12], blacks = { 1: 0, 3: 1, 6: 3, 8: 4, 10: 5 };
  const R = (x0, x1, yt, yb, zt, zb = zt) => { const l = PX(x0), t = PY(yt, zt); return [l, t, PX(x1) - l, PY(yb, zb) - t]; };
  const mk = (n, rect, cls) => { const b = el('button', 'q-key ' + cls, { type: 'button', 'aria-label': NOTE[n % 12] + (n === 12 ? ' high' : '') }), im = el('i'), tx = el('b', '', { 'aria-hidden': 'true' }); tx.textContent = LETTERS[n]; place(b, ...rect); im.style.setProperty('--w', rect[2]); im.style.setProperty('--h', rect[3]); im.style.setProperty('--l', rect[0]); im.style.setProperty('--t', rect[1]); b.append(im, tx); keys[n] = b; bed.append(b);
    const id = 'p' + n; b.addEventListener('pointerdown', (e) => { e.preventDefault(); b.focus({ preventScroll: true }); b.releasePointerCapture?.(e.pointerId); synth.down(60 + n + synth.oct * 12, id); slide = true; }); b.addEventListener('pointerenter', (e) => { if (slide && e.buttons) synth.down(60 + n + synth.oct * 12, id); }); b.addEventListener('pointerleave', () => synth.up(id)); b.addEventListener('pointerup', () => synth.up(id)); b.addEventListener('pointercancel', () => synth.up(id));
    b.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) { e.preventDefault(); synth.down(60 + n + synth.oct * 12, id); } }); b.addEventListener('keyup', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); synth.up(id); } }); b.addEventListener('blur', () => synth.up(id)); };
  let slide = false; addEventListener('pointerup', () => { slide = false; });
  whites.forEach((n, i) => { const x0 = (i - 4) * .69 + .012, r = R(x0, x0 + .666, -2.735, -4.235, .68, .5); mk(n, r, 'white'); const cut = (bi) => [((bi - 3) * .69 - .245), ((bi - 3) * .69 + .245)], bot = (PY(-3.72, .5) - r[1]) / r[3] * 100, L = i - 1, A = [0, 1, 3, 4, 5].includes(L) ? (PX(cut(L)[1]) - r[0]) / r[2] * 100 : 0, B = [0, 1, 3, 4, 5].includes(i) ? (PX(cut(i)[0]) - r[0]) / r[2] * 100 : 100; keys[n].style.clipPath = `polygon(${A}% 0,${B}% 0,${B}% ${bot}%,100% ${bot}%,100% 100%,0 100%,0 ${bot}%,${A}% ${bot}%)`; });
  for (const n in blacks) { const x = (blacks[n] + 1 - 4 + 0) * .69 ; mk(+n, R(x - .215, x + .215, -2.72, -3.675, .91, .48), 'black'); } face.append(bed);
  const paintSteps = () => steps.forEach((b, i) => { const m = synth.steps[i]; b.setAttribute('aria-pressed', !!m); b.setAttribute('aria-label', `Step ${i + 1}, ${m ? noteName(m + synth.oct * 12) : 'rest'}`); });
  const paintKnob = (i) => { const v = synth.k[i], b = knobs[i]; b.style.setProperty('--f', Math.round(v * 30)); b.setAttribute('aria-valuenow', Math.round(v * 100)); b.lastChild.textContent = i === 5 ? Math.round(56 + v * 124) + ' bpm' : Math.round(v * 100); };
  const paintKeys = () => { const on = new Set([...synth.held.values()].map((h) => h.m - 60 - synth.oct * 12)); keys.forEach((k, n) => k.classList.toggle('on', on.has(n))); };
  paintSteps(); KNOBS.forEach((_, i) => paintKnob(i)); let cur = -1;
  synth.subs.add((e, d) => { if (e === 'knob') paintKnob(d); if (e === 'patch') { KNOBS.forEach((_, i) => paintKnob(i)); paintSteps(); } if (e === 'octave') paintSteps(); if (e === 'keys') paintKeys(); if (e === 'step' || (e === 'run' && !synth.running)) { steps[cur]?.classList.remove('now'); cur = e === 'step' ? d : -1; steps[cur]?.classList.add('now'); } });
  follow(plate, 1); box.classList.add('ready');
}
// a plate that follows the sound
const followers = [];
function follow(p, g = 1, when = () => true) { followers.push([p, g, when]); }
let shown = 0, hold = 0;
frames.add((t, r) => { if (r.a > .05 && r.m !== shown && t - hold > 70) { shown = r.m; hold = t; } for (const [p, g, when] of followers) { if (!when() || calm.matches && !synth.held.size && !synth.running) continue; if (shown) p.figure(figureOf(shown, r.b)); p.amp = Math.max(p.amp, r.a * g * (calm.matches ? .25 : 1)); } });

/* ---------- Computer keys ---------- */
const MAP = Object.fromEntries(LETTERS.map((l, i) => [l.toLowerCase(), i]));
const typing = (e) => e.target.closest?.('input:not([type=range]):not([type=radio]):not([type=checkbox]),select,textarea') || e.ctrlKey || e.metaKey || e.altKey;
function shift(d) { synth.oct = clamp(synth.oct + d, -2, 2); for (const k of [...synth.held.keys()]) synth.up(k); synth.tell('octave'); }
if ($('[data-instrument]')) {
  addEventListener('keydown', (e) => { if (typing(e) || e.repeat) return; const k = e.key.toLowerCase(); if (k in MAP) { synth.down(60 + MAP[k] + synth.oct * 12, 'k' + k); } else if (k === 'z') shift(-1); else if (k === 'x') shift(1); else if (k === 'm') toggleSound(); else if (k === ' ' && $('[data-instrument]').getBoundingClientRect().bottom > 80 && !e.target.closest('button,a,[role=slider],input,label,summary')) { e.preventDefault(); synth.run(!synth.running); } });
  addEventListener('keyup', (e) => synth.up('k' + e.key.toLowerCase())); addEventListener('blur', () => { for (const k of [...synth.held.keys()]) synth.up(k); });
}
const toggleSound = () => synth.sound(!(synth.on && !synth.muted));

/* ---------- Page controls ---------- */
function controls() {
  const live = $('#live'), say = (t) => { if (live) live.textContent = t; };
  $$('[data-sound]').forEach((b) => b.addEventListener('click', () => { const start = !synth.on; toggleSound(); if (start && !synth.running && !b.hasAttribute('data-quiet')) synth.run(true); }));
  $$('[data-run]').forEach((b) => b.addEventListener('click', () => synth.run(!synth.running)));
  $$('[data-octave]').forEach((b) => b.addEventListener('click', () => shift(+b.dataset.octave)));
  $$('[data-volume]').forEach((r) => r.addEventListener('input', () => { synth.vol = r.value / 100; if (synth.muted && synth.on) synth.muted = false; synth.level(); synth.tell('sound'); }));
  $$('select[data-patch]').forEach((s) => s.addEventListener('change', () => { synth.load(s.value); if (!synth.running) synth.run(true); }));
  $$('[data-clear]').forEach((b) => b.addEventListener('click', () => { synth.steps.fill(0); synth.tell('patch-edit'); synth.subs.forEach((f) => f('octave')); say('All sixteen steps are empty.'); }));
  const paint = (e) => { const loud = synth.on && !synth.muted; root.classList.toggle('loud', loud); $$('[data-sound]').forEach((b) => { b.setAttribute('aria-pressed', loud); const t = $('span', b); if (t) t.textContent = loud ? 'Mute' : synth.on ? 'Sound back on' : b.dataset.label || 'Turn the sound on'; });
    $$('[data-run]').forEach((b) => { b.setAttribute('aria-pressed', synth.running); $('span', b).textContent = synth.running ? 'Stop steps' : 'Run steps'; }); $$('[data-oct]').forEach((o) => { o.textContent = (synth.oct > 0 ? '+' : synth.oct < 0 ? '−' : '') + Math.abs(synth.oct); }); $$('select[data-patch]').forEach((s) => { s.value = synth.patch; });
    $$('[data-play]').forEach((b) => { const on = synth.running && synth.patch === b.dataset.play; b.setAttribute('aria-pressed', on); $('span', b).textContent = on ? 'Stop' : 'Play'; b.closest('[data-card]')?.classList.toggle('playing', on); }); if (e === 'nosound') say('This browser has no audio. The sand still moves.'); };
  synth.subs.add((e) => { if (e !== 'step' && e !== 'keys' && e !== 'knob') paint(e); }); paint();
  $$('[data-play]').forEach((b) => b.addEventListener('click', async () => { const id = b.dataset.play; if (synth.running && synth.patch === id) return synth.run(false); if (!synth.on || synth.muted) await synth.sound(true); synth.run(false); synth.load(id); synth.run(true); }));
  $$('[data-figure]').forEach((c) => { const id = c.dataset.figure, P = PATCHES[id], m = P ? P.s.find(Boolean) : +c.dataset.note, card = c.closest('[data-card]'), p = new Plate(c, { grains: +c.dataset.grains || 3200, size: +c.dataset.size || 1.2, round: c.dataset.rect === undefined, settle: 170 }); p.figure(figureOf(m, P ? (P.k[0] + P.k[1]) / 2 : .5)); p.settle(170); if (id) follow(p, 1, () => synth.running && synth.patch === id); else if (c.dataset.follow !== undefined) follow(p, +c.dataset.follow || 1); card?.addEventListener('pointerenter', () => { if (!calm.matches) p.amp = .5; });
    c.addEventListener('pointermove', (e) => { const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 2 - 1, y = (e.clientY - r.top) / r.height * 2 - 1; if (Math.hypot(e.movementX, e.movementY) > 1) p.hit(x * p.asp, y, .35); }); });
  // the pitch band: one slider, one wide plate
  $$('[data-pitch]').forEach((r) => { const p = [...plates].find((q) => q.c.id === r.dataset.pitch), o = $('#' + r.id + '-out'); let t = 0, auto = !calm.matches, v = null, hush; const go = (m, play) => { const f = figureOf(m, .5); p.figure(f); p.amp = Math.max(p.amp, .75); if (o) o.textContent = `${Math.round(hz(m))} Hz`; r.setAttribute('aria-valuetext', `${noteName(m)}, ${Math.round(hz(m))} hertz`); if (play && synth.on) { v?.off(synth.now(), .04); v = synth.voice(m, synth.now()); clearTimeout(hush); hush = setTimeout(() => v?.off(synth.now(), .2), 500); } };
    let last = -1; r.addEventListener('input', () => { auto = false; const m = Math.round(+r.value); if (m !== last) { last = m; go(m, true); } }); r.addEventListener('pointerdown', () => { auto = false; }); r.addEventListener('focus', () => { if (r.matches(':focus-visible')) auto = false; }); const sc = [40, 45, 52, 57, 64, 69, 76, 81, 88, 81, 69, 57]; let i = 4; go(+r.value); frames.add((now) => { if (!auto || !p.seen || now - t < 2100) return; t = now; i = (i + 1) % sc.length; r.value = sc[i]; go(sc[i]); }); });
}

/* ---------- Enamel: the whole site wears the color of the instrument you pick ---------- */
const ENAMELS = ['rhubarb', 'fennel', 'beet'];
function enamel(id, save = true) { if (!ENAMELS.includes(id)) return; root.dataset.enamel = id; if (save) store.set('enamel', id); $$('[data-enamel-img]').forEach((i) => { i.src = i.dataset.enamelImg.replace('*', id); }); $$('[data-enamel-set]').forEach((b) => { if (b.type === 'radio') b.checked = b.value === id; else b.setAttribute('aria-pressed', b.dataset.enamelSet === id); }); $$('[data-enamel-name]').forEach((n) => { n.textContent = id[0].toUpperCase() + id.slice(1); }); const m = $('meta[name=theme-color]'); if (m) m.content = getComputedStyle(root).getPropertyValue('--ground').trim(); for (const p of plates) { p.color(); p.draw(); } }

/* ---------- The order. Nothing leaves the page ---------- */
function order() {
  const f = $('#order'); if (!f) return; const $usd = (n) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n); const total = () => { const s = f.sleeve.checked ? 58 : 0, c = f.country.value === 'CA' ? 30 : 0; $('#sum-sleeve').hidden = !s; $('#sum-ship').textContent = c ? $usd(c) : 'Free'; $$('[data-total]').forEach((t) => { t.textContent = $usd(690 + s + c); }); $('#zip-label').textContent = f.country.value === 'CA' ? 'Postal code' : 'ZIP code'; }; f.addEventListener('input', total); total();
  const rules = { name: (v) => v.trim() ? '' : 'Type a name for the parcel.', email: (v) => /^\S+@\S+\.\S+$/.test(v) ? '' : 'That email is missing something. It should look like you@example.com.', street: (v) => v.trim().length > 4 ? '' : 'Type a street and number.', city: (v) => v.trim() ? '' : 'Type a city.', zip: (v) => (f.country.value === 'CA' ? /^[a-z]\d[a-z] ?\d[a-z]\d$/i : /^\d{5}(-\d{4})?$/).test(v.trim()) ? '' : f.country.value === 'CA' ? 'A Canadian postal code looks like K1A 0B1.' : 'A ZIP code has five digits.' };
  const check = (n) => { const i = f[n], m = rules[n](i.value), p = $('#' + n + '-error'); p.textContent = m; i.setAttribute('aria-invalid', !!m); return !m; }; for (const n in rules) f[n].addEventListener('blur', () => { if (f[n].value) check(n); }); for (const n in rules) f[n].addEventListener('input', () => { if (f[n].getAttribute('aria-invalid') === 'true') check(n); });
  f.addEventListener('submit', (e) => { e.preventDefault(); const bad = Object.keys(rules).filter((n) => !check(n)); if (bad.length) { f[bad[0]].focus(); return; } const b = $('button[type=submit]', f); b.disabled = true; $('span', b).textContent = 'Packing the sand'; setTimeout(() => { $('#order-view').hidden = true; const d = $('#done'); d.hidden = false; scrollTo({ top: 0 }); $('h1', d).focus(); const c = $('#done canvas'), p = [...plates].find((q) => q.c === c); let h = 7; for (const ch of f.name.value) h = (h * 31 + ch.charCodeAt(0)) % 997; $('#done-name').textContent = f.name.value.trim().split(/\s+/)[0]; if (p) { p.resize(); p.figure(figureOf(50 + h % 40, (h % 5) / 4)); p.amp = 1; let n = 0; const go = () => { p.amp = 1 - n / 90; if (++n < 90) requestAnimationFrame(go); }; calm.matches ? p.settle(200) : go(); } b.disabled = false; $('span', b).textContent = 'Place my order'; f.reset(); enamel(root.dataset.enamel); total(); }, 900); });
  $('#again')?.addEventListener('click', () => { $('#done').hidden = true; $('#order-view').hidden = false; scrollTo({ top: 0 }); $('#order-view h1').focus(); });
}

/* ---------- Start ---------- */
const q = new URLSearchParams(location.search); $$('[data-enamel-set]').forEach((b) => b.addEventListener(b.type === 'radio' ? 'change' : 'click', () => { enamel(b.value || b.dataset.enamelSet); for (const p of plates) if (!calm.matches) p.amp = Math.max(p.amp, .6); }));
if (PATCHES[q.get('patch')]) synth.load(q.get('patch')); controls(); $$('[data-instrument]').forEach(instrument); enamel(q.get('enamel') || store.get('enamel') || root.dataset.enamel || 'rhubarb', !!q.get('enamel')); order(); synth.tell('patch');
if ($('[data-instrument]') && !calm.matches) synth.run(true);
window.Quern = { synth, plates, Plate, figureOf, enamel }; requestAnimationFrame(loop);
})();
