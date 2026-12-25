// Dave himself: same shapes as profile-picture/dave.svg, but every part can move.
// Units match the profile picture. (0,0) is the point on the ground between his feet; he is about 1200 units tall.
import { INK, WHITE, RED, BLUE, TAU, shape, line, curve, oval, at, lerp, clamp, ease, hash } from "./art.mjs";
import { PROPS, WEAR } from "./props.mjs";
const HEAD_Y = -860, SHOULDER = -530, HIP = -300;
const S = (t, f = 1, p = 0) => Math.sin(t * TAU * f + p);

// Hands are relative to the shoulder, feet to the ground point.
const P = (hl, hr, fl = [-75, 0], fr = [75, 0], o = {}) => ({ hl, hr, fl, fr, rot: 0, bob: 0, tilt: 0, dy: 0, el: 1, er: -1, kl: 1, kr: -1, ...o });
export const POSES = {
  stand: t => P([-190, 190], [190, 190], undefined, undefined, { bob: S(t, .5) * 6 }),
  proud: t => P([-120, 210], [120, 210], [-100, 0], [100, 0], { bob: S(t, .6) * 8, el: 1, er: -1, tilt: -.05 }),
  walk: t => { const k = S(t, 1.6), j = S(t, 1.6, 1.57); return P([-150 - k * 90, 170], [150 - k * 90, 170], [k * 150, -Math.max(0, j) * 80], [-k * 150, -Math.max(0, -j) * 80], { bob: -Math.abs(j) * 26, tilt: k * .05, el: 1, er: 1, kl: -1, kr: -1 }); },
  march: t => { const p = POSES.walk(t); return { ...p, hr: [235, -30], er: -1 }; },
  run: t => { const k = S(t, 2.8), j = S(t, 2.8, 1.57); return P([-60 - k * 210, 90 - k * 90], [60 + k * 210, 90 + k * 90], [k * 240, -Math.max(0, j) * 150 - 20], [-k * 240, -Math.max(0, -j) * 150 - 20], { bob: -Math.abs(j) * 40, rot: .16, el: 1, er: 1, kl: -1, kr: -1 }); },
  flail: t => { const k = S(t, 3.1), j = S(t, 2.7, 1); return P([-250, -170 + k * 130], [250, -170 + j * 130], [-110 + j * 30, 0], [110 + k * 30, 0], { bob: S(t, 6) * 8, tilt: S(t, 2.2) * .1 }); },
  fleearms: t => { const p = POSES.run(t), k = S(t, 5); return { ...p, hl: [-230, -210 + k * 60], hr: [230, -210 - k * 60] }; },
  cheeks: t => P([-240, -240], [240, -240], undefined, undefined, { bob: S(t, 7) * 5, dy: 0, el: -1, er: 1 }),
  point: t => P([-150, 190], [310, -60 + S(t, 1) * 12], undefined, undefined, { tilt: .06, bob: S(t, .7) * 6 }),
  up: t => P([-150, 190], [200, -260 + S(t, 1) * 8], undefined, undefined, { bob: S(t, .7) * 6, tilt: -.04 }),
  hold: t => P([-110, 120], [110, 120], undefined, undefined, { bob: S(t, .7) * 6 }),
  offer: t => P([-150, 180], [280, 40 + S(t, .8) * 12], undefined, undefined, { bob: S(t, .7) * 6, tilt: .05 }),
  shrug: t => P([-260, 20 + S(t, .9) * 10], [260, 20 + S(t, .9) * 10], undefined, undefined, { el: 1, er: -1, tilt: .1 }),
  think: t => P([-150, 190], [70, -150], undefined, undefined, { tilt: .1, er: -1, bob: S(t, .4) * 5 }),
  hug: t => P([90, 60], [-90, 90], [-40, 0], [40, 0], { bob: S(t, 9) * 5, rot: S(t, 9) * .012, el: 1, er: -1 }),
  crouch: t => P([-160, 200], [160, 200], [-120, 0], [120, 0], { dy: 120, bob: S(t, .8) * 5 }),
  sit: t => P([-150, 200], [150, 200], [230, 0], [290, 0], { dy: 200, kl: -1, kr: -1, bob: S(t, .5) * 5 }),
  fall: t => { const k = S(t, 2.3), j = S(t, 2.9, 2); return P([-290, -120 + k * 90], [290, -120 + j * 90], [-190 + j * 60, -20], [190 + k * 60, -50], { rot: S(t, .5) * .35, tilt: k * .08 }); },
  dive: t => { const k = S(t, 1.3); return P([-110 + k * 25, -330], [110 - k * 25, -330], [-60, -k * 60], [60, k * 60], { rot: 1.75, tilt: -.2 }); },
  float: t => P([-270, 20 + S(t, .4) * 45], [270, 10 + S(t, .4, 1) * 45], [-130, -40 + S(t, .3) * 30], [120, -20 + S(t, .35, 2) * 30], { rot: S(t, .13) * .3, dy: S(t, .3) * 25 }),
  swim: t => { const k = S(t, .9); return P([-250 + k * 90, -100 + k * 150], [250 - k * 90, -100 + k * 150], [-60 - k * 60, -40], [60 + k * 60, -40], { dy: k * 30, tilt: k * .05 }); },
  sink: t => P([-260, -200 + S(t, 1.4) * 50], [260, -200 + S(t, 1.4, 2) * 50], undefined, undefined, { tilt: S(t, 1.1) * .08 }),
  flat: t => P([-250, 30], [250, 30], [-100, 0], [100, 0], { rot: -Math.PI / 2, dy: -20 }),
  back: t => P([-290, 60], [290, 60], [-120, 0], [120, 0], { dy: 0 }),
};
// Brows: [inner height, outer height]. Eyes: size, pupil size, gaze.
export const FACES = {
  happy: { brow: [-14, 6], eye: 1, pup: 1, look: [.1, 0], mouth: "smile" },
  proud: { brow: [-26, -10], eye: .92, pup: 1, look: [.2, -.1], mouth: "grin" },
  smug: { brow: [6, -26], eye: .8, pup: 1, look: [.5, 0], mouth: "smirk", lid: .35 },
  calm: { brow: [0, 0], eye: 1, pup: 1, look: [0, 0], mouth: "flat" },
  worry: { brow: [-34, 14], eye: 1.05, pup: .85, look: [.3, -.3], mouth: "wobble", sweat: 1 },
  panic: { brow: [-46, 14], eye: 1.18, pup: .6, look: [.2, -.3], mouth: "scream", sweat: 1, shiver: 1 },
  shock: { brow: [-60, -30], eye: 1.28, pup: .42, look: [0, 0], mouth: "o" },
  scream: { brow: [-50, 20], eye: 1.3, pup: .4, look: [0, 0], mouth: "wide", sweat: 1, shiver: 1 },
  cold: { brow: [-34, 14], eye: .95, pup: .8, look: [0, .1], mouth: "teeth", shiver: 1 },
  pain: { brow: [34, -20], eye: 1, pup: 1, look: [0, 0], mouth: "teeth", shut: 1 },
  tired: { brow: [-10, 16], eye: .9, pup: .9, look: [0, .4], mouth: "flat", lid: .55 },
  out: { brow: [-10, 10], eye: 1, pup: 1, look: [0, 0], mouth: "tongue", cross: 1 },
  puff: { brow: [-30, 0], eye: 1.15, pup: .6, look: [0, 0], mouth: "puff", cheeks: 1 },
  sad: { brow: [-40, 18], eye: 1, pup: 1.1, look: [0, .4], mouth: "frown" },
};
const mix = (a, b, k) => typeof a === "number" ? lerp(a, b, k) : Array.isArray(a) ? a.map((v, i) => lerp(v, b[i], k)) : k < .5 ? a : b;
export function blend(a, b, k) { if (k >= 1) return b; const o = {}; for (const key of new Set([...Object.keys(a), ...Object.keys(b)])) o[key] = mix(a[key] ?? (typeof b[key] === "number" ? 0 : b[key]), b[key] ?? (typeof a[key] === "number" ? 0 : a[key]), k); return o; }

function limb(c, a, b, l1, l2, bend, lw) { // two bones that always reach from a to b
  let dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1; const m = l1 + l2 - 2;
  if (d > m) { b = [a[0] + dx / d * m, a[1] + dy / d * m]; dx = b[0] - a[0]; dy = b[1] - a[1]; d = m; }
  const k = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - k * k)) * bend;
  const e = [a[0] + dx / d * k - dy / d * h, a[1] + dy / d * k + dx / d * h];
  line(c, [a, e, b], lw); return b;
}
export function face(c, f, t, seed = 0) {
  const L = [-96, -34, 80 * f.eye], R = [100, -34, 66 * f.eye];
  const blink = !f.shut && !f.cross && ((t + hash(seed) * 3) % 3.1) < .11;
  const [bi, bo] = f.brow;
  line(c, [[-168, -128 + bo - (f.eye - 1) * 60], [-78, -170 + bi + 34 - (f.eye - 1) * 60]], 24);
  line(c, [[168, -128 + bo - (f.eye - 1) * 60], [78, -170 + bi + 34 - (f.eye - 1) * 60]], 24);
  for (const [x, y, r] of [L, R]) {
    if (f.cross) { const q = r * .55; line(c, [[x - q, y - q], [x + q, y + q]], 22); line(c, [[x + q, y - q], [x - q, y + q]], 22); continue; }
    if (f.shut || blink) { const d = Math.sign(-x); f.shut ? line(c, [[x - d * r * .6, y - r * .5], [x + d * r * .5, y], [x - d * r * .6, y + r * .5]], 22) : line(c, [[x - r, y], [x + r, y]], 22); continue; }
    oval(c, x, y, r, r, WHITE, 22);
    const p = (x < 0 ? 25 : 22) * f.pup * 1.15, reach = r - p - 14;
    oval(c, x + clamp(f.look[0], -1, 1) * reach, y + clamp(f.look[1], -1, 1) * reach, p, p, INK, 0);
    if (f.lid) { c.save(); c.beginPath(); c.ellipse(x, y, r, r, 0, 0, TAU); c.clip(); c.fillStyle = WHITE; c.fillRect(x - r, y - r, r * 2, r * 2 * f.lid); c.restore(); oval(c, x, y, r, r, null, 22); const ly = y - r + r * 2 * f.lid, w = Math.sqrt(Math.max(0, r * r - (ly - y) ** 2)); line(c, [[x - w, ly], [x + w, ly]], 20); }
  }
  const j = f.shiver ? Math.sin(t * 70) * 5 : 0;
  switch (f.mouth) {
    case "smile": shape(c, "M-78 100C-40 160 50 160 84 96", null, 24); break;
    case "grin": shape(c, "M-96 92C-40 112 50 112 102 88C96 176 -78 184 -96 92Z", WHITE, 22); line(c, [[-84, 128], [88, 124]], 12); break;
    case "smirk": shape(c, "M-50 130C0 146 60 136 92 92", null, 24); break;
    case "flat": line(c, [[-56, 124], [60, 124]], 24); break;
    case "frown": shape(c, "M-70 150C-36 100 44 100 76 150", null, 24); break;
    case "wobble": curve(c, [[-80, 130 + j], [-42, 108 - j], [0, 134 + j], [42, 108 - j], [84, 130 + j]], null, 24, INK, false); break;
    case "teeth": shape(c, `M-92 ${100 + j}H96V${168 + j}H-92Z`, WHITE, 22); for (const x of [-46, 0, 48]) line(c, [[x, 104 + j], [x, 164 + j]], 12); line(c, [[-88, 134 + j], [92, 134 + j]], 12); break;
    case "o": oval(c, 0, 142, 44, 54, INK, 20); break;
    case "tongue": line(c, [[-60, 122], [64, 122]], 24); shape(c, "M4 128V170C4 206 60 206 60 170V128Z", RED, 18); break;
    case "puff": oval(c, 0, 134, 20, 14, null, 20); break;
    case "wide": at(c, 0, j - 14, [1.12, 1.2], 0, () => mouth(c)); break;
    default: at(c, 0, j, 1, 0, () => mouth(c));
  }
  if (f.cheeks) for (const x of [-165, 168]) oval(c, x, 104, 46, 40, "#FF9C94", 0);
}
const mouth = c => { shape(c, "M-88 132C-66 86 -32 108 0 92C34 108 68 86 90 132C100 182 54 196 1 196C-54 196 -100 182 -88 132Z", INK, 22); shape(c, "M-46 176C-30 152 32 152 48 176C34 186 -32 186 -46 176Z", RED, 0); };

export function headAt(o) { const p = typeof o.pose === "object" ? o.pose : POSES[o.pose ?? "stand"](o.t ?? 0); return [o.x, o.y + (HEAD_Y + (p.dy ?? 0)) * (o.s ?? .5)]; }
// o: x, y, s, pose, face, t, flip, hold (item in right hand), holdL, wear [..], rot, tint, sunk (hide below this many units)
export function dave(c, o) {
  const { x, y, s = .5, t = 0, flip = false } = o;
  const p = typeof o.pose === "object" ? o.pose : POSES[o.pose ?? "stand"](t), f = typeof o.face === "object" ? o.face : FACES[o.face ?? "happy"];
  if (!p || !f) throw new Error(`Unknown pose or face: ${o.pose} ${o.face}`);
  const k = Math.max(1, .34 / s) , lw = 36 * k; // keep lines thick when he is small
  c.save(); c.translate(x, y); c.scale(flip ? -s : s, s);
  if (o.sunk != null) { c.beginPath(); c.rect(-3000, -4000, 6000, 4000 - o.sunk); c.clip(); c.translate(0, 0); }
  const rot = p.rot + (o.rot ?? 0);
  if (rot) { c.translate(0, -520); c.rotate(rot); c.translate(0, 520); }
  c.translate(0, p.bob);
  const hipY = HIP + p.dy, sh = SHOULDER + p.dy, shiver = f.shiver ? Math.sin(t * 60) * 4 : 0;
  c.translate(shiver, 0);
  const wear = [].concat(o.wear ?? []);
  for (const w of wear) WEAR[w]?.behind?.(c, t, { sh, hipY });
  const fl = limb(c, [0, hipY], [p.fl[0], p.fl[1] - p.bob], 165, 165, p.kl, lw), fr = limb(c, [0, hipY], [p.fr[0], p.fr[1] - p.bob], 165, 165, p.kr, lw);
  for (const q of [fl, fr]) line(c, [q, [q[0] + (p.kl === p.kr ? 40 : q === fl ? -40 : 40), q[1]]], lw);
  line(c, [[0, sh - 120], [0, hipY]], lw);
  for (const w of wear) WEAR[w]?.body?.(c, t, { sh, hipY });
  const A = [0, sh], hand = (h, b) => limb(c, A, [h[0], h[1] + sh], 185, 185, b, lw);
  const prop = (n, q, g) => { if (!n) return; const d = PROPS[typeof n === "string" ? n : n.item]; if (!d) throw new Error("Unknown item: " + (n.item ?? n)); at(c, q[0], q[1], (n.s ?? 1) * 2, (n.rot ?? 0) - rot * (n.level === false ? 0 : 1), () => d(c, t, g)); };
  const hl = hand(p.hl, p.el), headFront = !(p.hl[1] < -200 && p.hr[1] < -200);
  const drawHead = () => { c.save(); c.translate(0, HEAD_Y + p.dy); c.rotate(p.tilt);
    shape(c, "M-40 -228C-50 -280 -78 -306 -112 -316M0 -234C2 -288 0 -320 16 -352M40 -228C56 -274 82 -294 120 -294", null, 24 * k);
    oval(c, 0, 0, 252, 240, o.tint ?? WHITE, 34 * k); face(c, f, t, o.seed ?? 0);
    if (f.sweat) for (const [dx, dy, q, ph] of [[-300, -190, 1, 0], [286, -150, .85, .5]]) { const u = (t * .9 + ph) % 1; c.globalAlpha = 1 - ease((u - .6) / .4); at(c, dx + (dx > 0 ? 1 : -1) * u * 40, dy + u * 90, q, 0, () => shape(c, "M0 -50C30 -8 38 12 30 32C20 54 -14 52 -22 30C-28 10 -12 -12 0 -50Z", BLUE, 16)); c.globalAlpha = 1; }
    for (const w of wear) WEAR[w]?.head?.(c, t); c.restore(); };
  const isBack = n => PROPS[n?.item ?? n]?.behind;
  if (!headFront) drawHead();
  const hr = hand(p.hr, p.er);
  if (isBack(o.hold)) prop(o.hold, hr); if (isBack(o.holdL)) prop(o.holdL, hl);
  if (headFront) drawHead();
  if (!headFront) { hand(p.hl, p.el); }
  if (!isBack(o.hold)) prop(o.hold, hr); if (!isBack(o.holdL)) prop(o.holdL, hl);
  for (const q of [hl, hr]) oval(c, q[0], q[1], 44, 44, o.tint ?? WHITE, 26 * k);
  c.restore();
}
