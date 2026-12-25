import { INK, WHITE, RED, YELLOW, BLUE, TAU, rect, line, oval, shape, curve, poly, box, at, text, hash, clamp, ease, back } from "../../src/art.mjs";
import { sky, ground, hills, clouds, bits, glow, dark, arrow, streaks, speed, flash, sign } from "../../src/scenes.mjs";
import { volcano } from "../../src/beasts.mjs";
export const ambience = { street: "rumble", room: "rumble", bay: "rumble", chart: "rumble", road: "wind" };
const column = (c, x, y, h) => { rect(c, x - 34, y - h, 68, h, "#F7E6C8"); line(c, [[x - 34, y], [x - 34, y - h]], 13); line(c, [[x + 34, y], [x + 34, y - h]], 13); line(c, [[x, y - 10], [x, y - h + 10]], 7, "#D8BE92"); box(c, x - 56, y - h - 34, 112, 40, 6, "#F7E6C8", 13); box(c, x - 52, y - 24, 104, 34, 6, "#F7E6C8", 13); };
const house = (c, x, y, w, h, col) => { rect(c, x, y - h, w, h, col); c.lineWidth = 15; c.strokeStyle = INK; c.strokeRect(x, y - h, w, h); poly(c, [[x - 30, y - h], [x + w / 2, y - h - 110], [x + w + 30, y - h]], "#C4532E", 15); box(c, x + w * .34, y - 190, w * .32, 190, 4, "#6E3B22", 12); };
const stones = (c, e, n = 46, r = 11) => { bits(c, e, { n, vy: 900, vx: 90, r, col: "#CFC3B4", lw: 6, alpha: 1, sway: 0 }); };
export const sets = {
  street: (c, e) => { sky(c, e, "#F58A4B"); at(c, e.cx + 40, e.g - 60, 1.05, 0, () => volcano(c, e.T, { h: 520, w: 900, rock: "#8A4A3A" })); house(c, e.cx - 620, e.g, 330, 420, "#F2C879"); house(c, e.cx + 330, e.g, 360, 380, "#E9B262"); column(c, e.cx - 240, e.g, 330); column(c, e.cx + 270, e.g, 330); ground(c, e, "#D9A25F", { amp: 6 }); for (let i = 0; i < 12; i++) box(c, -60 + (i % 4) * 310 + (i % 8 > 3 ? 140 : 0), e.g + 40 + Math.floor(i / 4) * 170, 240, 110, 30, "#C98F4E", 0); },
  room: (c, e) => { sky(c, e, "#B5422E"); for (let i = 0; i < 4; i++) box(c, i * 300 - 20, e.g - 720, 240, 400, 8, i % 2 ? "#D8683F" : "#C9502F", 10, "#8E2F1F"); rect(c, -300, e.g - 250, e.W + 600, 40, "#F2C879"); ground(c, e, "#8C5A3A", { amp: 0 }); at(c, e.cx + 330, e.g, 1, 0, () => shape(c, "M-60 0C-110 -80 -90 -170 -34 -190V-240H34V-190C90 -170 110 -80 60 0Z", "#D98548", 14)); },
  bay: (c, e) => { sky(c, e, "#4B2D3E"); at(c, e.cx - 210, e.g - 80, .8, 0, () => volcano(c, e.T, { h: 560, w: 820, rock: "#5B3138" })); hills(c, e, "#6E3F3A", { y: e.g - 60, h: 60 }); for (let i = 0; i < 4; i++) at(c, e.cx + 60 + i * 135, e.g, .3, 0, () => house(c, 0, 0, 340, 330 + hash(i) * 200, i % 2 ? "#C98F5E" : "#B97B4C")); ground(c, e, "#7B4B3A", { amp: 10 }); },
  chart: (c, e) => { sky(c, e, "#6B2A2A"); glow(c, e.cx, e.g - 330, 800, "#FF7A1A", .4); },
  road: (c, e) => { sky(c, e, "#FFB45E"); oval(c, e.cx + 300, 560, 80, 80, YELLOW, 14); at(c, e.cx - 330, e.g - 110, .45, 0, () => volcano(c, e.T, { h: 520, w: 900, rock: "#8A4A3A" })); hills(c, e, "#A9B452", { y: e.g - 90, h: 90, drift: e.T * 90 }); ground(c, e, "#E0B26A", { amp: 6 }); for (let i = 0; i < 6; i++) { const x = ((i * 260 - e.T * 420) % 1560 + 1560) % 1560 - 240; oval(c, x, e.g + 90 + hash(i) * 260, 60, 16, "#C9964E", 0); } },
};
const pillowHead = (c, x, y, s) => at(c, x, y, s, 0, () => { shape(c, "M-260 -30C-300 -110 -200 -130 0 -124C200 -130 300 -110 260 -30C300 50 200 40 0 34C-200 40 -300 50 -260 -30Z", "#FFF3DC", 22); line(c, [[-60, -40], [60, -40]], 10, "#D8BE92"); for (const k of [-1, 1]) shape(c, `M${k * 236} 10C${k * 270} 130 ${k * 220} 280 ${k * 40} 360`, null, 16); });
const donkey = (c, t) => { const k = Math.sin(t * 13) * 40; for (const [x, p] of [[-120, 1], [-80, -1], [90, 1], [130, -1]]) { line(c, [[x, -140], [x + k * p, -4]], 40); line(c, [[x, -140], [x + k * p, -8]], 18, "#8D8A96"); } shape(c, "M-190 -200C-200 -270 160 -280 180 -240L250 -360C270 -400 340 -390 350 -340L400 -290C410 -250 350 -240 320 -260L230 -150C150 -110 -180 -100 -190 -200Z", "#A5A2AE", 17); poly(c, [[262, -370], [236, -480], [296, -384]], "#A5A2AE", 13); poly(c, [[302, -384], [310, -490], [340, -370]], "#A5A2AE", 13); oval(c, 316, -334, 15, 17, WHITE, 8); oval(c, 320, -332, 6, 7, INK, 0); line(c, [[-190, -210], [-250, -150 + k * .3]], 14); };
export const shots = {
  hook: [
    { set: "street", cam: { z: [1.15, 1], shake: 16, fade: 1.2 }, sfx: [{ n: "boom", v: .5 }], dave: { pose: "flail", face: "scream", wear: "laurel" } },
    { set: "bay", on: "79", cam: { z: [1, 1.08] }, sfx: "ding", front: (c, e) => sign(c, e.cx, e.g - 30, "79 AD", { size: 150, post: 120 }) },
    { set: "street", on: "mountain", cam: { z: [1, 1.5], y: 620, shake: 14 }, sfx: ["boom", "scream"], dave: { pose: "point", face: "shock", x: -250, wear: "laurel" } }],
  clock: [
    { set: "street", cam: { z: [1.08, 1] }, sfx: "pop", dave: { pose: "stand", face: "happy", wear: "laurel", say: "that's ages" } },
    { set: "chart", on: "trap", cam: { z: [1, 1.18], y: 480 }, sfx: ["thud"], dave: { s: .98, y: 400, pose: "stand", face: "worry", wear: "laurel" } }],
  stones: [
    { set: "street", sfx: ["tick", { n: "tick", at: .2 }, { n: "tick", at: .35 }, { n: "tick", at: .6 }], dave: { pose: "shrug", face: "worry", wear: "laurel", say: "ow. ow." }, front: (c, e) => stones(c, e) },
    { set: "road", on: "most", sfx: "up", dave: e => [-240, 40, 300].map((x, i) => ({ x, y: 10 + i * 8, s: .42, pose: "walk", face: i === 1 ? "worry" : "calm", seed: i, t: e.T + i * .3, tint: ["#F2CDA8", "#D9A074", "#E9B78B"][i], hold: i === 1 ? "suitcase" : null })) }],
  indoors: [
    { set: "room", sfx: "aha", dave: { pose: "proud", face: "smug", wear: "laurel" } },
    { set: "room", on: "home", sfx: ["pop", { n: "boing", on: "pillow" }], cam: { z: [1.12, 1] }, dave: { pose: "proud", face: "proud" }, front: (c, e) => { const k = back((e.t - (e.word("pillow") ?? .5)) / .2); if (k > 0) pillowHead(c, e.cx, e.g - 700 - (1 - k) * 200, .64); } }],
  real: [
    { set: "bay", cam: { z: [1.1, 1] }, sfx: "ding", dave: e => [-230, 60, 320].map((x, i) => ({ x, y: 30, s: .44, pose: "walk", face: "worry", seed: i, t: e.T + i * .4, tint: ["#D9A074", "#F2CDA8", "#E9B78B"][i] })), front: (c, e) => { [-230, 60, 320].forEach((x, i) => pillowHead(c, e.cx + x, e.g + 30 - 505 - Math.abs(Math.sin((e.T + i * .4) * 10.05 + 1.57)) * 10, .44)); stones(c, e, 24); } }],
  roof: [
    { set: "street", cam: { z: [1, 1.05] }, sfx: "squelch", dave: { pose: "sink", face: "panic", y: 10 }, front: (c, e) => { const h = 80 + 300 * ease(e.t / 2), p = []; for (let x = -300; x <= 1400; x += 110) p.push([x, e.g + 30 - h - Math.sin(x * .01) * 40]); curve(c, [...p, [1500, 2300], [-400, 2300]], "#B9AEA2", 16); for (let i = 0; i < 40; i++) oval(c, hash(i) * 1080, e.g + 70 - h + hash(i * 3) * 600, 18, 15, "#CFC3B4", 6); arrow(c, e.cx + 370, e.g + 30, e.cx + 370, e.g + 30 - h, RED); text(c, "3 M", e.cx + 370, e.g - h - 60, 100, { fill: YELLOW }); stones(c, e); } },
    { set: "room", on: "roofs", cam: { z: [1.1, 1], shake: 14 }, sfx: ["crack", { n: "boom", on: "falling" }], dave: { pose: "crouch", face: "scream" }, front: (c, e) => { const y = -60 + clamp((e.t - .5) / .4) ** 2 * 560; for (let i = 0; i < 6; i++) at(c, 90 + i * 180, y + hash(i) * 190, 1, (hash(i) - .5) * 1.6 * e.t, () => box(c, -120, -34, 240, 68, 8, i % 2 ? "#C4532E" : "#A8662F", 14)); pillowHead(c, e.cx, e.g - 620, .64); stones(c, e, 20); } }],
  killer: [
    { set: "bay", cam: { z: [1, 1.12] }, sfx: "hm", dave: { pose: "stand", face: "worry", x: 250, s: .5 } },
    { set: "bay", on: "cloud", cam: { z: [1.05, 1], shake: 12 }, sfx: ["roar", "boom"], back: (c, e) => { const x = -650 + e.t * 300; for (let i = 0; i < 26; i++) { const a = hash(i) * 6; oval(c, x + hash(i * 3) * 620 + Math.sin(e.T * 5 + a) * 24, e.g - hash(i * 7) * 520 + Math.cos(e.T * 6 + a) * 20, 110 + hash(i) * 60, 100 + hash(i) * 50, ["#5B4A52", "#77616A", "#FF7A1A"][i % 7 === 0 ? 2 : i % 2], 15); } }, dave: e => ({ pose: "fleearms", face: "scream", x: 330, s: .46 }) },
    { set: "chart", on: "two", cam: { z: [1.2, 1], mid: true }, sfx: ["whoosh", "thud"], back: (c, e) => { speed(c, e, "#FF9A4A", .35); text(c, "200+", e.cx, e.g - 330, 300, { fill: YELLOW }); text(c, "MILES AN HOUR", e.cx, e.g - 210, 110); } }],
  heat: [
    { set: "chart", cam: { z: [1.1, 1], mid: true }, sfx: "fire", back: (c, e) => { at(c, e.cx, e.g - 330, 1.5, 0, () => { box(c, -46, -300, 92, 420, 46, WHITE, 15); oval(c, 0, 130, 76, 76, RED, 15); const h = 330 * ease(e.t / .8); box(c, -20, 110 - h, 40, h + 10, 14, RED, 0); }); text(c, "250°C", e.cx + 270, e.g - 420, 120, { fill: YELLOW, max: 380 }); } },
    { set: "chart", on: "very", cam: { z: [1, 1.12], y: 480 }, sfx: "whimper", dave: { s: .9, y: 370, pose: "cheeks", face: "sad" }, front: (c, e) => pillowHead(c, e.cx, e.g + 370 - 1090 * .9, .92) }],
  answer: [
    { set: "road", cam: { z: [1.08, 1] }, sfx: "up", dave: { pose: "run", face: "worry", x: -60, say: "bye!" } },
    { set: "road", on: "everything", cam: { z: [1, 1.08] }, sfx: "slide", front: (c, e) => { for (let i = 0; i < 5; i++) at(c, e.cx - 330 + i * 165, e.g + 20 - Math.abs(Math.sin(e.t * 5 + i)) * 60 * Math.max(0, 1 - e.t), 1, 0, () => [0, 1, 2].includes(i % 3) && (i % 2 ? shape(c, "M-50 0C-90 -70 -70 -130 -26 -150V-190H26V-150C70 -130 90 -70 50 0Z", "#D98548", 13) : box(c, -70, -110, 140, 110, 12, "#B5651D", 14))); text(c, "LEAVE IT!", e.cx, e.g - 330, 170, { fill: YELLOW }); } },
    { set: "road", on: "accident", cam: { z: [1.1, 1] }, sfx: [{ n: "boing" }, { n: "tada", on: "donkey" }], back: (c, e) => at(c, e.cx - 20, e.g + 30, 1.05, 0, () => donkey(c, e.T)), dave: e => ({ pose: { ...sitPose(e.T) }, face: "proud", x: -50, y: -150 + Math.sin(e.T * 13) * 8, s: .52 }), front: (c, e) => pillowHead(c, e.cx - 50, e.g - 150 - 460 + Math.sin(e.T * 13) * 8, .52) }],
};
import { POSES } from "../../src/dave.mjs";
const sitPose = t => ({ ...POSES.sit(t), fl: [120, 60], fr: [170, 40] });
