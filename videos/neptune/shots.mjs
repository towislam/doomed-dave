import { INK, WHITE, RED, YELLOW, TAU, rect, line, oval, shape, curve, poly, box, at, text, hash, clamp, ease, back } from "../../src/art.mjs";
import { sky, rays, bits, streaks, arrow, glow, cloud } from "../../src/scenes.mjs";
import { dave, face } from "../../src/dave.mjs";
import { WEAR, PROPS } from "../../src/props.mjs";
export const ambience = { party: "storm", wind: "storm", low: "rumble", orbit: "none", close: "none", chart: "none", cold: "storm" };
const S = (t, f = 1, p = 0) => Math.sin(t * TAU * f + p), BLUE = "#3767E8", LIGHT = "#6C98FF", PALE = "#A9C6FF", NAVY = "#16205E", ICING = "#FF8CC6", SPONGE = "#FFD58A";
WEAR.space = { body: (c, t, { sh, hipY }) => { shape(c, `M-70 ${sh - 80}L70 ${sh - 80}L112 ${sh + 40}L104 ${hipY + 40}H-104L-112 ${sh + 40}Z`, "#FF8A3D", 26); box(c, -50, sh + 40, 100, 66, 12, WHITE, 15); oval(c, -20, sh + 72, 11, 11, RED, 0); oval(c, 20, sh + 72, 11, 11, "#3FC46B", 0); } };
WEAR.party = { head: c => { c.globalAlpha = .22; oval(c, 0, 0, 330, 320, "#DDF0FF", 0); c.globalAlpha = 1; oval(c, 0, 0, 330, 320, null, 24); shape(c, "M-110 -296L10 -560L120 -290C60 -330 -50 -330 -110 -296Z", "#3ED1B0", 24); for (const [x, y] of [[-20, -360], [40, -380], [0, -440]]) oval(c, x, y, 18, 18, YELLOW, 8); oval(c, 12, -572, 40, 40, ICING, 16); } };
const cake = (c, x, y, s, r, t, o = {}) => at(c, x, y, s, r, () => { oval(c, 0, 104, 220, 40, WHITE, 18); box(c, -170, -50, 340, 150, 20, SPONGE, 20); line(c, [[-160, 40], [160, 40]], 16, "#D94F6B"); shape(c, "M-184 -40C-184 -120 184 -120 184 -40C184 20 150 24 140 -6C120 40 90 34 76 0C50 44 14 40 0 4C-24 46 -60 40 -76 2C-100 36 -130 30 -140 -6C-160 24 -184 10 -184 -40Z", ICING, 20); for (const [a, b, k] of [[-120, -64, YELLOW], [-50, -84, "#3ED1B0"], [30, -60, YELLOW], [110, -66, "#3ED1B0"]]) line(c, [[a, b], [a + 18, b + 8]], 13, k); if (o.candle !== 0) { box(c, -15, -190, 30, 100, 6, WHITE, 13); line(c, [[-12, -120], [12, -140]], 9, RED); line(c, [[-12, -150], [12, -170]], 9, RED); if (!o.out) at(c, 0, -194, .5, o.blow ?? -.5, () => PROPS.flame(c, t)); } if (o.hand) { oval(c, -196, -40, 22, 34, "#C95A92", 0); } });
const gem = (c, x, y, s, r) => at(c, x, y, s, r, () => { poly(c, [[-70, -20], [-36, -66], [36, -66], [70, -20], [0, 80]], "#C8F6FF", 15); line(c, [[-70, -20], [70, -20]], 9); line(c, [[-26, -20], [0, 74]], 8); line(c, [[26, -20], [0, 74]], 8); line(c, [[-26, -20], [0, -62]], 8); line(c, [[26, -20], [0, -62]], 8); });
const K = ["space", "party"];
const band = (c, e, y, h, col, v, seed) => { for (let i = 0; i < 6; i++) { const W = 1900, x = ((hash(i + seed) * W + e.T * v) % W + W) % W - 400; c.globalAlpha = .9; oval(c, x, y + hash(i * 3 + seed) * h, 300 + hash(i * 5 + seed) * 160, 46 + hash(i * 7) * 30, col, 0); } c.globalAlpha = 1; };
const planet = (c, x, y, r, t) => { oval(c, x, y, r, r, BLUE, 24); c.save(); c.beginPath(); c.arc(x, y, r - 12, 0, TAU); c.clip(); for (const [q, h, k] of [[-.6, .12, LIGHT], [-.25, .08, PALE], [.1, .16, LIGHT], [.5, .1, "#2B50C4"]]) oval(c, x, y + q * r, r * 1.1, h * r, k, 0); oval(c, x + S(t, .06) * r * .5, y + r * .12, r * .24, r * .12, "#1F3AA0", 12); for (let i = 0; i < 4; i++) oval(c, x + S(t, .07, i) * r * .8, y - r * .38 + i * r * .24, r * .18, r * .025, WHITE, 0); c.restore(); };
const ice = (c, x, y, w, h, t) => { c.globalAlpha = .5; box(c, x - w / 2, y - h, w, h, 34, "#BDEBFF", 0); c.globalAlpha = 1; box(c, x - w / 2, y - h, w, h, 34, null, 22); for (const [a, b] of [[-.36, .1], [.2, .16], [-.3, .74], [.26, .8]]) line(c, [[x + a * w, y - h + b * h + 60], [x + a * w + 50, y - h + b * h]], 13, WHITE); };
const REACH = t => ({ hl: [-190, 120], hr: [350, -90 + S(t, 1.4) * 14], fl: [-230, -40 + S(t, 1.6) * 30], fr: [-130, -10 - S(t, 1.6) * 30], rot: .75, bob: 0, tilt: -.35, dy: 0, el: 1, er: -1, kl: 1, kr: 1 });
const FLY = t => ({ hl: [-250, -140 + S(t, 2) * 40], hr: [260, -120 + S(t, 2.3) * 40], fl: [-200, -40 + S(t, 1.8) * 40], fr: [-80, -10 - S(t, 1.8) * 40], rot: .55, bob: 0, tilt: -.2, dy: 0, el: 1, er: -1, kl: 1, kr: 1 });
const FROZEN = { hl: [-190, 120], hr: [330, -70], fl: [-120, 0], fr: [90, 0], rot: 0, bob: 0, tilt: 0, dy: 0, el: 1, er: -1, kl: 1, kr: -1 };
const ICEFACE = { brow: [-60, -30], eye: 1.25, pup: .45, look: [.8, 0], mouth: "wide" };
const block = (c, x, y, s, t, r = 0, f = ICEFACE) => at(c, x, y, s, r, () => { dave(c, { x: -30, y: -40, s: .5, t: 2, pose: FROZEN, face: f, wear: K, tint: "#CDEBFF" }); ice(c, 0, 0, 470, 850, t); });
export const sets = {
  party: (c, e) => { sky(c, e, BLUE); band(c, e, 420, 260, LIGHT, 500, 1); band(c, e, 800, 240, "#4C7BF2", 700, 5); streaks(c, e, { n: 16, vx: 1900, y0: 420, y1: 1150, len: 150, col: PALE }); shape(c, "M-300 1270C-100 1190 200 1250 420 1210C640 1180 900 1250 1400 1200V2400H-300Z", PALE, 18); for (let i = 0; i < 5; i++) cloud(c, i * 260 + S(e.T, .3, i) * 20, 1420 + (i % 2) * 150, .9, "#C9DBFF", 0); },
  wind: (c, e) => { sky(c, e, BLUE); band(c, e, 380, 260, LIGHT, 900, 2); band(c, e, 760, 260, "#4C7BF2", 1300, 7); band(c, e, 1180, 500, "#2B50C4", 1000, 9); streaks(c, e, { n: 34, vx: 2700, y0: 380, y1: 1800, len: 190, col: WHITE }); },
  low: (c, e) => { sky(c, e, NAVY); band(c, e, 420, 400, "#22307F", 300, 3); band(c, e, 1000, 600, "#2A3A93", 240, 8); for (let i = 0; i < 16; i++) { const y = ((hash(i) * 1900 + e.T * (520 + hash(i * 3) * 300)) % 1900) - 60; gem(c, hash(i * 7) * 1060 + 10, y, .4 + hash(i * 5) * .5, S(e.T, .4, i) * .4); } },
  cold: (c, e) => { sky(c, e, "#7FB2FF"); band(c, e, 420, 700, "#A5CBFF", 700, 4); bits(c, e, { n: 60, vx: 900, vy: 60, r: 9 }); },
  orbit: (c, e) => { sky(c, e, "#0E0B2B"); for (let i = 0; i < 60; i++) oval(c, hash(i) * 1100 - 10, hash(i * 3) * 1920, 3 + hash(i * 5) * 5, 3 + hash(i * 5) * 5, WHITE, 0); },
  close: (c, e) => { sky(c, e, "#FF6FA8"); rays(c, e, e.cx, 860, "#FF86B7", 16, .05); },
  chart: (c, e) => { sky(c, e, "#6A3FD1"); rays(c, e, e.cx, 860, "#7A50DE", 14, .04); },
};
const balloon = (c, x, y, col, t, i) => { const q = S(t, 2, i) * 20; curve(c, [[x, y + 90], [x - 60, y + 190], [x - 130, y + 260]], null, 9, INK, false); at(c, x + q, y, 1, .5, () => { shape(c, "M-66 0C-66 -90 66 -90 66 0C66 60 20 84 0 92C-20 84 -66 60 -66 0Z", col, 16); }); };
// --- clear Short: one picture for each sentence
sets.party = (c, e) => { sky(c, e, BLUE); band(c, e, 420, 260, LIGHT, 500, 1); band(c, e, 900, 240, "#4C7BF2", 700, 5); band(c, e, 1450, 300, "#2B50C4", 500, 9); streaks(c, e, { n: 16, vx: 1900, y0: 420, y1: 1700, len: 150, col: PALE }); for (let i = 0; i < 5; i++) cloud(c, i * 260 + S(e.T, .3, i) * 20, 1640 + (i % 2) * 120, .8, "#C9DBFF", 0); };
WEAR.dome = { head: c => { c.globalAlpha = .22; oval(c, 0, 0, 330, 320, "#DDF0FF", 0); c.globalAlpha = 1; oval(c, 0, 0, 330, 320, null, 24); } };
K[1] = "dome";
const puffs = (c, e, v = 900) => { for (let i = 0; i < 7; i++) { const y = ((hash(i) * 2100 - e.T * v) % 2100 + 2100) % 2100 - 100; cloud(c, hash(i * 3) * 1080, y, .7 + hash(i * 5) * .5, "#C9DBFF", 0); } };
const plane = (c, x, y, s) => at(c, x, y, s, 0, () => { shape(c, "M-60 -20L-190 -190H-110L60 -20Z", "#D9E2F2", 18); shape(c, "M-330 -40L-400 -150H-330L-250 -50Z", RED, 18); shape(c, "M-340 -40C-200 -70 220 -74 320 -30C380 0 340 40 250 46H-220C-300 40 -360 0 -340 -40Z", WHITE, 22); for (let i = 0; i < 7; i++) oval(c, -180 + i * 60, -14, 14, 16, "#6CB8F0", 8); shape(c, "M-20 20L-150 170H-70L120 20Z", "#D9E2F2", 18); });
const SHOCK = { brow: [-60, -30], eye: 1.25, pup: .45, look: [0, .9], mouth: "o" };
export const shots = {
  hook: [{ set: "orbit", cam: { z: [1.02, 1.12], fade: .8 }, sfx: ["whoosh", { n: "hm", on: "neptune" }], front: (c, e) => { planet(c, 620, 1060, 380, e.T); dave(c, { x: 260 + e.t * 50, y: 900 + e.t * 50, s: .42, t: e.T, pose: "fall", face: "happy", wear: K }); } }],
  ground: [
    { set: "party", cam: { z: [1.02, 1.1] }, sfx: ["slide"], front: (c, e) => { dave(c, { x: 540, y: 1130 + e.t * 50, s: .56, t: e.T, pose: { hl: [-250, -60], hr: [250, -60], fl: [-60 + S(e.T, 1.6) * 60, 0], fr: [80 - S(e.T, 1.6) * 60, 10], rot: 0, bob: 0, tilt: 0, dy: 0, el: 1, er: -1, kl: 1, kr: -1 }, face: { brow: [-20, 0], eye: 1, pup: 1, look: [0, .9], mouth: "smile" }, wear: K }); } },
    { set: "party", on: "but", cam: { z: [1.03, 1.12] }, sfx: ["pop", { n: "fail", on: "ground" }], front: (c, e) => { text(c, "NO GROUND", 540, 560, 150, { fill: YELLOW, max: 860 }); dave(c, { x: 540, y: 1260 + S(e.T, .6) * 12, s: .52, t: e.T, pose: "flail", face: SHOCK, wear: K }); } },
    { set: "chart", on: "neptune", cam: { z: [1, 1.07] }, sfx: ["pop", { n: "bubbles", on: "liquid" }], front: (c, e) => { planet(c, 540, 900, 330, e.T); text(c, "GAS", 300, 580, 140, { fill: PALE }); if (e.t > (e.word("liquid") ?? 1.5) - .2) text(c, "+ LIQUID", 700, 1190, 130, { fill: "#8FE6EA", max: 620 }); } }],
  fall: [
    { set: "wind", cam: { z: [1.02, 1.1], shake: 5 }, sfx: ["whoosh", { n: "scream", at: .2, v: .7 }], front: (c, e) => { puffs(c, e); dave(c, { x: 540, y: 1160, s: .56, t: e.T, pose: "fall", face: "scream", wear: K }); } },
    { set: "wind", on: "and", cam: { z: [1.05, .98 + .04], shake: 4 }, sfx: ["whoosh"], front: (c, e) => { puffs(c, e, 1300); dave(c, { x: 540 + S(e.T, .4) * 60, y: 1100, s: .38, t: e.T, pose: "fall", face: "worry", wear: K }); } }],
  cold: [
    { set: "cold", cam: { z: [1.03, 1.1], shake: 4 }, sfx: ["brr"], front: (c, e) => dave(c, { x: 540, y: 1290, s: .58, t: e.T, pose: "hug", face: "cold", wear: K, tint: "#D9F0FF" }) },
    { set: "cold", on: "about", cam: { z: [1.02, 1.08], shake: 3 }, sfx: ["ding"], front: (c, e) => { text(c, "-200°C", 540, 640, 230 * back(clamp(e.t / .3)), { fill: WHITE }); dave(c, { x: 540, y: 1310, s: .46, t: e.T, pose: "hug", face: "cold", wear: K, tint: "#BDE6FF" }); } }],
  ice: [{ set: "cold", cam: { z: [1.05, 1.16] }, sfx: ["crack", { n: "ding", on: "cube" }], front: (c, e) => block(c, 540, 1290, 1.02 * back(clamp(e.t / .3)), e.T) }],
  wind: [
    { set: "wind", cam: { z: [1.02, 1.08], shake: 7 }, sfx: ["whoosh"], front: (c, e) => block(c, 420 + e.t * 130, 1270 - e.t * 50, .8, e.T, .1 + e.t * .2) },
    { set: "wind", on: "it's", cam: { z: [1.02, 1.1], shake: 9 }, sfx: ["whoosh", { n: "ding", on: "fastest" }], front: (c, e) => { text(c, "FASTEST WIND", 540, 560, 150, { fill: YELLOW, max: 880 }); at(c, 540, 950, 1, e.t * 2.6, () => block(c, 0, 290, .68, e.T)); } }],
  plane: [{ set: "party", cam: { z: [1, 1.05], shake: 4 }, sfx: ["hm", { n: "whoosh", at: .9 }, { n: "ding", on: "twice" }], front: (c, e) => { plane(c, 170 + e.t * 190, 720, .72); const x = -260 + e.t * 560; at(c, x, 1090, 1, .25, () => block(c, 0, 180, .5, e.T)); for (const y of [960, 1060, 1160]) line(c, [[x - 480, y], [x - 200, y]], 16, WHITE); } }],
  wave: [
    { set: "wind", cam: { z: [1.02, 1.06], shake: 5 }, sfx: ["whoosh"], front: (c, e) => at(c, 200 + e.t * 420, 920, 1, .2, () => block(c, 0, 290, .7, e.T)) },
    { set: "cold", on: "he", cam: { z: [1.16, 1.3], y: 150 }, sfx: ["hm", { n: "crack", on: "can't" }, { n: "whimper", on: "frozen" }], front: (c, e) => block(c, 540, 1300, 1.02, e.T, S(e.T, 7) * .012, { brow: [-20, 14], eye: 1.15, pup: .6, look: [S(e.T, .6) * .9, 0], mouth: "flat" }) }],
  end: [
    { set: "party", cam: { z: [1.02, 1.07] }, sfx: ["hm"], front: (c, e) => dave(c, { x: 540, y: 1280 + S(e.T, .6) * 14, s: .54, t: e.T, pose: "flail", face: SHOCK, wear: K }) },
    { set: "wind", on: "you'd", cam: { z: [1.02, 1.07], shake: 4 }, sfx: ["whoosh"], front: (c, e) => { puffs(c, e); dave(c, { x: 540, y: 1150, s: .54, t: e.T, pose: "fall", face: "scream", wear: K }); } },
    { set: "cold", on: "freeze", cam: { z: [1.03, 1.08] }, sfx: ["crack"], front: (c, e) => block(c, 540, 1290, .98, e.T) },
    { set: "wind", on: "and", cam: { z: [1.02, 1.08], shake: 6 }, sfx: ["whoosh", { n: "ding", at: .9 }], front: (c, e) => { const u = clamp(e.t / 1.5); at(c, 330 + u * 480, 1000 - u * 330, 1, e.t * 3, () => block(c, 0, 240 * (1 - u * .7), .75 * (1 - u * .7), e.T)); } }],
};
