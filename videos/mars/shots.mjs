import { INK, WHITE, RED, YELLOW, BLUE, TAU, rect, line, oval, shape, curve, poly, box, at, text, hash, clamp, ease, back } from "../../src/art.mjs";
import { sky, ground, hills, peaks, bits, glow, rays, arrow, flash, streaks, speed } from "../../src/scenes.mjs";
import { FACES } from "../../src/dave.mjs";
export const ambience = { mars: "wind", red: "wind", lab: "rumble" };
const crater = (c, x, y, r) => { oval(c, x, y, r, r * .28, "#A33A1C", 12); oval(c, x, y + r * .07, r * .72, r * .16, "#7F2A12", 0); };
const ship = (c, x, y, s) => at(c, x, y, s, .08, () => { for (const k of [-1, 1]) line(c, [[k * 60, -60], [k * 120, 0]], 18); shape(c, "M-90 -60C-110 -260 -50 -380 0 -420C50 -380 110 -260 90 -60Z", "#E9EEF4", 16); oval(c, 0, -250, 40, 40, "#8FE0FF", 12); shape(c, "M-88 -60L-100 -110H100L88 -60Z", RED, 13); });
const rover = (c, x, y, s) => at(c, x, y, s, 0, () => { box(c, -130, -140, 260, 70, 14, "#E9EEF4", 14); line(c, [[70, -140], [70, -230]], 16); box(c, 30, -280, 90, 56, 10, "#C9D3DD", 13); oval(c, 92, -252, 14, 14, INK, 0); for (const q of [-100, 0, 100]) oval(c, q, -30, 36, 36, "#59636F", 14); });
export const sets = {
  mars: (c, e) => { sky(c, e, "#F2A65A"); oval(c, e.cx + 330, 470, 46, 46, "#FFF3D0", 12); hills(c, e, "#DB7440", { y: e.g - 230, h: 260, seed: 9 }); peaks(c, e, "#C4562B", { y: e.g - 20, h: 330, seed: 4, step: 320 }); ship(c, e.cx - 370, e.g - 10, .85); ground(c, e, "#C94F26", { amp: 18 }); crater(c, e.cx + 330, e.g + 90, 120); crater(c, e.cx - 260, e.g + 330, 170); crater(c, e.cx + 180, e.g + 520, 90); streaks(c, e, { n: 12, vx: 420, len: 90, lw: 7, col: "#FFD2A0", alpha: .5 }); },
  red: (c, e) => { sky(c, e, "#D9502B"); rays(c, e, e.cx, e.g - 480, "#E8683A", 12, .1); },
  lab: (c, e) => { sky(c, e, "#5C7A99"); for (let i = -2; i < 9; i++) line(c, [[i * 190, -100], [i * 190, e.g]], 9, "#4A6582"); box(c, e.cx - 330, e.g - 760, 660, 780, 60, "#A9BDD0", 20); oval(c, e.cx, e.g - 380, 270, 330, "#22303F", 18); ground(c, e, "#3D5369", { amp: 0 }); },
};
const tongue = (c, e, x, y, s) => { for (let i = 0; i < 9; i++) { const u = (e.T * 1.3 + hash(i)) % 1; c.globalAlpha = 1 - u ** 3; oval(c, x + (hash(i * 3) - .5) * 130 * s, y - u * 150 * s, 15 * s * (.6 + hash(i * 5)), 15 * s * (.6 + hash(i * 5)), "#D7F4FF", 7); } c.globalAlpha = 1; };
const puffed = (c, e, k) => at(c, e.cx, e.g - 330, 1, Math.sin(e.T * 6) * .04, () => { const r = 300 * k; for (const s of [-1, 1]) { line(c, [[s * r * .86, 40], [s * (r + 90), -30 + Math.sin(e.T * 14) * 30]], 46); oval(c, s * (r + 100), -34 + Math.sin(e.T * 14) * 30, 40, 40, WHITE, 18); line(c, [[s * r * .4, r * .84], [s * r * .5, r + 40], [s * (r * .5 + 40), r + 40]], 34); } for (const [a, b] of [[-70, -50], [0, 10], [70, 60]]) line(c, [[a * .6, -r * .97], [b * 1.3, -r - 70]], 18); oval(c, 0, 0, r, r * .97, WHITE, 24); at(c, 0, 0, 1.05 * k, 0, () => import_face(c, e)); });
import { face } from "../../src/dave.mjs";
const import_face = (c, e) => face(c, FACES.puff, e.T);
export const shots = {
  hook: [
    { set: "mars", cam: { z: [1.25, 1], shake: 8, fade: .8 }, sfx: [{ n: "yelp", v: .6 }], dave: { pose: "flail", face: "scream", x: 60 } },
    { set: "red", on: "spit", cam: { z: [1, 1.25], y: 480 }, sfx: ["bubbles", { n: "bubbles", at: .6 }], dave: { s: .98, y: 400, pose: "cheeks", face: "scream" }, front: (c, e) => tongue(c, e, e.cx, e.g - 300, 1.4) }],
  clock: [
    { set: "mars", sfx: "ding", dave: { pose: "shrug", face: "worry", x: -40 }, back: (c, e) => rover(c, e.cx + 330, e.g + 20, .7) },
    { set: "red", on: "one", cam: { z: [1.1, 1], mid: true }, sfx: "pop", back: (c, e) => { const g = e.g - 90; box(c, e.cx - 370, g - 640, 250, 640, 20, BLUE, 18); text(c, "EARTH", e.cx - 245, g + 90, 78); const k = back((e.t - .25) / .3); box(c, e.cx + 110, g - 10 * k, 250, 10 * k + 1, 2, YELLOW, 14); text(c, "MARS", e.cx + 235, g + 90, 78); text(c, "0.6%", e.cx + 235, g - 60, 130 * Math.max(.01, k), { fill: YELLOW }); } },
    { set: "mars", on: "guess", cam: { z: [1.15, 1] }, sfx: "alarm", dave: { pose: "point", face: "panic", say: "14?!", sayAt: 1 } }],
  plan: [
    { set: "mars", sfx: "aha", dave: { pose: "up", face: "smug", say: "easy" } },
    { set: "red", on: "breath", cam: { z: [1, 1.15], y: 480 }, sfx: "gulp", dave: { s: .98, y: 400, pose: "cheeks", face: "puff" } }],
  breath: [
    { set: "red", cam: { z: [1.2, 1], shake: 8 }, sfx: "fail", dave: { pose: "cheeks", face: "puff" }, front: (c, e) => { for (const s of [-1, 1]) for (const y of [-560, -330]) arrow(c, e.cx + s * 230, e.g + y, e.cx + s * (400 + 30 * Math.sin(e.T * 9)), e.g + y - 30, YELLOW); } },
    { set: "red", on: "stretches", cam: { z: [1, 1.12], mid: true, shake: 5 }, sfx: ["up", { n: "squelch", at: .3 }], back: (c, e) => { const k = 1 + .75 * ease(e.t / 1.1) + .03 * Math.sin(e.T * 20); at(c, e.cx, e.g - 480, k, 0, () => { line(c, [[0, -210], [0, -70]], 34); line(c, [[0, -80], [-60, -30]], 26); line(c, [[0, -80], [60, -30]], 26); for (const s of [-1, 1]) at(c, 0, 0, [s, 1], 0, () => { shape(c, "M34 -90C120 -110 180 40 160 150C120 180 50 150 30 110Z", "#FF9EC4", 14); oval(c, 92, 20, 15, 18, WHITE, 6); oval(c, 94, 24, 6, 7, INK, 0); line(c, [[72, 84], [92, 72], [112, 84]], 9); }); }); } }],
  swell: [
    { set: "mars", cam: { z: [1, 1.1] }, sfx: "boing", dave: { pose: "hug", face: "worry", say: "uh oh" } },
    { set: "mars", on: "puff", cam: { z: [1.05, 1], shake: 3 }, sfx: ["up", "squelch"], back: (c, e) => puffed(c, e, .55 + .45 * back(e.t / .7)) }],
  pop: [
    { set: "red", sfx: "boing", back: (c, e) => { rays(c, e, e.cx, e.g - 330, "#F08A4C", 16, .3); puffed(c, e, 1 + .05 * Math.sin(e.T * 8)); } },
    { set: "red", on: "won't", cam: { z: [1.12, 1] }, sfx: ["boing"], back: (c, e) => puffed(c, e, 1), front: (c, e) => { const x = e.cx + 470 - 150 * Math.abs(Math.sin(e.t * 5)); at(c, x, e.g - 330, 1, 0, () => { poly(c, [[-120, 0], [60, -26], [60, 26]], "#C9D3DD", 13); oval(c, 90, 0, 44, 44, RED, 14); }); } }],
  warm: [
    { set: "mars", sfx: "brr", dave: { pose: "hug", face: "cold" } },
    { set: "mars", on: "summer's", cam: { z: [1.12, 1] }, sfx: ["tada"], dave: { pose: "proud", face: "proud", wear: "sunglasses", hold: "icecream", x: -30 }, back: (c, e) => at(c, e.cx + 290, e.g + 10, 1, .12, () => { line(c, [[0, 0], [0, -560]], 20); for (let i = 0; i < 6; i++) { const a = Math.PI + i * Math.PI / 6; c.beginPath(); c.moveTo(0, -560); c.arc(0, -560, 250, a, a + Math.PI / 6); c.closePath(); c.fillStyle = i % 2 ? WHITE : RED; c.fill(); c.lineWidth = 14; c.strokeStyle = INK; c.stroke(); } }) },
    { set: "mars", on: "practically", cam: { z: [1.15, 1.05] }, sfx: "boing", dave: { pose: "sit", face: "smug", wear: "sunglasses", say: "olé", y: 10 }, front: (c, e) => at(c, e.cx, e.g + 66, 1, 0, () => { box(c, -330, -18, 660, 60, 12, YELLOW, 14); for (let i = -2; i < 3; i++) rect(c, i * 120 - 22, -10, 44, 44, RED); }) }],
  test: [
    { set: "lab", sfx: "thud", dave: { pose: "stand", face: "calm", wear: "helmet", s: .5, y: -40, tint: "#F2CDA8" } },
    { set: "lab", on: "wrong", cam: { z: [1.2, 1.05], shake: 8 }, sfx: ["alarm", { n: "slide", at: .2 }], dave: { pose: "sink", face: "shock", wear: "helmet", s: .5, y: -40, tint: "#F2CDA8" }, front: (c, e) => { if (Math.sin(e.T * 14) > 0) { c.globalAlpha = .22; rect(c, -500, -500, 3000, 3500, RED); c.globalAlpha = 1; } } },
    { set: "lab", on: "fine", cam: { z: [1, 1.08] }, sfx: "ding", dave: { pose: "up", face: "happy", s: .5, y: -40, tint: "#F2CDA8", say: "all good" } }],
  end: [
    { set: "red", cam: { z: [1, 1.3], y: 420 }, sfx: ["bubbles", { n: "bubbles", on: "bubbling" }], dave: { s: .98, y: 400, pose: "cheeks", face: "shock" }, front: (c, e) => tongue(c, e, e.cx, e.g - 310, 1.5) },
    { set: "mars", on: "before", cam: { z: [1.1, 1] }, sfx: "hm", dave: { pose: "proud", face: "happy", x: -120 }, front: (c, e) => at(c, e.cx + 270, e.g + 10, .9, 0, () => { line(c, [[-120, -560], [120, -560]], 16); line(c, [[0, -560], [0, -600]], 14); shape(c, "M-90 -540H90L130 -300L90 -290L80 -30H20L0 -240L-20 -30H-80L-90 -290L-130 -300Z", WHITE, 16); box(c, -50, -440, 100, 70, 10, RED, 11); text(c, "OOPS", 0, 70, 70, { fill: YELLOW }); }) }],
};
