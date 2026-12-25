import { INK, WHITE, RED, YELLOW, BLUE, TAU, rect, line, oval, shape, curve, poly, box, at, text, hash, clamp, ease, back } from "../../src/art.mjs";
import { sky, rays, ground, hills, peaks, clouds, bits, glow, dark, arrow, streaks, speed, flash, sign, bubbles } from "../../src/scenes.mjs";
import * as B from "../../src/beasts.mjs";
import { PROPS } from "../../src/props.mjs";
export const ambience = { steppe: "wind", snow: "wind", river: "wind", meadow: "none", dusk: "wind", cave: "rumble", den: "rumble", night: "night", camp: "night", dawn: "none", wall: "night", page: "none", lab: "none" };
const X = (e, v) => v * (e.tall ? .5 : 1);
export const D = (x, o) => e => ({ ...o, x: X(e, x) + (o.dx?.(e) ?? 0), y: o.dy?.(e) ?? o.y ?? 0, rot: o.dr?.(e) ?? o.rot ?? 0 });
export const beast = (n, x, s, o = {}) => (c, e) => at(c, e.cx + X(e, x) + (e.tall && Math.abs(x) > 250 ? Math.sign(x) * 170 : 0) + (o.dx?.(e) ?? 0), e.g + (o.y ?? 20), s * (e.tall ? .8 : 1), 0, () => { if (o.flip) c.scale(-1, 1); B[n](c, e.T + (o.seed ?? 0), typeof o.o === "function" ? o.o(e) : o.o); });
const all = (...f) => (c, e) => f.forEach(q => q(c, e));
const item = (n, x, y, s, r = 0) => (c, e) => at(c, e.cx + X(e, x), e.g + y, s, typeof r === "function" ? r(e) : r, () => PROPS[n](c, e.T));
const fire = (x, s = 1) => (c, e) => { const q = e.cx + X(e, x), y = e.g + 40; glow(c, q, y - 120 * s, 420 * s + Math.sin(e.T * 9) * 14, "#FFB347", .5); for (const [a, b] of [[-1, 1], [1, -1]]) { line(c, [[q + a * 110 * s, y + 10], [q + b * 90 * s, y - 34 * s]], 46 * s); line(c, [[q + a * 110 * s, y + 10], [q + b * 90 * s, y - 34 * s]], 24 * s, "#8A5520"); } for (const [k, z] of [[-46, .9], [46, 1], [0, 1.5]]) at(c, q + k * s, y - 30 * s, z * s * (1 + Math.sin(e.T * 13 + k) * .07), Math.sin(e.T * 7 + k) * .08, () => PROPS.flame(c, e.T + k)); bits(c, { ...e, W: 500 * s, H: 600 }, { n: 0 }); for (let i = 0; i < 9; i++) { const u = (e.T * .6 + hash(i)) % 1; oval(c, q + Math.sin(e.T * 2 + i * 2) * 70 * s, y - 120 * s - u * 460, 7 * (1 - u), 7 * (1 - u), YELLOW, 0); } };
const stars = (c, e) => { for (let i = 0; i < 70; i++) { const k = 3 + hash(i * 3) * 5 + Math.sin(e.T * 3 + i) * 1.4; oval(c, hash(i) * (e.W + 300) - 150, hash(i * 7) * e.g * .75 - 40, k, k, "#FFF6D8", 0); } };
const moon = (c, e) => { oval(c, e.cx + X(e, 560), 230, 90, 90, "#FFF3C4", 14); oval(c, e.cx + X(e, 560) - 26, 210, 16, 14, "#E8D79A", 0); oval(c, e.cx + X(e, 560) + 30, 256, 22, 18, "#E8D79A", 0); };
const grass = (c, e, col, n = 26) => { for (let i = 0; i < n; i++) { const x = hash(i * 3) * (e.W + 400) - 200, y = e.g + 30 + hash(i * 5) * (e.H - e.g), k = Math.sin(e.T * 3 + i) * 10; for (const q of [-16, 0, 16]) line(c, [[x + q * .4, y], [x + q + k, y - 46]], 8, col); } };
const tent = (c, x, y, s) => at(c, x, y, s, 0, () => { poly(c, [[-260, 0], [0, -430], [260, 0]], "#A8703F", 20); poly(c, [[-70, 0], [0, -230], [70, 0]], "#3B2418", 14); for (const k of [-1, 1]) line(c, [[0, -430], [k * 50, -500]], 20); for (const [a, b] of [[-150, -80], [130, -120], [-60, -300]]) line(c, [[a, b], [a + 40, b + 26]], 10, "#6B4326"); });
const rockwall = (c, e, a, b) => { sky(c, e, a); for (let i = 0; i < 26; i++) { const x = hash(i) * (e.W + 300) - 150, y = hash(i * 7) * e.g; shape(c, `M${x} ${y}c60 -40 120 -20 150 20`, null, 11, b); } for (let i = 0; i < 12; i++) { const x = i * 190 - 80, h = 120 + hash(i * 3) * 190; poly(c, [[x, -120], [x + 80, h], [x + 160, -120]], b, 14); } };
export const sets = {
  steppe: (c, e) => { sky(c, e, "#A9D3E8"); clouds(c, e, "#EEF6FA", { n: 5, y: 110, spread: 150, speed: 60 }); peaks(c, e, "#8FA9BD", { y: e.g - 60, h: 300, snow: WHITE }); hills(c, e, "#C9C27A", { y: e.g - 50, h: 60, step: 420 }); ground(c, e, "#D8C978", { amp: 8 }); grass(c, e, "#9C8D45"); streaks(c, e, { n: 10, vx: 1500, len: 150, lw: 7, alpha: .55 }); },
  snow: (c, e) => { sky(c, e, "#8FB4CC"); peaks(c, e, "#6F8FA8", { y: e.g - 40, h: 460, snow: WHITE, seed: 5 }); hills(c, e, "#DCEBF3", { y: e.g - 40, h: 90 }); ground(c, e, "#F4FAFD", { amp: 12 }); bits(c, e, { n: 90, vx: 500, vy: 260, r: 8, alpha: .95 }); streaks(c, e, { n: 14, vx: 1900, vy: 240, len: 170 }); },
  river: (c, e) => { sky(c, e, "#A9D3E8"); peaks(c, e, "#8FA9BD", { y: e.g - 180, h: 260, snow: WHITE, seed: 9 }); ground(c, e, "#D8C978", { y: e.g - 190, amp: 14 }); ground(c, e, "#4FA3C9", { y: e.g - 70, amp: 10, seed: 4 }); for (let i = 0; i < 14; i++) { const x = ((hash(i) * 2400 + e.T * 260) % 2400) - 200, y = e.g - 20 + hash(i * 5) * (e.H - e.g); shape(c, `M${x} ${y}c30 -24 60 -24 90 0c30 24 60 24 90 0`, null, 10, "#BFE6F5"); } for (let i = 0; i < 4; i++) { const x = ((i * 640 + e.T * 150) % 2500) - 250; poly(c, [[x, e.g + 40], [x + 40, e.g - 10], [x + 170, e.g], [x + 200, e.g + 46]], WHITE, 13); } },
  meadow: (c, e) => { sky(c, e, "#F6D98B"); rays(c, e, e.cx + X(e, 500), 160, "#FBE6AC"); oval(c, e.cx + X(e, 500), 160, 84, 84, YELLOW, 15); hills(c, e, "#A7B65C", { y: e.g - 60, h: 120, seed: 8 }); ground(c, e, "#C4CB6B", { amp: 10 }); grass(c, e, "#76853A", 34); },
  dusk: (c, e) => { sky(c, e, "#E8774A"); rect(c, -400, -400, e.W + 800, 700, "#C4527A"); rect(c, -400, -400, e.W + 800, 520, "#7E4A8C"); oval(c, e.cx, e.g - 90, 190, 190, "#FFD15C", 0); peaks(c, e, "#5A3D66", { y: e.g, h: 300, seed: 12 }); ground(c, e, "#3E2F4A", { amp: 10 }); grass(c, e, "#2A1F36"); },
  cave: (c, e) => { rockwall(c, e, "#54606E", "#414C59"); glow(c, e.cx, e.g - 200, 620, "#8FA3B5", .3); ground(c, e, "#6B7683", { amp: 12 }); for (let i = 0; i < 9; i++) oval(c, i * 240 - 60, e.g + 70 + hash(i) * 80, 40 + hash(i * 3) * 30, 20, "#59636F", 11); },
  den: (c, e) => { rockwall(c, e, "#3C3340", "#2B2430"); ground(c, e, "#51444F", { amp: 12 }); for (let i = 0; i < 13; i++) at(c, hash(i) * (e.W + 100) - 50, e.g + 30 + hash(i * 3) * 120, .8 + hash(i * 5) * .5, hash(i * 7) * 3, () => PROPS.bone(c)); },
  night: (c, e) => { sky(c, e, "#141B3A"); stars(c, e); moon(c, e); peaks(c, e, "#222B52", { y: e.g, h: 330, seed: 14 }); ground(c, e, "#2E3560", { amp: 10 }); grass(c, e, "#1D2244"); },
  camp: (c, e) => { sky(c, e, "#1B2148"); stars(c, e); peaks(c, e, "#2A3260", { y: e.g, h: 260, seed: 3 }); tent(c, e.cx + X(e, -640), e.g + 6, 1); tent(c, e.cx + X(e, 680), e.g + 6, .86); ground(c, e, "#4A3A4E", { amp: 8 }); },
  dawn: (c, e) => { sky(c, e, "#F9B9A0"); rays(c, e, e.cx, e.g - 60, "#FCCDB2", 18); oval(c, e.cx, e.g - 60, 170, 170, "#FFE08A", 15); hills(c, e, "#A98BA8", { y: e.g - 50, h: 90, seed: 6 }); tent(c, e.cx + X(e, -700), e.g + 6, .9); ground(c, e, "#C9B57C", { amp: 8 }); grass(c, e, "#8E7D48"); },
  wall: (c, e) => { rockwall(c, e, "#C98F5E", "#B07A4B"); ground(c, e, "#7A5436", { amp: 6 }); glow(c, e.cx, e.g - 420, 700, "#FFD9A0", .3); },
  page: (c, e) => { sky(c, e, "#8A5A35"); for (let i = 0; i < 9; i++) line(c, [[-300, i * 170 + 40], [e.W + 300, i * 170 + 60]], 8, "#6B4326"); },
  lab: (c, e) => { sky(c, e, "#2B4C7E"); for (let i = -2; i < 24; i++) { line(c, [[i * 120, -200], [i * 120, e.H + 200]], 4, "#3A5F96"); line(c, [[-200, i * 120], [e.W + 200, i * 120]], 4, "#3A5F96"); } },
};
// Dave's notebook, with a drawing on the page
const page = (title, draw) => (c, e) => at(c, e.cx, e.g - (e.tall ? 330 : 350), e.tall ? .86 : 1, Math.sin(e.T * 1.5) * .015 - .03, () => { box(c, -430, -390, 860, 800, 16, "#FFF3C9", 18); for (let i = 0; i < 9; i++) line(c, [[-390, -190 + i * 64], [390, -190 + i * 64]], 4, "#CDBf8F".toUpperCase()); text(c, title, 0, -270, 92, { lw: 0, fill: RED }); draw(c, e); });
const mini = (c, x, y, s, r = 0, o = {}) => at(c, x, y, s, r, () => { oval(c, 0, -120, 46, 44, WHITE, 13); line(c, [[0, -76], [0, 20]], 13); line(c, [[-60, o.up ? -110 : -10], [0, -50], [60, o.up ? -110 : -10]], 13); line(c, [[-44, 96], [0, 20], [44, 96]], 13); line(c, [[-16, -126], [-14, -118]], 11); line(c, [[16, -126], [14, -118]], 11); });
export const card = (big, small, col = YELLOW) => (c, e) => { const k = back(clamp(e.t / .25)); at(c, e.cx, e.g - 390, k, 0, () => { text(c, big, 0, 0, e.tall ? 170 : 230, { fill: col, max: e.W * .84 }); text(c, small, 0, 130, e.tall ? 74 : 92, { max: e.W * .84 }); }); };
const tribe = (e, o = {}) => [{ x: X(e, -560), s: .47, wear: ["coat", "beard"], tint: "#C98F62", pose: "sit", face: "happy", seed: 3, ...o.a }, { x: X(e, 560), s: .45, wear: ["coat", "bun"], tint: "#A86F48", pose: "sit", face: "calm", seed: 7, flip: true, ...o.b }];
const chat = (dave, o) => e => [{ x: X(e, -230), wear: "coat", pose: "sit", face: "happy", ...(typeof dave === "function" ? dave(e) : dave) }, ...tribe(e, o)];
const run = (x, v, o = {}) => D(x, { pose: "run", face: "scream", dx: e => e.t * v, ...o });
const F = { fur: { wear: "fur" }, old: { wear: "oldfur" } };
const painting = (c, e, extra) => { const o = "#7A2E1C"; at(c, e.cx, e.g - 470, e.tall ? .62 : 1, 0, () => { const L = (p, w = 18) => line(c, p, w, o), man = (x, y, r) => at(c, x, y, 1, r, () => { oval(c, 0, -90, 40, 38, null, 15, o); L([[0, -52], [0, 30]]); L([[-60, -70], [0, -20], [60, -70]]); L([[-40, 100], [0, 30], [44, 90]]); });
  shape(c, "M120 120C90 -60 200 -160 340 -140C440 -200 540 -120 520 0C560 80 520 160 580 150", null, 24, o); L([[170, 130], [170, 230]], 24); L([[250, 120], [250, 230]], 24); L([[400, 110], [400, 230]], 24); L([[470, 100], [470, 230]], 24); shape(c, "M150 130L470 110", null, 24, o); shape(c, "M500 40C540 110 640 90 650 10", null, 18, o); extra ? extra(man, L) : man(-330, -40, -1.1); for (let i = 0; i < 4; i++) shape(c, `M${-180 + i * 70} ${60 - i * 10}c20 -30 40 -30 60 -14`, null, 11, o); }); };
export const shots = {
  h1: [
    { set: "snow", cam: { z: [1.25, 1.05], shake: 6 }, sfx: [{ n: "whoosh", v: .6 }], back: beast("wolf", 560, 1, { flip: true, dx: e => -e.t * 60 }), dave: D(-240, { pose: "hug", face: "cold", ...F.fur }) },
    { set: "snow", on: "something", cam: { z: [1.05, 1.2], shake: 5 }, sfx: ["growl"], back: all(beast("bear", 420, 1.25, { flip: true, o: e => ({ jaw: .3 + .5 * clamp(e.t) }) })), dave: D(-330, { pose: "cheeks", face: "shock", ...F.fur }) }],
  h2: [
    { set: "steppe", cam: { z: [1, 1.05] }, sfx: "ding", dave: D(0, { pose: "proud", face: "smug", ...F.fur, say: "one day?\neasy!" }) },
    { set: "lab", on: "twenty-four", sfx: "pop", front: card("24 HOURS", "ONE DAY") },
    { set: "steppe", on: "no", sfx: "pop", dave: D(0, { pose: "hold", face: "worry", hold: "phone", ...F.fur, say: "no signal" }) },
    { set: "steppe", on: "toilet", sfx: "fail", cam: { z: [1.2, 1.35], y: 560 }, dave: D(0, { pose: "cheeks", face: "shock", ...F.fur }) }],
  h3: [
    { set: "steppe", sfx: "hm", dave: D(-260, { pose: "think", face: "calm", ...F.fur }), back: beast("mammoth", 560, .55, { flip: true, y: -20 }) },
    { set: "lab", on: "fourteen", sfx: ["ding", "boom"], front: card("14 HOURS", "OUR BEST GUESS", RED) }],
  h4: [{ set: "steppe", sfx: "up", cam: { z: [1, 1.1] }, dave: D(0, { pose: "march", face: "proud", ...F.fur, hold: "club" }) }, { set: "steppe", on: "dave", nth: 3, cam: { z: [1.3, 1.15] }, sfx: "aha", dave: D(0, { pose: "point", face: "smug", ...F.fur }) }],
  h5: [{ set: "steppe", sfx: "pop", dave: D(0, { pose: "hold", face: "proud", hold: "notes", ...F.fur }) }],
  c1: [{ set: "page", sfx: "slide", front: page("PAGE 1", (c, e) => { at(c, 40, 330, .5, 0, () => B.trex(c, e.T)); mini(c, -20, 40, .9, 0, { up: 1 }); }) }],
  c2: [
    { set: "steppe", sfx: "fail", dave: D(-200, { pose: "shrug", face: "sad", ...F.fur, say: "dino?" }) },
    { set: "lab", on: "sixty-six", sfx: "boom", front: card("66 MILLION", "YEARS TOO LATE", RED) },
    { set: "steppe", on: "dave", sfx: "pop", dave: D(0, { pose: "hold", face: "out", hold: "map", ...F.fur }), focus: e => [0, -380] }],
  c3: [
    { set: "snow", cam: { z: [1.15, 1], shake: 7 }, sfx: ["whoosh", "brr"], dave: D(0, { pose: "hug", face: "cold", ...F.fur }) },
    { set: "lab", on: "this", sfx: "slide", front: (c, e) => at(c, e.cx, e.g - 380, e.tall ? .6 : .95, 0, () => { shape(c, "M-560 260L-520 20C-420 60 -380 -60 -300 -40L-260 -260C-160 -330 -60 -300 0 -250L60 -120C200 -160 380 -140 560 -120L560 260C420 200 330 280 240 210C160 330 120 340 80 220C-60 200 -120 260 -240 250Z", "#C9C27A", 20); shape(c, "M-300 -40L-260 -260C-160 -330 -60 -300 0 -250L60 -120C-60 -60 -180 -90 -300 -40Z", WHITE, 18); text(c, "ICE", -140, -160, 90, { lw: 0, fill: "#6FA8C9" }); at(c, -60, 90, .5, 0, () => mini(c, 0, 0, 1.6, 0, { up: 1 })); text(c, "DAVE", 90, 90, 70, { fill: RED }); }) },
    { set: "snow", on: "lasted", sfx: "whoosh", front: card("100,000 YEARS", "OF BAD WEATHER", "#BFEFFF") }],
  c4: [
    { set: "steppe", sfx: "brr", dave: D(-200, { pose: "hug", face: "cold", ...F.fur }) },
    { set: "steppe", on: "nowhere", sfx: "pop", cam: { z: [1, 1.03] }, dave: D(120, { pose: "crouch", face: "worry", ...F.fur }), front: (c, e) => { for (const k of [-24, 0, 24]) line(c, [[e.cx + X(e, 120) + k, e.g + 20], [e.cx + X(e, 120) + k * 1.8 + Math.sin(e.T * 4) * 10, e.g - 130]], 15, "#9C8D45"); } },
    { set: "steppe", on: "scientists", sfx: "trumpet", back: all(beast("mammoth", -480, .8), beast("mammoth", 520, .6, { y: -20, seed: 2 })) },
    { set: "steppe", on: "dave", sfx: "fail", dave: D(0, { pose: "shrug", face: "sad", ...F.fur, say: "rude" }) }],
  c5: [
    { set: "snow", sfx: "tada", cam: { z: [1.1, 1] }, dave: D(0, { pose: "proud", face: "proud", ...F.fur }) },
    { set: "snow", on: "label", sfx: "pop", dave: D(-420, { pose: "hug", face: "cold", ...F.fur }), focus: e => [X(e, 260), -420], near: [1.15, 1.25], front: (c, e) => at(c, e.cx + X(e, 260), e.g - 400, e.tall ? .7 : 1, -.05, () => { box(c, -330, -220, 660, 420, 24, WHITE, 18); line(c, [[0, -220], [-40, -330]], 12); text(c, "KEEP AWAY", 0, -70, 100, { lw: 0, fill: INK }); text(c, "FROM WEATHER", 0, 50, 84, { lw: 0, fill: RED }); text(c, "ONE SIZE FITS NOBODY", 0, 140, 42, { lw: 0, fill: INK }); }) }],
  c6: [{ set: "river", cam: { z: [1, 1.1] }, sfx: ["slide", { n: "splash", on: "river" }], dave: e => ({ ...F.fur, x: X(e, -300) + e.t * 130, pose: e.t < (e.word("falls") ?? 1) ? "march" : "fall", face: e.t < (e.word("falls") ?? 1) ? "proud" : "scream", y: -170 + 260 * ease((e.t - (e.word("falls") ?? 1)) / .5), sunk: -80 }) }],
  c7: [
    { set: "river", sfx: "bubbles", dave: D(0, { pose: "float", face: "cold", y: 120, sunk: 240, ...F.fur }), cam: { z: [1.05, 1.15] } },
    { set: "snow", on: "wet", sfx: "brr", dave: D(-160, { pose: "hug", face: "cold", ...F.fur }), front: (c, e) => { for (let i = 0; i < 6; i++) { const u = (e.T * 1.3 + hash(i)) % 1; oval(c, e.cx + X(e, -160) + (hash(i * 3) - .5) * 230, e.g - 400 + u * 380, 11, 16, BLUE, 7); } } },
    { set: "lab", on: "first", sfx: "brr", dave: D(-300, { pose: "hug", face: "cold", ...F.fur }), front: (c, e) => text(c, "1. SHIVER", e.cx + X(e, 330), e.g - 420, e.tall ? 80 : 120, { fill: "#BFEFFF" }) },
    { set: "lab", on: "then", sfx: "hm", dave: D(-300, { pose: "think", face: "out", ...F.fur, say: "is it\ntuesday?" }), front: (c, e) => text(c, "2. CONFUSED", e.cx + X(e, 380), e.g - (e.tall ? 60 : 200), e.tall ? 74 : 110, { fill: YELLOW }) }],
  c8: [
    { set: "steppe", sfx: "pop", dave: D(-120, { pose: "point", face: "puff", ...F.fur, say: "horse!" }), front: item("rock", 300, -20, 1.8) }],
  c9: [
    { set: "steppe", sfx: "ding", dave: e => [{ x: X(e, -300), wear: ["coat", "beard"], tint: "#C98F62", pose: "stand", face: "calm" }, { x: X(e, 60), s: .46, wear: ["coat", "bun"], tint: "#A86F48", pose: "proud", face: "happy" }, { x: X(e, 430), pose: "hug", face: "cold", wear: "fur" }] },
    { set: "lab", on: "cleaned", sfx: "slide", front: (c, e) => { at(c, e.cx, e.g - 330, e.tall ? .7 : 1, 0, () => { shape(c, "M-380 120C-420 -80 -300 -200 -140 -170C0 -240 180 -230 260 -160C420 -160 420 60 360 140C200 100 140 220 0 170C-140 230 -260 100 -380 120Z", "#B98A5A", 18); const k = Math.sin(e.T * 6) * 130; poly(c, [[k - 60, -60], [k + 40, -80], [k + 80, 20], [k - 50, 40]], "#9AA3AE", 15); oval(c, k + 90, -40, 44, 44, WHITE, 15); for (let i = 0; i < 4; i++) line(c, [[-250 + i * 40, 20 + i * 8], [-220 + i * 40, 50 + i * 8]], 9, "#8A5A35"); }); } },
    { set: "lab", on: "bone", sfx: "ding", cam: { z: [1, 1.12] }, front: (c, e) => at(c, e.cx, e.g - 370, e.tall ? .7 : 1, -.35, () => { shape(c, "M-420 0L300 -34C380 -34 380 34 300 34Z", "#FFF3DC", 18); oval(c, 290, 0, 38, 15, "#2B4C7E", 11); curve(c, [[290, 0], [380, -120], [480, 40], [580 + Math.sin(e.T * 3) * 30, -60]], null, 12, RED, false); }) }],
  c10: [
    { set: "steppe", sfx: "aha", dave: D(-200, { pose: "offer", face: "happy", ...F.fur }), front: (c, e) => at(c, e.cx + X(e, 210), e.g + 20, 1, 0, () => { shape(c, "M-190 0C-220 -90 -90 -140 0 -110C100 -150 220 -80 180 0Z", "#7B6F5C", 17); for (let i = 0; i < 3; i++) shape(c, `M${-70 + i * 70} -170c-24 -30 24 -50 0 -${80 + Math.sin(e.T * 4 + i) * 14}`, null, 13, "#6DB33F"); }) },
    { set: "steppe", on: "goat", sfx: "squelch", dave: D(0, { pose: "stand", face: "sad", ...F.old }), front: (c, e) => { for (let i = 0; i < 5; i++) { const u = (e.T * .7 + i / 5) % 1; c.globalAlpha = 1 - u; oval(c, e.cx + X(e, 220) + Math.sin(i * 3) * 60 + u * 40, e.g - 200 - u * 330, 13, 9, INK, 0); c.globalAlpha = 1; } } },
    { set: "steppe", on: "puts", sfx: "tada", cam: { z: [1.15, 1.02] }, dave: D(0, { pose: "proud", face: "proud", ...F.old }) }],
  c11: [{ set: "steppe", sfx: [{ n: "growl", on: "noise" }], cam: { z: [1.05, 1.2], y: 330 }, dave: D(0, { pose: "crouch", face: "shock", ...F.old }) }],
  f1: [
    { set: "meadow", sfx: "whimper", dave: D(0, { pose: "crouch", face: "sad", ...F.old }) },
    { set: "meadow", on: "snack", sfx: "ding", cam: { z: [1, 1.08] }, dave: D(-330, { pose: "offer", face: "sad", ...F.old }), front: (c, e) => { c.globalAlpha = .55 + .25 * Math.sin(e.T * 5); at(c, e.cx + X(e, 330), e.g, e.tall ? .7 : 1, 0, () => { box(c, -170, -620, 340, 620, 24, RED, 18); box(c, -140, -580, 210, 420, 12, "#BFEFFF", 13); for (let i = 0; i < 12; i++) box(c, -124 + i % 3 * 66, -560 + Math.floor(i / 3) * 100, 48, 66, 8, [YELLOW, BLUE, "#5BD65B", "#FF9EC4"][i % 4], 8); box(c, 90, -480, 60, 90, 8, INK, 0); }); c.globalAlpha = 1; } }],
  f2: [
    { set: "meadow", sfx: "aha", dave: D(-220, { pose: "point", face: "happy", ...F.old }), front: item("carrot", 260, -110, 1.7) },
    { set: "meadow", on: "white", sfx: "pop", cam: { z: [1, 1.15] }, front: item("carrot", 0, -300, 3.6, e => Math.sin(e.T * 2) * .06) },
    { set: "meadow", on: "dave", sfx: "tada", dave: D(0, { pose: "hold", face: "proud", hold: "carrot", ...F.old }) }],
  f3: [
    { set: "meadow", sfx: "fail", cam: { z: [1.2, 1.05] }, dave: D(0, { pose: "hold", face: "smug", hold: "carrot", ...F.old }) },
    { set: "lab", on: "wild", sfx: "slide", front: (c, e) => { for (const [k, n, col] of [[-1, "CARROT?", "#5BD65B"], [1, "HEMLOCK!", RED]]) { at(c, e.cx + X(e, k * 440), e.g - 330, e.tall ? 1.7 : 2.5, 0, () => PROPS.carrot(c)); text(c, n, e.cx + X(e, k * 440), e.g - 30, e.tall ? 76 : 110, { fill: col }); } } },
    { set: "lab", on: "every", sfx: "alarm", cam: { z: [1, 1.1], shake: 4 }, front: (c, e) => { at(c, e.cx + X(e, -240), e.g - 340, e.tall ? 2 : 2.8, 0, () => PROPS.carrot(c)); at(c, e.cx + X(e, 340), e.g - 360, (e.tall ? .7 : 1) * (1 + Math.sin(e.T * 8) * .04), 0, () => { poly(c, [[0, -260], [270, 200], [-270, 200]], YELLOW, 26); line(c, [[0, -90], [0, 60]], 50); oval(c, 0, 132, 30, 30, INK, 0); }); } }],
  f4: [
    { set: "river", sfx: "hm", cam: { z: [1.1, 1.25] }, dave: D(-160, { pose: "hold", face: "happy", hold: "carrot", ...F.old, y: -160 }) },
    { set: "river", on: "sneezes", sfx: ["boom", { n: "splash", on: "lands" }], cam: { z: [1.1, 1], shake: 14, fade: .6 }, dave: D(-260, { pose: "flail", face: "scream", ...F.old, y: -160, say: "achoo!" }), front: (c, e) => { const k = clamp(e.t / 1); at(c, e.cx + X(e, -60 + k * 460), e.g - 420 - Math.sin(k * Math.PI) * 240 + k * 470, 1.4, e.t * 6, () => PROPS.carrot(c)); } },
    { set: "river", on: "smartest", sfx: "ding", dave: D(0, { pose: "shrug", face: "puff", ...F.old, y: -160 }) }],
  f5: [{ set: "river", sfx: "splash", cam: { z: [1, 1.08] }, dave: D(-100, { pose: "swim", face: "panic", y: 60, dx: e => e.t * 90, ...F.old }), front: (c, e) => at(c, e.cx + X(e, 420) + e.t * 80, e.g + 30, 1.3, 1.2 + Math.sin(e.T * 4) * .3, () => PROPS.carrot(c)) }],
  f6: [
    { set: "meadow", sfx: "hm", dave: D(0, { pose: "think", face: "sad", ...F.old, say: "so... what\nis food?" }) },
    { set: "meadow", on: "gathered", sfx: "pop", dave: D(-200, { pose: "hold", face: "happy", hold: "berries", wear: ["coat", "bun"], tint: "#A86F48" }) },
    { set: "river", on: "fished", sfx: "splash", dave: D(-300, { pose: "hold", face: "happy", hold: "spear", wear: ["coat", "beard"], tint: "#C98F62", y: -150 }), front: (c, e) => at(c, e.cx + X(e, 260), e.g - 170 - Math.abs(Math.sin(e.T * 4)) * 170, 1.3, Math.sin(e.T * 4) * .5, () => { shape(c, "M-110 0C-60 -60 50 -60 90 0C50 60 -60 60 -110 0L-170 -46V46Z", "#8FB4CC", 14); oval(c, 50, -10, 9, 9, INK, 0); }) },
    { set: "steppe", on: "and", sfx: "growl", back: beast("wolf", 330, 1, { flip: true, o: { jaw: .8 } }), front: item("bone", -260, -40, 1.7, 1.2) }],
  f7: [
    { set: "lab", sfx: "slide", front: (c, e) => at(c, e.cx, e.g - 370, e.tall ? .8 : 1.15, 0, () => { box(c, -330, -80, 660, 160, 40, "#FFF3DC", 18); for (const x of [-350, 350]) for (const y of [-60, 60]) oval(c, x, y, 76, 76, "#FFF3DC", 18); box(c, -270, -34, 540, 68, 30, "#F0A24A", 13); text(c, "FAT!", 0, 26, 74); }) },
    { set: "steppe", on: "lions", sfx: "growl", back: beast("wolf", 200, 1.2, { flip: true, o: { jaw: .1, move: 0 } }), front: all(item("bone", -230, -30, 2, 1.4), (c, e) => text(c, "?", e.cx + X(e, 330), e.g - 520, 160)) },
    { set: "steppe", on: "people", sfx: "tada", dave: D(0, { pose: "up", face: "proud", hold: "rock", holdL: "rock", wear: ["coat", "beard"], tint: "#C98F62" }) }],
  f8: [
    { set: "wall", sfx: "ding", front: (c, e) => painting(c, e, (man, L) => { man(-300, 60, 0); L([[-250, -20], [-180, -90]]); oval(c, -170, -100, 30, 26, "#7A2E1C", 0); L([[-200, 170], [-60, 170]], 34); }) },
    { set: "lab", on: "two", sfx: "pop", front: card("2 MILLION YEARS", "SAME RECIPE") }],
  f9: [
    { set: "meadow", sfx: "thud", dave: D(-40, { pose: "hold", face: "happy", hold: "rock", ...F.old }), front: item("bone", 130, -20, 1.6, 1.5) },
    { set: "meadow", on: "dave", nth: 2, sfx: ["thud", "yelp"], cam: { z: [1.2, 1.35], shake: 12, fade: .5 }, dave: D(0, { pose: "flail", face: "pain", ...F.old }) },
    { set: "meadow", on: "dave", nth: 3, sfx: "crack", dave: D(-40, { pose: "hold", face: "calm", hold: "rock", ...F.old }), front: all(item("bone", 90, -20, 1.2, 1.2), item("bone", 230, 0, 1.2, 1.9)) },
    { set: "meadow", on: "lunch", sfx: "tada", dave: D(0, { pose: "up", face: "proud", hold: "bone", ...F.old }) }],
  f10: [
    { set: "meadow", sfx: "gulp", dave: D(0, { pose: "sit", face: "puff", hold: "bone", ...F.old, say: "mmm. shoe." }) },
    { set: "meadow", on: "feels", sfx: "up", cam: { z: [1, 1.15] }, dave: D(0, { pose: "march", face: "smug", hold: "spoon", ...F.old }) },
    { set: "steppe", on: "dangerous", quiet: true, cam: { z: [1, 1.05] }, sfx: { n: "boom", v: .6 }, back: beast("mammoth", 0, 1.5, { o: { move: 0 } }), dave: D(-560, { pose: "proud", face: "smug", s: .24, hold: "spoon", ...F.old }), focus: e => [X(e, 250), -480] }],
  m1: [
    { set: "steppe", sfx: "trumpet", cam: { z: [1, 1.1], shake: 9 }, back: beast("mammoth", 0, 1.35, { dx: e => -120 + e.t * 40 }), focus: e => [X(e, 260), -560] },
    { set: "lab", on: "three", sfx: "slide", back: beast("mammoth", 60, 1.15, { o: { move: 0 } }), dave: D(-660, { s: .42, pose: "stand", face: "worry", ...F.old }), front: (c, e) => { arrow(c, e.cx + X(e, -430), e.g, e.cx + X(e, -430), e.g - 520, YELLOW); text(c, "3 METRES", e.cx + X(e, -430), e.g - 560, e.tall ? 70 : 90, { fill: YELLOW }); } },
    { set: "lab", on: "weigh", sfx: "boom", cam: { z: [1.15, 1], shake: 10, fade: .5 }, front: card("6 TONNES", "OF BAD IDEA", RED) }],
  m2: [{ set: "steppe", sfx: "pop", dave: D(0, { pose: "proud", face: "smug", ...F.old, hold: "spoon" }) }, { set: "steppe", on: "most", sfx: "aha", cam: { z: [1.35, 1.5], y: 440 }, dave: D(0, { pose: "stand", face: "smug", ...F.old }) }],
  m3: [
    { set: "wall", sfx: "ding", front: (c, e) => painting(c, e, (man, L) => { for (const [x, y] of [[-520, 60], [-370, 20], [-210, 80]]) { man(x, y, 0); L([[x + 60, y - 70], [x + 170, y - 130]], 13); } }) },
    { set: "steppe", on: "definitely", sfx: { n: "boing", on: "spoon" }, cam: { z: [1, 1.12] }, front: item("spoon", 0, -330, 4.6, e => Math.sin(e.T * 3) * .1) }],
  m4: [{ set: "steppe", sfx: "tada", cam: { z: [1.05, 1.3], y: 420 }, dave: D(0, { pose: "hold", face: "proud", hold: "spoon", ...F.old }) }],
  m5: [
    { set: "steppe", sfx: "roar", dave: D(-420, { pose: "flail", face: "scream", hold: "spoon", ...F.old, say: "raaah!" }), back: beast("mammoth", 380, 1.05, { flip: true, o: { move: 0 } }) },
    { set: "steppe", on: "mammoth", quiet: true, sfx: "hm", cam: { z: [1.5, 1.6], x: 60, y: 600 }, back: beast("mammoth", 330, 1.3, { flip: true, o: { move: 0 } }), focus: e => [X(e, 80), -620] },
    { set: "lab", on: "tusks", sfx: "slide", front: (c, e) => at(c, e.cx, e.g - 330, e.tall ? 1.9 : 3, 0, () => { c.translate(-340, 270); shape(c, "M230 -370C250 -220 370 -190 440 -330C400 -270 310 -270 280 -390Z", "#FFF3DC", 8); }) },
    { set: "steppe", on: "fighting", sfx: "trumpet", cam: { z: [1.1, 1.3], shake: 10 }, back: beast("mammoth", 260, 1.3, { flip: true }), dave: D(-520, { pose: "cheeks", face: "shock", ...F.old }) }],
  m6: [
    { set: "steppe", quiet: true, sfx: "hm", dave: D(-330, { pose: "stand", face: "worry", hold: "spoon", ...F.old }), back: beast("mammoth", 400, 1.05, { flip: true }) },
    { set: "steppe", on: "moves", sfx: ["boing", "scream", "whoosh"], cam: { z: [1.1, 1], shake: 14 }, back: beast("mammoth", 480, 1.05, { flip: true }), dave: e => ({ pose: "fall", face: "scream", ...F.old, s: .42, rot: -e.t * 9, x: X(e, 120) - e.t * 520, y: -260 - e.t * 420 + e.t * e.t * 160 }) }],
  m7: [
    { set: "steppe", sfx: ["slide", { n: "squelch", on: "soft" }], dave: e => { const k = clamp(e.t / (e.word("soft") ?? 1.6)); return { pose: k < 1 ? "fall" : "sit", face: k < 1 ? "scream" : "puff", rot: k < 1 ? k * 12 : 0, y: k < 1 ? -640 + 550 * k * k : -90, ...F.old }; }, front: (c, e) => at(c, e.cx, e.g + 70, 1.25, 0, () => shape(c, "M-250 0C-260 -80 -150 -90 -140 -130C-60 -190 60 -190 130 -130C160 -90 260 -80 250 0Z", "#6B4B2C", 18)) },
    { set: "steppe", on: "bad", sfx: "fail", cam: { z: [1, 1.1] }, back: beast("mammoth", 330, 1.15), dave: D(-420, { pose: "sit", face: "sad", ...F.old, y: -40 }), front: (c, e) => { at(c, e.cx + X(e, -420), e.g + 70, 1.1, 0, () => shape(c, "M-250 0C-260 -80 -150 -90 -140 -130C-60 -190 60 -190 130 -130C160 -90 260 -80 250 0Z", "#6B4B2C", 18)); for (let i = 0; i < 6; i++) oval(c, e.cx + X(e, -420) + Math.sin(e.T * 5 + i * 2) * 210, e.g - 260 + Math.cos(e.T * 6 + i * 3) * 130, 8, 6, INK, 0); } }],
  m8: [
    { set: "lab", sfx: "ding", back: beast("mammoth", 0, 1.1, { o: { move: 0 } }), focus: e => [X(e, 260), -430], front: (c, e) => { for (const [s, x, y] of [["TOOLS", 620, -560], ["ART", 700, -330], ["HOUSES", -640, -330]]) text(c, s, e.cx + X(e, x), e.g + y, e.tall ? 64 : 100, { fill: YELLOW }); } },
    { set: "steppe", on: "houses", sfx: "pop", cam: { z: [1, 1.1] }, focus: e => [0, -260], near: [1.25, 1.35], front: (c, e) => at(c, e.cx, e.g + 20, e.tall ? .9 : 1.25, 0, () => { shape(c, "M-330 0C-340 -330 -160 -440 0 -440C160 -440 340 -330 330 0Z", "#A8703F", 20); for (let i = 0; i < 7; i++) { const a = Math.PI * (1.04 + i * .153); if (i === 3) continue; at(c, Math.cos(a) * 300, Math.sin(a) * 360, 1.25, a + Math.PI / 2 + .2, () => PROPS.bone(c)); } shape(c, "M-90 0C-90 -170 90 -170 90 0Z", "#3B2418", 15); shape(c, "M-90 0C-160 -120 -110 -260 -10 -270C-80 -220 -80 -120 -60 0Z", "#FFF3DC", 14); shape(c, "M90 0C160 -120 110 -260 10 -270C80 -220 80 -120 60 0Z", "#FFF3DC", 14); }) },
    { set: "lab", on: "more", sfx: "ding", front: card("70+ HOUSES", "MADE OF MAMMOTH") }],
  m9: [{ set: "steppe", sfx: "hm", back: beast("mammoth", 160, 1.3, { o: { move: 0 } }), dave: D(-420, { pose: "offer", face: "smug", ...F.old, dx: e => e.t * 60 }) }, { set: "steppe", on: "the", sfx: ["trumpet", "scream"], cam: { z: [1.15, 1], shake: 14 }, back: beast("mammoth", 380, 1.3, { flip: true }), dave: run(-420, -120, { flip: true, ...F.old }) }],
  m10: [
    { set: "dusk", sfx: "whoosh", back: beast("mammoth", -640, .5), dave: run(-60, 130, { face: "panic", ...F.old }) },
    { set: "night", on: "properly", sfx: "brr", dave: D(0, { pose: "hug", face: "cold", ...F.old }) },
    { set: "night", on: "he", sfx: "aha", dave: D(0, { pose: "hold", face: "tired", hold: "notes", ...F.old }) }],
  k1: [{ set: "page", sfx: "slide", front: page("PAGE 2", (c, e) => { shape(c, "M-330 330C-330 -60 -200 -180 0 -180C200 -180 330 -60 330 330Z", "#9AA3AE", 18); shape(c, "M-170 330C-170 60 -100 -10 0 -10C100 -10 170 60 170 330Z", "#3C3340", 16); mini(c, 0, 230, 1, 0, { up: 1 }); text(c, "HOME!", 230, -160, 70, { fill: YELLOW }); }) }],
  k2: [
    { set: "cave", sfx: "fail", dave: D(0, { pose: "hold", face: "shock", hold: "notes", ...F.old }) },
    { set: "lab", on: "some", sfx: "pop", front: (c, e) => { for (let i = 0; i < 10; i++) at(c, e.cx + X(e, -500 + (i % 5) * 290), e.g - 520 + Math.floor(i / 5) * 330, e.tall ? .8 : 1.15, 0, () => { mini(c, 0, 0, 1); if (i < 2) shape(c, "M-120 110C-130 -120 -70 -210 0 -210C70 -210 130 -120 120 110", null, 18, "#9AA3AE"); }); } },
    { set: "lab", on: "it's", sfx: "boing", dave: D(-420, { pose: "proud", face: "smug", wear: "tie", s: .44 }), front: (c, e) => { at(c, e.cx + X(e, 280), e.g - 340, e.tall ? .7 : 1, 0, () => { box(c, -230, -230, 460, 460, 40, BLUE, 20); text(c, "P", 0, 140, 380, { lw: 0 }); }); text(c, "MY PEOPLE", e.cx + X(e, 280), e.g - 20, e.tall ? 70 : 96, { fill: YELLOW }); } }],
  k3: [{ set: "cave", sfx: "ding", cam: { z: [1, 1.05] }, dave: D(-200, { pose: "up", face: "happy", ...F.old, say: "hello-o-o!" }) }, { set: "cave", on: "you", sfx: "growl", cam: { z: [1, 1.12] }, dave: D(-420, { pose: "stand", face: "worry", ...F.old }), front: (c, e) => { dark(c, e, .45); for (const k of [-1, 1]) { oval(c, e.cx + X(e, 330) + k * 60, e.g - 420, 34, Math.abs(Math.sin(e.T * 1.4)) > .08 ? 28 : 3, YELLOW, 10); oval(c, e.cx + X(e, 330) + k * 60 - 8, e.g - 420, 11, 14, INK, 0); } } }],
  k4: [
    { set: "cave", sfx: "roar", cam: { z: [1.2, 1], shake: 12, fade: 1 }, back: beast("bear", 120, 1.45, { flip: true, o: e => ({ jaw: .9 }) }), focus: e => [X(e, -280), -560], near: [1.25, 1.35] },
    { set: "cave", on: "six", sfx: "boom", front: card("600 KILOS", "OF PILLOW", RED) },
    { set: "cave", on: "often", sfx: "whimper", back: beast("bear", 100, 1.2, { o: { sleep: true, jaw: 0, move: 0 } }), front: (c, e) => { for (let i = 0; i < 3; i++) { const u = (e.T * .5 + i / 3) % 1; c.globalAlpha = 1 - u; text(c, "Z", e.cx + X(e, 520) + u * 120, e.g - 560 - u * 240, 90 + u * 70); c.globalAlpha = 1; } }, focus: e => [X(e, 330), -430] }],
  k5: [
    { set: "cave", sfx: "aha", dave: D(-480, { pose: "point", face: "happy", ...F.old }), back: beast("bear", 330, 1.15, { flip: true, o: { jaw: .1, move: 0 } }), front: item("berries", -40, -90, 1.3) },
    { set: "cave", on: "relaxes", sfx: "ding", dave: D(-420, { pose: "proud", face: "calm", ...F.old, say: "phew" }), back: beast("bear", 330, 1.15, { flip: true, o: { jaw: .1, move: 0 } }) },
    { set: "cave", on: "gives", sfx: { n: "pop", on: "pat" }, cam: { z: [1.1, 1.3] }, dave: D(-330, { pose: "offer", face: "happy", ...F.old, dx: e => 60 * Math.sin(e.T * 7) }), back: beast("bear", 330, 1.15, { flip: true, o: { jaw: 0, move: 0 } }) }],
  k6: [{ set: "cave", quiet: true, sfx: "hm", cam: { z: [1.5, 1.8], x: -60, y: 520 }, back: beast("bear", 280, 1.3, { flip: true, o: { jaw: 0, move: 0 } }) }, { set: "cave", on: "terrible", sfx: ["roar", "scream"], cam: { z: [1.2, 1], shake: 18 }, back: beast("bear", 380, 1.35, { flip: true, o: { jaw: 1.2 } }), dave: run(-420, -150, { flip: true, ...F.old }) }],
  k7: [
    { set: "den", sfx: "whimper", dave: D(-260, { pose: "walk", face: "worry", ...F.old }), front: (c, e) => dark(c, e, .35) },
    { set: "den", on: "bones", sfx: "crack", cam: { z: [1.1, 1.25], y: 120 }, dave: D(0, { pose: "stand", face: "shock", ...F.old }) },
    { set: "den", on: "dave", sfx: "tada", dave: D(0, { pose: "sit", face: "smug", y: -110, ...F.old, say: "a chair!" }), front: (c, e) => { for (const [x, r] of [[-110, .4], [110, -.4], [-60, 1.57], [60, 1.57]]) at(c, e.cx + x, e.g - 20, 1.3, r, () => PROPS.bone(c)); } }],
  k8: [
    { set: "den", sfx: { n: "growl", on: "leftovers" }, cam: { z: [1.15, 1.3] }, dave: D(0, { pose: "sit", face: "worry", y: -110, ...F.old }), front: (c, e) => { for (const [x, r] of [[-110, .4], [110, -.4]]) at(c, e.cx + x, e.g - 20, 1.3, r, () => PROPS.bone(c)); } },
    { set: "den", on: "these", sfx: "roar", cam: { z: [1.15, 1], shake: 8, fade: .7 }, back: all(beast("hyena", 40, 1.5, { flip: true, o: { jaw: .9 } })), focus: e => [X(e, -330), -400] },
    { set: "lab", on: "bigger", sfx: "slide", back: all(beast("hyena", -400, 1.25, { o: { move: 0 } }), beast("hyena", 480, .85, { o: { move: 0, fur: "#CDB07C" } })), front: (c, e) => { text(c, "THEN", e.cx + X(e, -400), e.g - 500, e.tall ? 74 : 110, { fill: RED }); text(c, "NOW", e.cx + X(e, 480), e.g - 500, e.tall ? 74 : 110, { fill: YELLOW }); }, focus: e => [X(e, -300), -300], near: [1.2, 1.28] },
    { set: "den", on: "probably", sfx: "growl", cam: { z: [1, 1.1] }, back: all(beast("hyena", -560, .9, { seed: 1, y: -30 }), beast("hyena", 560, .9, { flip: true, seed: 2, y: -30 }), beast("hyena", 240, 1.1, { flip: true, seed: 3 })), dave: D(-140, { pose: "hug", face: "panic", ...F.old }) }],
  k9: [
    { set: "den", sfx: "crack", back: beast("hyena", 120, 1.4, { flip: true, o: e => ({ jaw: .5 + .5 * Math.sin(e.T * 14), move: 0 }) }), front: item("bone", -300, -270, 1.5, 1.3), focus: e => [X(e, -230), -360] },
    { set: "den", on: "yes", sfx: "hm", dave: D(0, { pose: "hold", face: "shock", hold: "bone", ...F.old, say: "hey, mine!" }) },
    { set: "den", on: "teeth", sfx: ["chomp"], cam: { z: [1.7, 2], x: -200, y: 380, shake: 8 }, back: beast("hyena", 120, 1.4, { flip: true, o: { jaw: 1.1 } }) }],
  k10: [
    { set: "night", sfx: ["scream", "whoosh"], cam: { z: [1.05, 1], shake: 9 }, back: all(beast("hyena", -620, .7, { dx: e => e.t * 90 }), beast("hyena", -760, .6, { dx: e => e.t * 100, seed: 2 })), dave: run(-100, 170, { ...F.old }) },
    { set: "lab", on: "review", sfx: "ding", focus: e => [0, -380], near: [1.15, 1.22], front: (c, e) => at(c, e.cx, e.g - 370, e.tall ? .72 : 1, 0, () => { box(c, -520, -260, 1040, 500, 30, WHITE, 20); text(c, "NICE CAVE", 0, -140, 100, { lw: 0, fill: INK }); for (let i = 0; i < 5; i++) { const p = []; for (let k = 0; k < 10; k++) { const a = -TAU / 4 + k * TAU / 10, r = k % 2 ? 32 : 76; p.push([-320 + i * 160 + Math.cos(a) * r, 0 + Math.sin(a) * r]); } poly(c, p, i ? "#D9D9DE" : YELLOW, 13); } if (e.t > (e.word("too") ?? 2) - .1) text(c, "TOO MANY TEETH", 0, 180, 84, { lw: 0, fill: RED }); }) }],
  i1: [
    { set: "night", sfx: "whimper", dave: D(0, { pose: "walk", face: "tired", ...F.old }), front: (c, e) => dark(c, e, .25) },
    { set: "night", on: "dark", nth: 2, quiet: true, sfx: { n: "boom", v: .5 }, dave: D(0, { pose: "stand", face: "shock", ...F.old, say: "hello?" }), front: (c, e) => dark(c, e, .72) },
    { set: "night", on: "if", sfx: "brr", dave: D(0, { pose: "hug", face: "cold", ...F.old }) }],
  i2: [
    { set: "night", sfx: "aha", dave: D(0, { pose: "up", face: "proud", hold: "stick", holdL: "stick", ...F.old }) },
    { set: "lab", on: "spin", sfx: "slide", front: (c, e) => at(c, e.cx, e.g - 180, e.tall ? .8 : 1.1, 0, () => { box(c, -330, 40, 660, 90, 14, "#A8662F", 18); const k = Math.sin(e.T * 14) * 9; line(c, [[k, 40], [-k, -430]], 50); line(c, [[k, 34], [-k, -424]], 26, "#D9A05B"); for (const s of [-1, 1]) oval(c, s * 46, -230 + s * Math.sin(e.T * 14) * 34, 44, 60, WHITE, 16); oval(c, 0, 44, 40, 16, "#3B2418", 0); if (e.t > 2) { glow(c, 0, 44, 90, "#FF6B3D", .9); oval(c, 0, 44, 18, 9, "#FFC81E", 0); } for (let i = 0; i < 4; i++) { const u = (e.T * .6 + i / 4) % 1; c.globalAlpha = (1 - u) * .6; oval(c, Math.sin(i * 3 + e.T) * 50, 20 - u * 330, 26 + u * 34, 22 + u * 28, "#D9D9DE", 0); c.globalAlpha = 1; } }), focus: e => [0, -190] }],
  i3: [
    { set: "night", sfx: "whimper", cam: { z: [1.1, 1.2], shake: 5 }, dave: D(0, { pose: "crouch", face: "pain", hold: "stick", holdL: "stick", ...F.old, dx: e => Math.sin(e.T * 30) * 5 }) },
    { set: "night", on: "blisters", sfx: "yelp", dave: D(0, { pose: "offer", face: "sad", ...F.old }), front: (c, e) => {} },
    { set: "night", on: "slightly", sfx: "fail", dave: D(0, { pose: "hold", face: "out", hold: "stick", ...F.old, say: "warm-ish" }) }],
  i4: [
    { set: "night", sfx: "hm", dave: D(0, { pose: "think", face: "sad", ...F.old }) },
    { set: "lab", on: "hit", sfx: ["crack", { n: "zap", on: "sparks" }], front: (c, e) => { const k = Math.abs(Math.sin(e.T * 4)); at(c, e.cx, e.g - 360, e.tall ? .8 : 1.1, 0, () => { at(c, -150 - k * 90, -20, 2, .3, () => PROPS.rock(c)); at(c, 150 + k * 90, 20, 1, 0, () => { poly(c, [[-110, -90], [60, -130], [130, 0], [70, 120], [-90, 100]], "#E0B83A", 18); for (const [x, y] of [[-40, -40], [30, 20], [-20, 60]]) box(c, x, y, 40, 40, 4, "#F6DA74", 9); }); if (k < .4) for (let i = 0; i < 9; i++) { const a = i / 9 * TAU + e.T; line(c, [[Math.cos(a) * 60, Math.sin(a) * 60], [Math.cos(a) * 170, Math.sin(a) * 170]], 14, YELLOW); } }); text(c, "FLINT", e.cx + X(e, -430), e.g - 60, e.tall ? 74 : 100); text(c, "PYRITE", e.cx + X(e, 430), e.g - 60, e.tall ? 74 : 100, { fill: YELLOW }); }, focus: e => [0, -370], near: [1.2, 1.28] },
    { set: "wall", on: "oldest", sfx: "ding", dave: D(-200, { pose: "hold", face: "calm", hold: "torch", wear: ["coat", "beard", "hair"], tint: "#D9A27A" }), front: (c, e) => text(c, "NEANDERTHAL", e.cx + X(e, 440), e.g - 420, e.tall ? 66 : 100) },
    { set: "lab", on: "four", sfx: "boom", front: card("400,000 YEARS", "AGO") }],
  i5: [
    { set: "wall", sfx: "fire", dave: D(0, { pose: "proud", face: "smug", hold: "torch", wear: ["coat", "beard", "hair"], tint: "#D9A27A" }) },
    { set: "lab", on: "dave", sfx: ["zap", "yelp"], cam: { z: [1.1, 1], shake: 8 }, dave: D(-330, { pose: "flail", face: "shock" }), front: (c, e) => at(c, e.cx + X(e, 300), e.g - 60, e.tall ? .8 : 1.1, Math.sin(e.T * 20) * .04, () => { for (const x of [-80, 60]) box(c, x - 60, -330 - Math.abs(Math.sin(e.T * 5)) * 50, 140, 160, 30, "#3B2418", 15); box(c, -210, -260, 420, 270, 50, "#C9D3DD", 20); line(c, [[210, -160], [260, -160]], 30); for (let i = 0; i < 3; i++) { const u = (e.T * .8 + i / 3) % 1; c.globalAlpha = 1 - u; oval(c, Math.sin(i * 4) * 80, -340 - u * 260, 40 + u * 40, 36 + u * 30, "#59636F", 0); c.globalAlpha = 1; } }) }],
  i6: [
    { set: "night", sfx: "growl", cam: { z: [1.1, 1.3], shake: 8 }, dave: D(0, { pose: "up", face: "scream", hold: "rock", ...F.old }) },
    { set: "night", on: "rock", sfx: "crack", dave: D(-420, { pose: "fleearms", face: "pain", ...F.old }), front: (c, e) => { const k = clamp(e.t / .35); item("rock", 300, 0, 2.4)(c, e); at(c, e.cx + X(e, -300 + 540 * k), e.g - 400 + 330 * k * k, 1.3, e.t * 9, () => PROPS.rock(c)); } },
    { set: "night", on: "spark", sfx: ["zap"], cam: { z: [1.1, 1.3] }, front: (c, e) => { for (const [x, r] of [[-120, .3], [120, -.3]]) at(c, e.cx + x, e.g - 200, 2.2, r, () => PROPS.rock(c)); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU, r = 60 + (e.t * 700) % 340; line(c, [[e.cx + Math.cos(a) * r, e.g - 230 + Math.sin(a) * r], [e.cx + Math.cos(a) * (r + 70), e.g - 230 + Math.sin(a) * (r + 70)]], 16, YELLOW); } flash(c, e); } }],
  i7: [
    { set: "night", sfx: ["fire", "tada"], cam: { z: [1.15, 1] }, front: fire(240, 1.1), dave: D(-240, { pose: "up", face: "happy", ...F.old }) },
    { set: "night", on: "dave", sfx: "ding", front: fire(260, 1.2), dave: D(-260, { pose: "proud", face: "proud", ...F.old }) },
    { set: "night", on: "names", sfx: "pop", cam: { z: [1.05, 1.2] }, focus: e => [X(e, 100), -260], dave: D(-330, { pose: "point", face: "happy", ...F.old }), front: (c, e) => { fire(230, 1.3)(c, e); for (const k of [-1, 1]) oval(c, e.cx + X(e, 230) + k * 34, e.g - 120, 12, 17, INK, 0); shape(c, `M${e.cx + X(e, 230) - 30} ${e.g - 80}q30 30 60 0`, null, 11); text(c, "KEVIN", e.cx + X(e, 230), e.g - 400, 110, { fill: YELLOW }); } }],
  i8: [
    { set: "night", sfx: "hm", front: fire(200), dave: D(-240, { pose: "sit", face: "happy", ...F.old }) },
    { set: "night", on: "everybody", quiet: true, sfx: { n: "boom", v: .6 }, cam: { z: [1.05, 1] }, dave: D(0, { s: .26, pose: "sit", face: "happy", ...F.old }), front: (c, e) => { fire(140, .5)(c, e); for (let i = 0; i < 7; i++) { const x = e.cx + X(e, -780 + i * 260 + (i % 2) * 40), y = e.g - 250 - hash(i) * 130; if (Math.sin(e.T * 2 + i) > -.93) for (const k of [-1, 1]) { oval(c, x + k * 30, y, 17, 14, YELLOW, 0); oval(c, x + k * 30, y, 6, 9, INK, 0); } } } }],
  n1: [
    { set: "night", sfx: { n: "whimper", v: .6 }, cam: { z: [1, 1.08] }, focus: e => [X(e, 230), -420], back: beast("wolf", 60, 1.3, { o: { jaw: .7, move: 0 } }), front: (c, e) => { for (let i = 0; i < 3; i++) { const r = 60 + ((e.t * 1.2 + i / 3) % 1) * 260; c.beginPath(); c.arc(e.cx + X(e, 60) + 400, e.g - 330, r, -.6, .5); c.lineWidth = 13; c.strokeStyle = WHITE; c.globalAlpha = 1 - r / 330; c.stroke(); c.globalAlpha = 1; } } },
    { set: "night", on: "this", sfx: "growl", cam: { z: [1, 1.15] }, back: beast("wolf", 480, 1, { flip: true, y: 0 }), front: fire(-60, .8), dave: D(-480, { pose: "sit", face: "shock", ...F.old }) }],
  n2: [
    { set: "night", sfx: "growl", cam: { z: [1, 1.1] }, focus: e => [0, -400], near: [1.2, 1.35], front: (c, e) => { dark(c, e, .5); const four = e.word("four") ?? 1.5, more = (e.word("stops") ?? 3), n = e.t < four ? 1 : e.t < more ? 2 : 9; for (let i = 0; i < n; i++) { const x = e.cx + X(e, [-160, 260, -520, 620, 0, -760, 420, -330, 800][i]), y = e.g - [380, 420, 300, 260, 230, 480, 180, 560, 460][i]; for (const k of [-1, 1]) { oval(c, x + k * 44, y, 27, 22, YELLOW, 0); oval(c, x + k * 44, y, 8, 14, INK, 0); } } } },
    { set: "night", on: "because", sfx: "whimper", front: fire(230), dave: D(-230, { pose: "cheeks", face: "panic", ...F.old }) }],
  n3: [
    { set: "night", sfx: { n: "boom", v: .6 }, cam: { z: [1, 1.08], shake: 4 }, dave: D(-480, { pose: "hug", face: "panic", ...F.old }), front: (c, e) => { fire(-180, .7)(c, e); for (let i = 0; i < 3; i++) at(c, e.cx + X(e, 230 + i * 250), e.g, .74 + (i % 2) * .14, 0, () => { oval(c, 0, -470, 110, 104, INK, 0); shape(c, "M-70 -350L70 -350L110 -40L-110 -40Z", INK, 20); line(c, [[130, 0], [130, -640]], 18); poly(c, [[106, -640], [130, -720], [154, -640]], INK, 8); }); } },
    { set: "night", on: "it", nth: 2, sfx: "whoosh", cam: { z: [1.05, 1.2] }, front: item("spear", 0, -250, 1.7, .2) },
    { set: "night", on: "good", sfx: "ding", cam: { z: [1, 1.1] }, front: (c, e) => at(c, e.cx, e.g - 370, e.tall ? .7 : 1, -.03, () => { box(c, -420, -250, 840, 500, 16, "#C98F5E", 18); text(c, "A GOOD PLAN", 0, -130, 100, { lw: 0, fill: "#5A2A18" }); ["1. FIRE", "2. DINNER", "3. NOT DYING"].forEach((s, i) => text(c, s, 0, -20 + i * 95, 76, { lw: 0, fill: "#7A2E1C" })); }) }],
  n4: [{ set: "camp", sfx: "tada", cam: { z: [1.2, 1] }, front: fire(0), dave: e => [{ x: X(e, -500), wear: ["coat", "beard"], tint: "#C98F62", pose: "up", face: "happy" }, { x: X(e, 440), wear: ["coat", "bun"], tint: "#A86F48", pose: "offer", face: "happy", flip: true }] }],
  n5: [{ set: "camp", sfx: "fail", dave: D(0, { pose: "up", face: "puff", ...F.old, say: "muscles?" }) }, { set: "camp", on: "having", sfx: "ding", front: fire(170, .8), dave: chat({ wear: "oldfur", face: "happy" }) }],
  n6: [
    { set: "lab", sfx: "pop", cam: { z: [1.1, 1] }, front: (c, e) => { for (let i = 0; i < 24; i++) at(c, e.cx + X(e, -560 + (i % 8) * 180), e.g - 480 + Math.floor(i / 8) * 190, .85, 0, () => mini(c, 0, Math.sin(e.T * 6 + i) * 8, 1, 0, { up: i % 3 === 0 })); }, focus: e => [0, -300], near: [1.2, 1.3] },
    { set: "camp", on: "sharing", sfx: "ding", front: fire(170, .8), dave: chat({ wear: "oldfur", face: "happy", hold: "meat" }, { a: { hold: "meat" }, b: { hold: "meat" } }) }],
  n7: [
    { set: "camp", sfx: "gulp", front: fire(170, .8), dave: chat({ wear: "oldfur", face: "puff", hold: "meat" }) },
    { set: "camp", on: "proper", sfx: "tada", cam: { z: [1.2, 1.05] }, dave: D(0, { pose: "proud", face: "proud", wear: "coat" }) },
    { set: "camp", on: "best", sfx: "fire", front: fire(120, 1), dave: chat({ face: "calm" }) },
    { set: "camp", on: "return", sfx: { n: "pop", on: "five" }, dave: e => [{ x: X(e, -190), pose: "up", face: "happy", wear: "coat" }, { x: X(e, 190), pose: "up", face: "happy", wear: ["coat", "beard"], tint: "#C98F62" }] }],
  n8: [
    { set: "camp", sfx: { n: "ding", v: .6 }, front: all(fire(170, .8), (c, e) => { for (let i = 0; i < 4; i++) { const u = (e.T * .5 + i / 4) % 1; c.globalAlpha = 1 - u; at(c, e.cx + X(e, 430) - u * 260 + Math.sin(e.T * 3 + i) * 30, e.g - 440 - u * 240, 1, .1, () => { oval(c, 0, 0, 24, 18, YELLOW, 9); line(c, [[20, 0], [20, -90], [54, -74]], 11); }); c.globalAlpha = 1; } }), dave: chat({ face: "happy" }, { b: { pose: "hold", hold: "flute", face: "puff" } }) },
    { set: "lab", on: "people", sfx: "slide", front: (c, e) => at(c, e.cx, e.g - 370, e.tall ? .7 : 1.05, -.12, () => { box(c, -480, -44, 960, 88, 40, "#FFF3DC", 20); for (let i = 0; i < 5; i++) oval(c, -240 + i * 130, 0, 26, 20, INK, 0); }) }],
  n9: [
    { set: "wall", sfx: "slide", cam: { z: [1.1, 1] }, front: painting, focus: e => [X(e, -300), -470] },
    { set: "wall", on: "dave", sfx: "fail", dave: D(-60, { pose: "point", face: "pain", wear: "coat", say: "that's not\nmy nose" }), back: (c, e) => painting(c, e) }],
  n10: [
    { set: "camp", sfx: "pop", front: fire(170, .9), dave: chat({ pose: "up", face: "happy" }, { a: { pose: "up" }, b: { pose: "up" } }) },
    { set: "lab", on: "scientists", sfx: "ding", dave: D(-460, { pose: "hold", face: "calm", hold: "notes", wear: ["tie", "sunglasses"], s: .46 }), front: (c, e) => { for (let i = 0; i < 3; i++) tent(c, e.cx + X(e, 60 + i * 300), e.g, .5); }, focus: e => [X(e, 200), -260], near: [1.15, 1.22] },
    { set: "lab", on: "average", sfx: "slide", front: card("3.3 HOURS", "AFTER SUNSET") }],
  n11: [{ set: "camp", quiet: true, sfx: "whimper", cam: { z: [1.05, 1.2] }, front: all(fire(230, .7), (c, e) => { for (let i = 0; i < 3; i++) { const u = (e.T * .5 + i / 3) % 1; c.globalAlpha = 1 - u; text(c, "Z", e.cx + X(e, -100) + u * 100, e.g - 460 - u * 200, 70 + u * 60); c.globalAlpha = 1; } }), dave: chat({ pose: "sit", face: "calm", rot: -.18 }, { b: { pose: "hold", hold: "flute", face: "shock" } }) }],
  e1: [{ set: "dawn", sfx: { n: "up", v: .5 }, cam: { z: [1.15, 1] }, dave: D(-300, { pose: "sit", face: "calm", wear: "coat", s: .4 }) }],
  e2: [
    { set: "dawn", sfx: "tada", dave: D(0, { pose: "up", face: "happy", wear: "coat", say: "alive!" }) },
    { set: "dawn", on: "twenty-three", sfx: "ding", front: card("23:59", "SURVIVED SO FAR", "#5BD65B") },
    { set: "dawn", on: "one", sfx: "tick", cam: { z: [1.2, 1.4] }, dave: D(0, { pose: "stand", face: "smug", wear: "coat" }) }],
  e3: [{ set: "dawn", sfx: "tick", dave: D(0, { pose: "sit", face: "happy", wear: "coat" }) }, { set: "dawn", on: "breathe", quiet: true, sfx: "tick", cam: { z: [1.4, 1.6], y: 330 }, dave: D(0, { pose: "sit", face: "puff", wear: "coat" }) }],
  e4: [
    { set: "dawn", sfx: "hm", cam: { z: [1.3, 1.5], y: 400 }, dave: D(0, { pose: "cheeks", face: "shock", wear: "coat" }) },
    { set: "dawn", on: "it's", sfx: "pop", cam: { z: [1, 1.3], y: 200 }, front: beast("babymammoth", 0, 1.4), focus: e => [0, -230] }],
  e5: [
    { set: "dawn", sfx: "alarm", dave: D(-380, { pose: "walk", face: "happy", wear: "coat", dx: e => e.t * 60 }), front: beast("babymammoth", 360, 1.1, { flip: true }) },
    { set: "dawn", on: "do", sfx: "alarm", cam: { z: [1.1, 1.3] }, dave: D(-60, { pose: "offer", face: "happy", wear: "coat", dx: e => e.t * 40 }), front: beast("babymammoth", 360, 1.1, { flip: true }) }],
  e6: [
    { set: "dawn", sfx: "ding", dave: D(-60, { pose: "offer", face: "smug", wear: "coat" }), front: beast("babymammoth", 260, 1.1, { flip: true }) },
    { set: "dawn", on: "there's", nth: 2, sfx: ["trumpet", "boom"], cam: { z: [1, 1.15], shake: 12 }, back: beast("mammoth", 60, 1.75, { flip: true, o: { move: 0 } }), dave: D(-420, { s: .3, pose: "cheeks", face: "shock", wear: "coat" }), front: beast("babymammoth", -140, .6, { flip: true }) }],
  e7: [
    { set: "wall", sfx: ["boing", { n: "scream", v: .6 }], cam: { z: [1.1, 1] }, front: (c, e) => painting(c, e, (man, L) => { man(-120 - e.t * 90, -60 - e.t * 60, -e.t * 2); shape(c, "M-10 200C-30 120 70 110 80 190", null, 18, "#7A2E1C"); L([[10, 200], [10, 230]]); L([[60, 200], [60, 230]]); }) },
    { set: "lab", on: "fifty-eight", sfx: "boom", front: card("23:59:58", "DAVE'S TIME", RED), whole: true }],
  e8: [
    { set: "lab", sfx: "ding", dave: D(0, { pose: "think", face: "calm", wear: "coat" }) },
    { set: "snow", on: "warm", sfx: "pop", dave: D(0, { pose: "proud", face: "happy", wear: "coat" }) },
    { set: "meadow", on: "food", sfx: "pop", dave: D(0, { pose: "hold", face: "happy", hold: "meat", wear: "coat" }) },
    { set: "night", on: "a", sfx: "fire", front: fire(0, 1.4) },
    { set: "camp", on: "and", sfx: "ding", front: fire(170, .8), dave: chat({ face: "happy" }) }],
  e9: [{ set: "camp", sfx: "pop", dave: D(0, { pose: "up", face: "proud", wear: "coat", hold: "meat" }), front: fire(330, .7) }, { set: "dawn", on: "for", sfx: "slide", dave: D(0, { pose: "back", face: "out", wear: "coat" }) }],
  e10: [{ set: "steppe", quiet: true, sfx: { n: "tada", on: "dave" }, cam: { z: [1, 1.2] }, whole: true, back: beast("mammoth", 560, .75, { flip: true }), dave: D(-140, { pose: "point", face: "smug", ...F.fur, say: "you?" }) }],
};
