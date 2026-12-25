// All sound effects and music are made here with maths. Nothing is downloaded, so there is no licence to worry about.
export const SR = 48000;
const TAU = Math.PI * 2, rnd = seed => { let s = seed * 9301 + 49297; return () => (s = (s * 16807 + 11) % 2147483647) / 2147483647 * 2 - 1; };
const make = (sec, f) => { const a = new Float32Array(Math.round(sec * SR)); for (let i = 0; i < a.length; i++) a[i] = f(i / SR, i / a.length); return a; };
const env = (u, a = .02, r = 3) => Math.min(1, u / a) * (1 - u) ** r;
const sweep = (sec, f0, f1, shape, vol = .5, wave = Math.sin) => { let p = 0; return make(sec, (t, u) => { p += TAU * (f0 * (f1 / f0) ** u) / SR; return wave(p) * shape(u) * vol; }); };
const noise = (sec, lo, hi, shape, vol = .5, seed = 1) => { const r = rnd(seed); let l = 0, h = 0; return make(sec, (t, u) => { const f = typeof lo === "function" ? lo(u) : lo, k = 1 - Math.exp(-TAU * f / SR); l += k * (r() - l); h += (1 - Math.exp(-TAU * hi / SR)) * (l - h); return (l - h) * shape(u, t) * vol * 3; }); };
const mix = (...xs) => { const o = new Float32Array(Math.max(...xs.map(x => x.length))); for (const x of xs) for (let i = 0; i < x.length; i++) o[i] += x[i]; return o; };
const late = (x, s) => { const o = new Float32Array(x.length + Math.round(s * SR)); o.set(x, Math.round(s * SR)); return o; };
// Dave's own voice: a buzzy tone through two mouth-shaped filters, so he can yelp without words.
function yelp(sec, pitch, vowel = [800, 1250], vol = .5, shake = 7) {
  let p = 0; const st = vowel.map(() => [0, 0]);
  return make(sec, (t, u) => { const f = pitch(u) * (1 + .03 * Math.sin(TAU * shake * t)); p = (p + f / SR) % 1; const src = (p < .4 ? 1 - p * 2.5 : -.25) * .5; let o = 0;
    vowel.forEach((fr, i) => { const r = .985, s = st[i], y = src * (1 - r) * 2 + 2 * r * Math.cos(TAU * fr / SR) * s[0] - r * r * s[1]; s[1] = s[0]; s[0] = y; o += y * (i ? .7 : 1); });
    return Math.tanh(o * 1.6) * Math.min(1, u * 30) * Math.min(1, (1 - u) * 8) * vol; });
}
export const SFX = {
  whoosh: () => noise(.38, u => 300 + 3800 * Math.sin(u * Math.PI), 200, u => Math.sin(u * Math.PI) ** 2, .55),
  pop: () => sweep(.11, 320, 900, u => env(u, .05, 2), .5),
  boing: () => { let p = 0; return make(.55, (t, u) => { p += TAU * (170 + 90 * Math.sin(TAU * 11 * t) * (1 - u) + 160 * u) / SR; return (Math.sin(p) + .4 * Math.sin(p * 2)) * env(u, .01, 2) * .42; }); },
  thud: () => mix(sweep(.3, 150, 42, u => env(u, .01, 3), .9), noise(.09, 900, 60, u => env(u, .01, 3), .5)),
  boom: () => mix(sweep(1.1, 95, 28, u => env(u, .005, 2.4), 1), noise(1.1, u => 1400 * (1 - u) + 90, 30, u => env(u, .005, 2.6), .7, 4)),
  crack: () => mix(noise(.07, 6000, 900, u => env(u, .01, 3), .9, 7), late(noise(.12, 3200, 500, u => env(u, .01, 3), .7, 9), .05), late(sweep(.35, 900, 160, u => env(u, .01, 2), .22), .08)),
  tick: () => noise(.03, 5000, 1500, u => env(u, .02, 4), .5, 3),
  ding: () => make(.9, (t, u) => (Math.sin(TAU * 1318 * t) + .5 * Math.sin(TAU * 2637 * t)) * env(u, .004, 4) * .25),
  slide: () => sweep(.7, 1100, 210, u => env(u, .05, .7), .26),
  up: () => sweep(.45, 260, 980, u => env(u, .05, .8), .26),
  splash: () => mix(noise(.7, u => 5200 * (1 - u) + 500, 250, u => env(u, .02, 2.2), .7, 5), sweep(.2, 300, 80, u => env(u, .02, 2), .5)),
  bubbles: () => mix(...[0, .11, .19, .31, .4, .52].map((d, i) => late(sweep(.09, 300 + i * 70, 800 + i * 90, u => env(u, .1, 2), .28), d))),
  gulp: () => mix(sweep(.13, 420, 150, u => env(u, .1, 1.4), .5), late(sweep(.12, 180, 480, u => env(u, .1, 1.6), .4), .12)),
  squelch: () => mix(noise(.32, u => 700 + 900 * Math.sin(u * 14) ** 2, 120, u => env(u, .05, 1.5), .8, 6), sweep(.28, 210, 90, u => env(u, .05, 1.5), .35)),
  alarm: () => make(.8, (t, u) => Math.sign(Math.sin(TAU * (t * 4 % 1 < .5 ? 880 : 660) * t)) * .1 * Math.min(1, (1 - u) * 6)),
  chomp: () => mix(noise(.08, 2600, 300, u => env(u, .02, 2), .9, 8), late(SFX.thud(), .03)),
  growl: () => { const r = rnd(3); let l = 0; return make(.95, (t, u) => { l += .09 * (r() - l); return Math.tanh((Math.sin(TAU * (68 + 14 * Math.sin(u * 5)) * t) * .8 + l * 2) * (1 + Math.sin(TAU * 27 * t))) * Math.sin(u * Math.PI) * .42; }); },
  roar: () => { const r = rnd(5); let l = 0; return make(1.3, (t, u) => { l += .16 * (r() - l); return Math.tanh((Math.sin(TAU * (120 - 60 * u) * t) + l * 3) * (1.2 + Math.sin(TAU * 36 * t))) * Math.sin(Math.min(1, u * 1.6) * Math.PI / 2) * (1 - u) ** .7 * .5; }); },
  trumpet: () => yelp(1, u => 330 + 260 * Math.sin(u * 2.6), [900, 1900], .5, 14),
  fire: () => { const r = rnd(8); let l = 0; return make(1.2, (t, u) => { l += .05 * (r() - l); return (l * 1.2 + (r() > .9994 ? r() * .9 : 0)) * Math.sin(u * Math.PI) * .6; }); },
  zap: () => mix(noise(.25, 7000, 1500, u => env(u, .01, 1.5) * (Math.sin(u * 120) > 0 ? 1 : .2), .7, 2)),
  scream: () => yelp(.95, u => 420 + 190 * Math.sin(u * 2.4), [850, 1350], .55),
  yelp: () => yelp(.3, u => 380 + 320 * u, [800, 1300], .5),
  hm: () => yelp(.34, u => 170 + 50 * u, [300, 900], .5, 3),
  aha: () => mix(yelp(.13, () => 230, [700, 1200], .42), late(yelp(.36, u => 330 - 60 * u, [820, 1250], .5), .17)),
  whimper: () => yelp(.6, u => 420 - 130 * u, [320, 1100], .36, 9),
  brr: () => yelp(.7, () => 210, [320, 1000], .4, 17),
  tada: () => mix(...[523, 659, 784, 1046].map((f, i) => late(make(.7, (t, u) => Math.sin(TAU * f * t) * env(u, .01, 2) * .14), i > 0 ? .12 : 0))),
  fail: () => mix(...[311, 294, 277, 233].map((f, i) => late(make(i === 3 ? .8 : .24, (t, u) => (2 * ((f * (1 + .012 * Math.sin(TAU * 6 * t)) * t) % 1) - 1) * env(u, .05, .6) * .1), i * .25))),
};
const amb = (lo, hi, vol, lfo, seed) => sec => { const r = rnd(seed); let l = 0, h = 0; return make(sec, t => { const k = 1 - Math.exp(-TAU * lo * (1 + .5 * Math.sin(TAU * lfo * t) + .25 * Math.sin(TAU * lfo * 2.7 * t)) / SR); l += k * (r() - l); h += (1 - Math.exp(-TAU * hi / SR)) * (l - h); return (l - h) * vol; }); };
export const AMBIENCE = { wind: amb(500, 90, .5, .17, 2), storm: amb(900, 60, 1, .31, 3), deep: amb(120, 20, 1.6, .09, 4), rumble: amb(90, 18, 2.4, .4, 5), night: amb(260, 90, .3, .1, 6), swamp: amb(380, 120, .3, .13, 7), none: null };
// A sneaky little tune: plucked bass, a few high notes and soft ticks. Each video gets its own key, speed and pattern.
export function music(sec, { seed = 1, bpm = 104, root = 45, mood = "sneaky" } = {}) {
  const out = new Float32Array(Math.round(sec * SR)), r = rnd(seed * 77 + 5), pick = a => a[Math.floor((r() * .5 + .5) * a.length * .9999)];
  const scale = mood === "epic" ? [0, 2, 3, 7, 8] : mood === "silly" ? [0, 2, 4, 7, 9] : [0, 3, 5, 6, 7, 10], beat = 60 / bpm, hz = m => 440 * 2 ** ((m - 69) / 12);
  const pluck = (at, f, len, vol, bright) => { const s = Math.round(at * SR), n = Math.min(out.length - s, Math.round(len * SR)); for (let i = 0; i < n; i++) { const t = i / SR, e = Math.exp(-t * 7 / len) * Math.min(1, t * 400); out[s + i] += (Math.sin(TAU * f * t) + bright * Math.sin(TAU * 2 * f * t) * Math.exp(-t * 14) + bright * .5 * Math.sin(TAU * 3 * f * t) * Math.exp(-t * 20)) * e * vol; } };
  const chords = [0, 0, pick([3, 5, -2]), pick([-4, 7, -5])], riff = Array.from({ length: 16 }, () => r() > .1 ? pick(scale) : null), bass = [0, null, 7, null, 0, 12, null, pick([10, 7, 3])];
  for (let b = 0, t = 0; t < sec; b++, t = b * beat / 2) { const ch = chords[Math.floor(b / 16) % 4], bs = bass[b % 8], part = Math.floor(b / 32) % 4; if (bs != null) pluck(t, hz(root - 12 + ch + bs), .5, .34, .5); if (part !== 0 && riff[b % 16] != null && b % 2 === (part === 2 ? 1 : 0)) pluck(t, hz(root + 24 + ch + riff[b % 16]), .28, .11, .7); if (b % 4 === 2) pluck(t, 1900, .05, .05, 1); if (part === 3 && b % 2) pluck(t, 3300, .03, .03, 1); }
  return out;
}
export function wav(L, R) { // 16-bit stereo file
  const n = L.length, b = Buffer.alloc(44 + n * 4); b.write("RIFF", 0); b.writeUInt32LE(36 + n * 4, 4); b.write("WAVEfmt ", 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(2, 22); b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * 4, 28); b.writeUInt16LE(4, 32); b.writeUInt16LE(16, 34); b.write("data", 36); b.writeUInt32LE(n * 4, 40);
  for (let i = 0; i < n; i++) { b.writeInt16LE(Math.max(-1, Math.min(1, L[i])) * 32767 | 0, 44 + i * 4); b.writeInt16LE(Math.max(-1, Math.min(1, R[i])) * 32767 | 0, 46 + i * 4); } return b;
}
