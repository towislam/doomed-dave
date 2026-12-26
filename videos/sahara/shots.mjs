import { INK, WHITE, RED, YELLOW, BLUE, TAU, rect, line, oval, shape, curve, poly, box, at, text, hash, clamp, ease, back } from "../../src/art.mjs";
import { sky, rays, ground, hills, peaks, clouds, cloud, bits, glow, dark, arrow, streaks, speed, flash, bubbles } from "../../src/scenes.mjs";
import * as B from "../../src/beasts.mjs";
import { PROPS } from "../../src/props.mjs";
export const ambience = { dunes: "wind", rocks: "wind", grey: "wind", night: "night", storm: "storm", cave: "rumble", wadi: "wind", flood: "storm", oasis: "none", tent: "none", chart: "none", nightchart: "none", green: "none" };
const S = (t, f = 1, p = 0) => Math.sin(t * TAU * f + p);
const X = (e, v) => v * (e.tall ? .5 : 1);
export const D = (x, o) => e => ({ wear: "ring", ...o, x: X(e, x) + (o.dx?.(e) ?? 0), y: o.dy?.(e) ?? o.y ?? 0, rot: o.dr?.(e) ?? o.rot ?? 0 });
const all = (...f) => (c, e) => f.forEach(q => q(c, e));
const put = (x, y, s, fn, r = 0) => (c, e) => at(c, e.cx + X(e, x), e.g + y, s * (e.tall ? .8 : 1), typeof r === "function" ? r(e) : r, () => fn(c, e));
export const card = (big, small, col = YELLOW) => (c, e) => { const k = back(clamp(e.t / .25)); at(c, e.cx, e.g - 390, k, 0, () => { text(c, big, 0, 0, e.tall ? 170 : 230, { fill: col, max: e.W * .84 }); text(c, small, 0, 130, e.tall ? 74 : 92, { max: e.W * .84 }); }); };
// ---- things that belong to this story
const bucket = c => { shape(c, "M-46 -10C-46 -90 46 -90 46 -10", null, 12); poly(c, [[-54, -12], [54, -12], [40, 84], [-40, 84]], RED, 14); line(c, [[-54, -12], [54, -12]], 20); line(c, [[-46, 26], [46, 26]], 9, YELLOW); };
const hat = c => { poly(c, [[-54, 12], [54, 12], [40, -84], [-40, -84]], RED, 12); line(c, [[-54, 12], [54, 12]], 16); line(c, [[-46, -26], [46, -26]], 8, YELLOW); };
const towel = c => { box(c, -170, -26, 340, 52, 10, WHITE, 14); for (const x of [-120, -40, 40, 120]) line(c, [[x, -18], [x, 18]], 22, BLUE); };
const towelUp = c => { box(c, -90, -150, 180, 250, 10, WHITE, 13); for (const y of [-110, -50, 10, 64]) line(c, [[-78, y], [78, y]], 22, BLUE); };
const shoe = c => { shape(c, "M-70 20C-80 -30 -30 -40 0 -24C40 -14 80 -10 84 20Z", "#35A7F2", 13); shape(c, "M-20 -26C0 -60 40 -44 44 -14", null, 12, RED); };
const bottle = (c, full = 1) => { box(c, -22, -178, 44, 34, 8, BLUE, 12); shape(c, "M-30 -144H30C58 -110 56 -90 56 -60V70C56 90 -56 90 -56 70V-60C-56 -90 -58 -110 -30 -144Z", "#DDF4FF", 14); if (full) shape(c, "M-46 -50H46V66C46 78 -46 78 -46 66Z", "#4FB8EE", 0); };
const castle = c => { for (const x of [-120, 120]) { box(c, x - 52, -190, 104, 200, 6, "#E3A84F", 15); poly(c, [[x - 58, -190], [x - 58, -230], [x - 24, -230], [x - 24, -208], [x + 24, -208], [x + 24, -230], [x + 58, -230], [x + 58, -190]], "#E3A84F", 13); } box(c, -96, -130, 192, 140, 6, "#EDB962", 15); shape(c, "M-34 8V-50C-34 -86 34 -86 34 -50V8Z", "#7A4E1E", 12); line(c, [[0, -130], [0, -290]], 13); poly(c, [[0, -290], [84, -262], [0, -232]], RED, 11); };
const moat = c => { oval(c, 0, 20, 290, 56, "#4FB8EE", 15); oval(c, 0, 8, 200, 34, "#E8B45C", 13); };
const lostBucket = put(330, 30, .9, bucket, .9);
const prints = (n, x0, dx, y0 = 70, dy = 0) => (c, e) => { for (let i = 0; i < n; i++) { const x = e.cx + X(e, x0 + i * dx), y = e.g + y0 + i * dy + (i % 2 ? 26 : 0); oval(c, x, y, 26, 11, "#A9702A", 0); oval(c, x + 30, y - 3, 9, 7, "#A9702A", 0); } };
const sun = (c, x, y, r) => { for (let i = 0; i < 12; i++) at(c, x, y, 1, i * TAU / 12, () => poly(c, [[r + 26, -20], [r + 80, 0], [r + 26, 20]], YELLOW, 11)); oval(c, x, y, r, r, YELLOW, 15); };
const palm = (c, e, s = 1) => { const k = S(e.T, .3) * 12; shape(c, `M-34 20C-20 -200 -10 -360 ${60 + k} -520L${100 + k} -510C50 -340 44 -180 44 20Z`, "#A8703F", 17); for (let i = 1; i < 7; i++) line(c, [[-26 + i * 7, -i * 74], [40 + i * 4, -i * 74 - 10]], 9, "#6B4326"); for (const [a, b, q] of [[-330, 90, -70], [-300, -80, -170], [-90, -210, -220], [160, -200, -210], [330, -60, -160], [320, 110, -60]]) shape(c, `M${80 + k} -520C${80 + a * .4} ${-520 + q} ${80 + a * .8} ${-560 + b} ${80 + a} ${-500 + b}C${80 + a * .6} ${-500 + b * .5} ${80 + a * .3} -480 ${80 + k} -520Z`, "#3E9E4A", 14); for (const [x, y] of [[40, -480], [76, -456], [112, -478], [64, -430], [100, -432]]) oval(c, x + k, y, 20, 26, "#8A3E1C", 10); };
export const bigCamel = (c, t, o) => camel(c, t, o);
const camel = (c, t, { move = 1, tongue = 0, sly = 0 } = {}) => { const b = S(t, 1.4) * 8 * move, fur = "#D59A52", dk = "#A8703A";
  for (const [x, p] of [[-130, 2], [120, 5]]) { const k = S(t, 1.8, p) * 70 * move; line(c, [[x, -260], [x + k * .4, -130], [x + k, -14]], 56); line(c, [[x, -260], [x + k * .4, -130], [x + k, -14]], 28, dk); }
  line(c, [[-250, -330], [-300, -220 + b]], 26); shape(c, `M-260 ${-300 + b}C-280 -400 -150 -400 -100 ${-420 + b}C-70 -560 60 -560 90 ${-420 + b}C160 -400 210 -380 260 ${-400 + b}C330 -420 350 -540 370 ${-600 + b}L460 ${-580 + b}C450 -440 400 -300 260 ${-260 + b}C100 -200 -230 -200 -260 ${-300 + b}Z`, fur, 19);
  for (const [x, p] of [[-190, 0], [180, 3.4]]) { const k = S(t, 1.8, p) * 70 * move; line(c, [[x, -260], [x + k * .4, -130], [x + k, -14]], 58); line(c, [[x, -260], [x + k * .4, -130], [x + k, -14]], 30, fur); oval(c, x + k + 8, -8, 40, 18, dk, 12); }
  at(c, 420, -610 + b, 1, S(t, .7) * .04, () => { poly(c, [[-60, -50], [-84, -104], [-24, -72]], fur, 14); shape(c, "M-80 10C-90 -70 0 -100 60 -70C130 -60 210 -40 206 10C204 60 120 74 60 60C0 80 -70 70 -80 10Z", fur, 18); shape(c, "M100 34C140 44 180 40 200 26", null, 12); for (const x of [170, 190]) line(c, [[x, -22], [x + 8, -10]], 10); if (tongue) shape(c, "M130 42C130 110 180 110 174 40Z", "#F2707A", 12); oval(c, 20, -34, 30, 28, WHITE, 13); oval(c, 30, -28, 11, 12, INK, 0); rect(c, -12, -64, 64, sly ? 32 : 18, fur); line(c, [[-14, sly ? -34 : -48], [54, sly ? -34 : -48]], 14); for (const x of [30, 46, 60]) line(c, [[x, sly ? -34 : -48], [x + 16, (sly ? -34 : -48) + 14]], 8); shape(c, "M-50 -84C-30 -124 20 -124 40 -84Z", dk, 13); }); };
export const camelAt = (x, s, o = {}) => (c, e) => at(c, e.cx + (e.tall ? s < .6 ? X(e, x) : o.flip ? 340 : X(e, x) - 60 : X(e, x)) + (o.dx?.(e) ?? 0), e.g + 24 + (o.y ?? 0), e.tall ? s < .6 ? s : o.flip ? .6 : Math.min(s, .95) * .8 : s, 0, () => { if (o.flip) c.scale(-1, 1); camel(c, e.T, o.o); });
const fennec = (c, t) => { const k = S(t, .8) * .08; shape(c, `M-90 -40C-190 -30 -230 -110 -190 ${-150 + k * 60}C-170 -110 -130 -100 -80 -100Z`, "#F1CE92", 15); shape(c, "M-110 0C-130 -120 -40 -160 30 -140C90 -130 90 -40 80 0Z", "#F1CE92", 17); for (const x of [-60, 0, 50]) line(c, [[x, -10], [x, 8]], 22); for (const q of [-1, 1]) at(c, 50 + q * 60, -230, 1, q * (.35 + k), () => { shape(c, "M-46 20C-80 -110 -20 -200 0 -230C20 -200 80 -110 46 20Z", "#F1CE92", 16); shape(c, "M-20 0C-36 -90 -8 -140 0 -160C8 -140 36 -90 20 0Z", "#F7A9A0", 0); }); shape(c, "M-50 -190C-40 -260 140 -260 150 -190C140 -130 90 -100 50 -92C10 -100 -40 -130 -50 -190Z", "#F8DFB2", 17); for (const x of [10, 90]) { oval(c, x, -190, 20, 24, INK, 0); oval(c, x + 6, -198, 7, 8, WHITE, 0); } oval(c, 50, -112, 18, 13, INK, 0); };
const scorpion = (c, t, glowing) => { const f = glowing ? "#36F2C8" : "#D9A93A", k = S(t, .9) * 14; if (glowing) glow(c, 0, -70, 330, "#36F2C8", .4); for (const q of [-1, 1]) for (let i = 0; i < 4; i++) line(c, [[-50 + i * 34, -40], [-90 + i * 60 + q * 8, -78 - q * 10], [-110 + i * 72, 4 + q * 6]], 13); for (const q of [0, 1]) { line(c, [[90, -50 + q * 20], [160, -90 + q * 70], [210, -80 + q * 40 + k * .4]], 24); line(c, [[90, -50 + q * 20], [160, -90 + q * 70], [210, -80 + q * 40 + k * .4]], 8, f); shape(c, `M200 ${-80 + q * 40}C220 ${-130 + q * 40} 290 ${-120 + q * 40} 290 ${-90 + q * 40}L250 ${-86 + q * 40}L284 ${-62 + q * 40}C260 ${-44 + q * 40} 210 ${-50 + q * 40} 200 ${-80 + q * 40}Z`, f, 13); } const T = [[-110, -60], [-180, -100], [-220, -170], [-200, -250], [-130, -290 + k], [-60, -270 + k]]; T.forEach(([x, y], i) => oval(c, x, y, 38 - i * 2, 34 - i * 2, f, 14)); shape(c, `M-40 ${-290 + k}C0 ${-300 + k} 20 ${-260 + k} 30 ${-226 + k}C0 ${-240 + k} -30 ${-244 + k} -46 ${-250 + k}Z`, INK, 8); oval(c, 0, -56, 124, 48, f, 17); for (const x of [-50, -10, 30]) line(c, [[x, -94], [x - 6, -20]], 9); for (const x of [84, 104]) oval(c, x, -66, 8, 9, INK, 0); };
const viper = (c, t, { open = 0 } = {}) => { const p = []; for (let i = 0; i <= 20; i++) p.push([-300 + i * 22, -30 + S(t, .7, i * .7) * 20]); curve(c, p, null, 78, INK, false); curve(c, p, null, 50, "#D8A55A", false); for (let i = 2; i < 19; i += 3) oval(c, p[i][0], p[i][1], 20, 14, "#9A6528", 0); at(c, p.at(-1)[0] + 40, p.at(-1)[1] - 30, 1, -.1, () => { if (open) { poly(c, [[-10, 20], [110, 90], [20, 70]], "#D8A55A", 13); for (const x of [70, 96]) poly(c, [[x, 8], [x + 16, 8], [x + 8, 50]], WHITE, 7); } else if (S(t, 2) > 0) line(c, [[100, 6], [150, 0]], 8, RED); shape(c, "M-70 10C-70 -60 20 -80 90 -36C130 -10 110 24 60 26C0 40 -60 50 -70 10Z", "#D8A55A", 16); for (const x of [-6, 44]) poly(c, [[x - 12, -52], [x + 6, -112], [x + 16, -48]], "#F1D9A8", 10); oval(c, 34, -26, 16, 15, YELLOW, 10); line(c, [[34, -36], [34, -16]], 7); }); };
const whale = (c, t) => { const k = S(t, .8) * 12, w = "#FFF3DC"; shape(c, `M-420 0C-300 -40 -100 -60 40 -60C160 -160 420 -120 470 -20C420 10 300 40 180 44C40 60 -200 40 -420 0Z`, "#C98F4A", 0); curve(c, [[-430, k], [-260, -20], [-60, -30], [120, -20]], null, 44, INK, false); curve(c, [[-430, k], [-260, -20], [-60, -30], [120, -20]], null, 22, w, false); for (let i = 0; i < 8; i++) shape(c, `M${-250 + i * 42} -24C${-270 + i * 42} 40 ${-250 + i * 42} 90 ${-220 + i * 42} ${110}`, null, 17, w); shape(c, "M110 -50C200 -140 360 -80 500 -10L470 10L300 4L460 34C340 70 160 70 110 20Z", w, 17); for (let i = 0; i < 6; i++) poly(c, [[320 + i * 26, 2], [340 + i * 26, 4], [328 + i * 26, 26]], WHITE, 6); oval(c, 210, -30, 28, 24, INK, 0); };
const legs = c => { line(c, [[-290, 10], [-250, 90], [-310, 150], [-240, 176]], 34); line(c, [[-290, 10], [-250, 90], [-310, 150], [-240, 176]], 14, "#FFF3DC"); for (const x of [-270, -246, -222]) line(c, [[x, 172], [x + 14, 196]], 13); };
const dust = (c, e, x, col = "#C77F3A") => { for (let r = 0; r < 10; r++) for (let i = 0; i < 9; i++) { const y = e.g + 60 - i * 118, q = x + r * 190 + Math.sin(e.T * 2 + i * 1.7 + r) * 34; oval(c, q, y, 170, 130, [col, "#B36A2B", "#9A5722"][Math.min(r, 2)], 15); } };
const hippo = (c, t) => { shape(c, "M-210 0C-240 -150 -100 -190 40 -170C70 -240 210 -240 250 -150C290 -70 230 -30 150 -30C140 10 110 0 100 0Z", "#8C7F95", 18); oval(c, 80, -210, 24, 26, "#8C7F95", 13); for (const x of [214, 246]) oval(c, x, -150, 9, 11, INK, 0); oval(c, 130, -174, 20, 20, WHITE, 11); oval(c, 136, -172, 8, 9, INK, 0); line(c, [[160, -76], [262, -100]], 12); };
const swimmer = (c, x, y, r, s = 1, col = "#7A2E1C") => at(c, x, y, s, r, () => { oval(c, 90, -14, 24, 21, col, 0); line(c, [[66, -6], [-30, 0]], 26, col); line(c, [[50, -4], [100, 50], [140, 40]], 14, col); line(c, [[40, -4], [70, -60], [120, -66]], 14, col); line(c, [[-30, 0], [-80, -30], [-130, -4]], 15, col); line(c, [[-30, 2], [-80, 34], [-130, 40]], 15, col); });
const swimmers = (c, e) => at(c, e.cx, e.g - 470, e.tall ? .62 : 1, 0, () => { for (const [x, y, r, s] of [[-520, -120, -.1, 1.1], [-190, -210, .12, 1], [160, -110, -.16, 1.15], [480, -220, .1, 1], [-360, 90, .1, 1], [0, 80, -.06, 1.2], [390, 90, .14, 1.05]]) swimmer(c, x + Math.sin(e.T * 1.6 + x) * 5, y, r, s); });
// a folded cloth veil: drawn as an own layer on top of the person, so the shared wardrobe stays as it is
const robe = (c, x, y, s, f = 1, col = "#2B4FA8", t = 0, glass = 1) => at(c, x, y, [s * f, s], 0, () => { shape(c, "M-150 0C-150 -230 -100 -400 0 -410C110 -400 160 -220 170 0Z", col, 20); line(c, [[0, -390], [10, -20]], 11, "#1D3777"); line(c, [[70, -300], [190, -240 + S(t, .5) * 8]], 58); line(c, [[70, -300], [190, -240 + S(t, .5) * 8]], 34, col); oval(c, 206, -244 + S(t, .5) * 8, 24, 24, "#B87B4E", 13); if (glass) { poly(c, [[196, -330 + S(t, .5) * 8], [246, -330 + S(t, .5) * 8], [240, -262 + S(t, .5) * 8], [204, -262 + S(t, .5) * 8]], "#E8C15A", 10); } oval(c, 0, -500, 128, 124, "#B87B4E", 18); shape(c, "M-140 -510C-160 -680 150 -690 146 -510C60 -560 -60 -560 -140 -510Z", col, 18); shape(c, "M-126 -470C-60 -440 70 -440 130 -470C140 -380 60 -350 0 -350C-70 -350 -136 -380 -126 -470Z", col, 18); shape(c, "M-120 -600C-40 -640 60 -630 130 -570", null, 11, "#1D3777"); for (const q of [-34, 50]) { oval(c, q, -508, 20, 21, WHITE, 11); oval(c, q + 6, -506, 8, 9, INK, 0); line(c, [[q - 24, -540], [q + 22, -542]], 11); } });
const host = (x, s, f, col, o = {}) => (c, e) => robe(c, e.cx + X(e, x), e.g + 40 + (o.y ?? 0), s * (e.tall ? .8 : 1), f, col, e.T + x, o.glass ?? 1);
const teapot = put(0, -40, 1, (c, e) => { shape(c, "M-80 0C-110 -90 -50 -130 0 -130C50 -130 110 -90 80 0Z", "#C9D3DD", 15); shape(c, "M-80 -50C-130 -60 -130 -120 -170 -130", null, 22); shape(c, "M76 -96C140 -100 130 -20 74 -26", null, 14); poly(c, [[-30, -130], [0, -176], [30, -130]], "#C9D3DD", 13); for (let i = 0; i < 3; i++) { const u = (e.T * .6 + i / 3) % 1; c.globalAlpha = .7 * (1 - u); oval(c, -170 + Math.sin(e.T * 2 + i) * 14, -160 - u * 170, 14 + u * 22, 14 + u * 20, WHITE, 0); c.globalAlpha = 1; } });
const teaGlass = (c, x, y, s = 1) => at(c, x, y, s, 0, () => { poly(c, [[-34, -80], [34, -80], [26, 0], [-26, 0]], "#DDF4FF", 12); poly(c, [[-28, -56], [28, -56], [23, -6], [-23, -6]], "#C98A2B", 0); });
const gliding = (e, w, d = .5) => ease((e.t - (e.word(w) ?? 1)) / d);
// ---- places
const dune = (c, e, a, b, d) => { hills(c, e, b, { y: e.g - 90, h: 210, step: 520, seed: 4 }); hills(c, e, d, { y: e.g - 50, h: 90, step: 640, seed: 9 }); ground(c, e, a, { amp: 16, step: 380 }); for (let i = 0; i < 12; i++) { const x = hash(i * 3) * (e.W + 200) - 100, y = e.g + 50 + hash(i * 5) * (e.H - e.g - 40); shape(c, `M${x} ${y}q40 -18 80 0t80 0`, null, 8, d); } };
export const sets = {
  dunes: (c, e) => { sky(c, e, "#6CC7EE"); sun(c, e.cx + X(e, 640), 190, 80); dune(c, e, "#F4C262", "#E09B3D", "#EBAE4E"); streaks(c, e, { n: 7, vx: 700, len: 120, lw: 6, alpha: .45, col: "#FFE9B8" }); },
  rocks: (c, e) => { sky(c, e, "#F7C77A"); peaks(c, e, "#B5633A", { y: e.g - 20, h: 330, seed: 6, step: 380 }); ground(c, e, "#C98351", { amp: 10 }); for (let i = 0; i < 26; i++) { const x = hash(i) * (e.W + 200) - 100, y = e.g + 20 + hash(i * 3) * (e.H - e.g), k = 14 + hash(i * 7) * 30; shape(c, `M${x - k} ${y}L${x - k * .6} ${y - k}L${x + k * .5} ${y - k * .9}L${x + k} ${y}Z`, i % 2 ? "#9C5B3A" : "#DDA06C", 10); } },
  grey: (c, e) => { sky(c, e, "#B9C3CC"); clouds(c, e, "#E3E8EC", { n: 9, y: 90, spread: 220, speed: 50, s: 1.5 }); dune(c, e, "#D9BC86", "#B79763", "#C8A872"); },
  night: (c, e) => { sky(c, e, "#1A1B4B"); for (let i = 0; i < 80; i++) { const k = 3 + hash(i * 3) * 5 + Math.sin(e.T * 3 + i) * 1.4; oval(c, hash(i) * (e.W + 300) - 150, hash(i * 7) * e.g * .75 - 40, k, k, "#FFF6D8", 0); } shape(c, `M${e.cx + X(e, 600)} 110A90 90 0 1 0 ${e.cx + X(e, 680)} 250A76 76 0 0 1 ${e.cx + X(e, 600)} 110Z`, "#FFF3C4", 13); dune(c, e, "#5A5AA0", "#33347A", "#46478E"); },
  storm: (c, e) => { sky(c, e, "#B8672B"); for (let i = 0; i < 14; i++) oval(c, ((hash(i) * 2600 + e.T * 700) % 2600) - 300, hash(i * 3) * e.H, 260, 90, i % 2 ? "#A65A22" : "#C97B38", 0); ground(c, e, "#8E4C1C", { amp: 14 }); streaks(c, e, { n: 46, vx: 2600, vy: 160, len: 190, lw: 9, col: "#F0B56A", alpha: .75 }); },
  cave: (c, e) => { sky(c, e, "#C9824F"); for (let i = 0; i < 24; i++) { const x = hash(i) * (e.W + 300) - 150, y = hash(i * 7) * e.g; shape(c, `M${x} ${y}q50 30 120 6`, null, 10, "#AF6A3B"); } shape(c, `M-300 -300V260C100 120 300 230 ${e.cx} 120C${e.W - 300} 40 ${e.W} 210 ${e.W + 300} 160V-300Z`, "#7C4322", 17); ground(c, e, "#8E5630", { amp: 8 }); glow(c, e.cx, e.g - 420, 640, "#FFD9A0", .28); },
  wadi: (c, e) => { sky(c, e, "#8B98A8"); clouds(c, e, "#6E7A8A", { n: 9, y: 70, spread: 160, speed: 60, s: 1.7 }); for (const q of [-1, 1]) poly(c, [[e.cx + q * X(e, 520), e.g + 10], [e.cx + q * X(e, 620), e.g - 380], [e.cx + q * X(e, 860), e.g - 520], [e.cx + q * 2000, e.g - 520], [e.cx + q * 2000, e.g + 10]], "#B8673C", 17); ground(c, e, "#DDAE72", { amp: 4 }); streaks(c, e, { n: 26, vx: 160, vy: 1700, len: 90, lw: 8, col: "#BFE6F5" }); },
  flood: (c, e) => { sky(c, e, "#7F8C9C"); clouds(c, e, "#667282", { n: 8, y: 60, spread: 140, s: 1.7 }); peaks(c, e, "#A85C36", { y: e.g - 60, h: 330, seed: 8, step: 420 }); ground(c, e, "#A9713D", { y: e.g - 90 + S(e.T, .8) * 12, amp: 34, seed: Math.floor(e.T * 5) % 3 }); for (let i = 0; i < 16; i++) { const x = ((hash(i) * 2600 + e.T * 900) % 2600) - 300, y = e.g - 50 + hash(i * 5) * 320; shape(c, `M${x} ${y}c30 -34 70 -34 100 0c30 34 70 34 100 0`, null, 12, "#E3BD8C"); } for (let i = 0; i < 5; i++) { const x = ((i * 560 + e.T * 760) % 2700) - 300; line(c, [[x, e.g + 20], [x + 150, e.g - 16]], 34); line(c, [[x, e.g + 20], [x + 150, e.g - 16]], 14, "#8A5A35"); } streaks(c, e, { n: 20, vx: 300, vy: 1700, len: 90, lw: 7, col: "#DDEFF7" }); },
  oasis: (c, e) => { sky(c, e, "#8FDDF0"); sun(c, e.cx + X(e, 640), 180, 66); hills(c, e, "#EBB254", { y: e.g - 90, h: 150, step: 560, seed: 5 }); ground(c, e, "#7CC25A", { amp: 10 }); for (const [x, s] of [[-760, 1], [800, .9], [-520, .62]]) at(c, e.cx + X(e, x), e.g + 6, s, 0, () => palm(c, e)); oval(c, e.cx + X(e, 330), e.g + 110, X(e, 520), 78, "#35B6E8", 16); for (let i = 0; i < 4; i++) { const x = e.cx + X(e, 60 + i * 150) + S(e.T, .3, i) * 14; line(c, [[x, e.g + 96 + (i % 2) * 34], [x + 70, e.g + 96 + (i % 2) * 34]], 9, "#C9F1FF"); } },
  tent: (c, e) => { sky(c, e, "#F39A5B"); oval(c, e.cx + X(e, 520), e.g - 110, 150, 150, "#FFE08A", 0); hills(c, e, "#C96F3C", { y: e.g - 70, h: 130, step: 560, seed: 5 }); at(c, e.cx + X(e, -160), e.g + 10, e.tall ? .7 : 1, 0, () => { poly(c, [[-760, 0], [-620, -430], [-40, -570], [560, -430], [720, 0]], "#8E3B2E", 19); poly(c, [[-520, 0], [-440, -330], [-40, -440], [380, -330], [480, 0]], "#5A2420", 15); for (const x of [-560, 500]) line(c, [[x, 0], [x, -400]], 22); for (let i = 0; i < 9; i++) poly(c, [[-600 + i * 134, -424 - (i < 5 ? i * 30 : (8 - i) * 30)], [-540 + i * 134, -430 - (i < 5 ? i * 30 : (8 - i) * 30)], [-570 + i * 134, -370 - (i < 5 ? i * 30 : (8 - i) * 30)]], YELLOW, 8); }); ground(c, e, "#E0A458", { amp: 8 }); box(c, e.cx - X(e, 720), e.g + 34, X(e, 1440), 60, 14, "#B5322B", 14); for (let i = 0; i < 9; i++) poly(c, [[e.cx - X(e, 680) + X(e, i * 160), e.g + 64], [e.cx - X(e, 640) + X(e, i * 160), e.g + 44], [e.cx - X(e, 600) + X(e, i * 160), e.g + 64], [e.cx - X(e, 640) + X(e, i * 160), e.g + 84]], YELLOW, 6); },
  chart: (c, e) => { sky(c, e, "#0E8C8C"); rays(c, e, e.cx, e.g - 380, "#12A09E", 16); },
  nightchart: (c, e) => { sky(c, e, "#3B2A78"); rays(c, e, e.cx, e.g - 380, "#46338C", 16); },
  green: (c, e) => { sky(c, e, "#9BE3F2"); clouds(c, e, WHITE, { n: 4, y: 110 }); hills(c, e, "#5DAE4C", { y: e.g - 90, h: 120, step: 460 }); ground(c, e, "#7CCB5E", { amp: 10 }); oval(c, e.cx + X(e, 120), e.g + 60, X(e, 720), 96, "#35B6E8", 16); for (const x of [-740, 760, -560]) at(c, e.cx + X(e, x), e.g, .8, 0, () => { line(c, [[0, 0], [0, -240]], 44); line(c, [[0, 0], [0, -240]], 20, "#8A5A35"); shape(c, "M-200 -230C-240 -330 -90 -400 0 -380C90 -400 240 -330 200 -230Z", "#3E9E4A", 16); }); },
};
const africa = (c, e, fn) => at(c, e.cx + X(e, 100), e.g - 400, e.tall ? .8 : 1.08, 0, () => { shape(c, "M-250 -200C-160 -300 -60 -320 60 -300C140 -290 210 -280 240 -200C270 -130 320 -90 360 -50C330 10 280 60 240 110C240 200 180 260 140 330C110 390 40 390 20 330C10 250 -30 190 -20 110C-40 60 -100 50 -190 50C-290 20 -320 -90 -250 -200Z", "#7CC25A", 20); shape(c, "M-250 -200C-160 -300 -60 -320 60 -300C140 -290 210 -280 240 -200C250 -170 262 -150 280 -128C160 -90 -100 -80 -296 -90C-296 -130 -280 -170 -250 -200Z", "#F4C262", 16); fn?.(); });
const walkLine = (c, pts, col, k) => { const n = Math.max(2, Math.ceil(pts.length * clamp(k))); curve(c, pts.slice(0, n), null, 40, INK, false); curve(c, pts.slice(0, n), null, 20, col, false); };
const loop = Array.from({ length: 40 }, (_, i) => [-330 + i * 14 + Math.cos(i * .42) * 130, 30 + Math.sin(i * .42) * 130]);
const uv = put(300, 20, 1.15, (c, e) => scorpion(c, e.T, 1));
export const shots = {
  h1: [
    { set: "dunes", cam: { z: [1.5, 1], shake: 5 }, sfx: [{ n: "whoosh", v: .7 }], dave: D(0, { pose: "flail", face: "panic" }), front: (c, e) => bits(c, e, { n: 26, vx: 700, vy: 60, r: 8, col: "#FFE3A0" }) },
    { set: "dunes", on: "and", sfx: { n: "squelch", on: "melted" }, cam: { z: [1.05, 1.2] }, dave: D(-240, { pose: "offer", face: "shock" }), front: put(70, -210, 1.7, (c, e) => { const k = clamp(e.t / 1.3); shape(c, `M-36 -110H36V${-20 + k * 60}C36 ${20 + k * 110} 8 ${k * 80} 2 ${10 + k * 160}C-8 ${20 + k * 60} -36 ${10 + k * 130} -36 ${-10 + k * 40}Z`, INK, 12); box(c, -25, -98, 50, 66, 4, "#8FE0FF", 0); }) }],
  h2: [
    { set: "chart", sfx: "ding", front: card("7 DAYS", "IN THE SAHARA") },
    { set: "dunes", on: "no", sfx: "pop", dave: D(-160, { pose: "shrug", face: "worry" }), front: prints(5, 60, 120) },
    { set: "dunes", on: "and", sfx: "fail", cam: { z: [1.1, 1.3] }, dave: D(-260, { pose: "cheeks", face: "shock" }), front: (c, e) => { c.globalAlpha = .5 + .2 * S(e.T, 1); at(c, e.cx + X(e, 330), e.g, e.tall ? .7 : 1, 0, () => { box(c, -250, -300, 470, 260, 30, "#FF9EC4", 18); box(c, -40, -240, 200, 120, 12, "#BFEFFF", 13); for (const x of [-150, 120]) oval(c, x, -34, 50, 50, INK, 14); at(c, -140, -300, 1.7, 0, () => PROPS.icecream(c)); }); c.globalAlpha = 1; } }],
  h3: [
    { set: "rocks", sfx: "hm", dave: D(-240, { pose: "think", face: "calm" }), front: put(240, 20, 1.7, c => bottle(c, 0)) },
    { set: "chart", on: "three", sfx: "boom", front: card("ABOUT 3 DAYS", "WITHOUT WATER", RED) },
    { set: "dunes", on: "in", nth: 1, sfx: "whimper", cam: { z: [1.2, 1.3] }, dave: D(0, { pose: "crouch", face: "tired" }) }],
  h4: [
    { set: "dunes", sfx: "up", dave: D(0, { pose: "march", face: "proud", wear: ["ring", "sunglasses"] }) },
    { set: "dunes", on: "packed", sfx: "tada", cam: { z: [1.25, 1.1] }, dave: D(0, { pose: "proud", face: "smug", wear: ["ring", "sunglasses"] }), front: put(-300, -20, 1.2, bucket) }],
  h5: [
    { set: "chart", sfx: "pop", front: (c, e) => { const k = [0, e.word("one") ?? 0, e.word("little") ?? 1, e.word("towel") ?? 2]; at(c, e.cx + X(e, -520), e.g - 360, (e.tall ? .7 : 1.1) * back(clamp(e.t / .2)), S(e.T, .4) * .06, () => { oval(c, 0, 0, 190, 190, YELLOW, 22); for (let i = 0; i < 6; i++) at(c, 0, 0, 1, i * TAU / 6, () => line(c, [[122, 0], [168, 0]], 34, RED)); oval(c, 0, 0, 90, 90, "#0E8C8C", 20); }); if (e.t > k[2]) at(c, e.cx, e.g - 390, (e.tall ? 1.4 : 2.2) * back(clamp((e.t - k[2]) / .2)), 0, () => bucket(c)); if (e.t > k[3]) at(c, e.cx + X(e, 520), e.g - 320, (e.tall ? 1.1 : 1.7) * back(clamp((e.t - k[3]) / .2)), .06, () => towelUp(c)); } },
    { set: "dunes", on: "save", sfx: "ding", dave: D(-260, { pose: "point", face: "smug", wear: ["ring", "sunglasses"] }), front: put(210, 60, 1.3, towel) }],
  a1: [{ set: "dunes", sfx: "aha", cam: { z: [1.3, 1.1] }, dave: D(0, { pose: "up", face: "proud", wear: ["ring", "sunglasses"], say: "to the sea!" }) }],
  a2: [
    { set: "dunes", sfx: "fail", dave: D(0, { pose: "stand", face: "worry" }), cam: { z: [1.1, 1] } },
    { set: "chart", on: "the", sfx: "slide", front: (c, e) => { africa(c, e, () => { text(c, "SAHARA", 0, -160, 86, { max: 420 }); }); }, focus: e => [X(e, 100), -540], near: [1.2, 1.3] },
    { set: "chart", on: "it's", sfx: "pop", front: (c, e) => { africa(c, e, () => { at(c, -20, -130, 1, 0, () => { oval(c, 0, 0, 30, 30, RED, 13); text(c, "DAVE", 0, -46, 66); }); }); arrow(c, e.cx + X(e, 60), e.g - 540, e.cx + X(e, -330), e.g - 560, BLUE); text(c, "SEA", e.cx + X(e, -500), e.g - 530, e.tall ? 70 : 110, { fill: "#8FE0FF" }); } }],
  a3: [
    { set: "rocks", sfx: "hm", dave: D(0, { pose: "shrug", face: "sad" }) },
    { set: "chart", on: "dunes", sfx: "ding", front: (c, e) => { for (let i = 0; i < 10; i++) { const x = e.cx + X(e, -560 + (i % 5) * 280), y = e.g - 480 + Math.floor(i / 5) * 270; box(c, x - X(e, 120), y - 110, X(e, 240), 220, 22, i ? "#A8623E" : "#F4C262", 16); if (i) at(c, x, y + 40, e.tall ? .9 : 1.4, 0, () => PROPS.rock(c)); else shape(c, `M${x - X(e, 90)} ${y + 70}q${X(e, 60)} -150 ${X(e, 180)} 0`, "#E09B3D", 12); } } },
    { set: "rocks", on: "a", sfx: "thud", cam: { z: [1.1, 1.2] }, dave: D(-200, { pose: "hold", hold: "rock", face: "sad" }) }],
  a4: [
    { set: "dunes", sfx: "tada", dave: D(0, { pose: "fleearms", face: "happy", dx: e => -300 + e.t * 260 }) },
    { set: "chart", on: "in", sfx: "boom", front: card("80 DEGREES", "HOT SAND", RED) },
    { set: "dunes", on: "dave", nth: 2, sfx: "pop", cam: { z: [1.1, 1.25] }, dave: D(-60, { pose: "proud", face: "happy" }), front: all(put(210, -20, 1.3, shoe), put(390, 0, 1.3, shoe)) }],
  a5: [{ set: "dunes", sfx: ["yelp", { n: "scream", v: .6, at: .3 }], cam: { z: [1.1, 1.2], shake: 9 }, dave: D(0, { pose: "run", face: "scream", dy: e => -Math.abs(Math.sin(e.t * 11)) * 130, dx: e => Math.sin(e.t * 9) * 60 }), front: (c, e) => { for (let i = 0; i < 5; i++) { const u = (e.T * 1.2 + i / 5) % 1; c.globalAlpha = 1 - u; oval(c, e.cx + (hash(i) - .5) * 360, e.g - u * 220, 20 + u * 30, 20 + u * 26, WHITE, 0); c.globalAlpha = 1; } } }],
  a6: [
    { set: "rocks", sfx: "whimper", cam: { z: [1.3, 1.45], y: 560 }, dave: D(0, { pose: "stand", face: "panic" }), front: (c, e) => { for (let i = 0; i < 9; i++) { const u = (e.T * 1.1 + hash(i)) % 1; oval(c, e.cx + (hash(i * 3) - .5) * 330, e.g - 560 + u * 420, 12, 18, BLUE, 8); } } },
    { set: "chart", on: "an", sfx: "slide", front: (c, e) => { for (let i = 0; i < 4; i++) at(c, e.cx + X(e, -480 + i * 320), e.g - 310, (e.tall ? 1.1 : 1.7) * back(clamp((e.t - i * .2) / .2)), 0, () => { c.globalAlpha = i > 1 ? .55 : 1; bottle(c); c.globalAlpha = 1; }); text(c, "2 TO 4 LITRES", e.cx, e.g - 20, e.tall ? 90 : 130, { fill: YELLOW }); } }],
  a7: [
    { set: "rocks", sfx: "ding", dave: D(-240, { pose: "point", face: "proud" }), front: put(230, 0, 1.8, c => bottle(c)) },
    { set: "rocks", on: "so", quiet: true, sfx: "hm", cam: { z: [1.2, 1.5], y: 260 }, focus: e => [0, -200], front: (c, e) => { glow(c, e.cx, e.g - 210, 330, "#FFF6A8", .5); at(c, e.cx, e.g - 80, 2.3, 0, () => bottle(c)); } }],
  a8: [{ set: "dunes", sfx: ["squelch", { n: "tada", on: "sandcastle" }], cam: { z: [1, 1.15] }, dave: D(-330, { pose: "up", face: "proud", wear: ["ring", "sunglasses"] }), front: put(200, 50, 1.45, castle) }],
  a9: [{ set: "dunes", sfx: "splash", cam: { z: [1.05, 1.2], y: 260 }, focus: e => [X(e, 60), -160], dave: D(-460, { pose: "proud", face: "smug", wear: ["ring", "sunglasses"] }), front: all(put(120, 60, 1.35, moat), put(120, 60, 1.2, castle), put(560, 30, 1, c => { c.rotate(1.4); bottle(c, 0); })) }],
  a10: [
    { set: "chart", sfx: "ding", cam: { z: [1, 1.05] }, front: (c, e) => at(c, e.cx, e.g - 370, e.tall ? .7 : 1, 0, () => { ["STOP", "STAY CALM", "STAY PUT", "GET COOL"].forEach((s, i) => { const t0 = [e.word("stop") ?? 2, e.word("calm") ?? 2.6, e.word("put") ?? 3.2, e.word("heat") ?? 4][i]; if (e.t < t0 - .2) return; at(c, 0, -240 + i * 160, back(clamp((e.t - t0 + .2) / .2)), 0, () => { box(c, -420, -76, 840, 140, 26, i % 2 ? "#FFE07A" : WHITE, 16); text(c, s, 0, 34, 104, { lw: 0, fill: INK }); }); }); if (e.t < (e.word("stop") ?? 2) - .2) text(c, "GOOD ADVICE", 0, 0, 170, { fill: YELLOW }); }) }],
  a11: [
    { set: "dunes", sfx: "hm", dave: D(-60, { pose: "think", face: "smug", say: "what dog?" }) },
    { set: "dunes", on: "so", sfx: "whoosh", cam: { z: [1.05, 1] }, dave: D(-300, { pose: "march", face: "proud", dx: e => e.t * 330 }), front: prints(5, -900, 130) }],
  b1: [
    { set: "rocks", sfx: "aha", cam: { z: [1.35, 1.5], y: 560 }, dave: D(0, { pose: "cheeks", face: "shock" }) },
    { set: "rocks", on: "a", sfx: "tada", cam: { z: [1.15, 1] }, dave: D(-560, { pose: "up", face: "happy", s: .4 }), front: put(260, 40, 1, (c, e) => { c.globalAlpha = .8; oval(c, 0, 0, 480 + S(e.T, 1) * 14, 60, "#7FD8F5", 0); c.globalAlpha = 1; for (let i = 0; i < 6; i++) line(c, [[-330 + i * 120 + S(e.T, .7, i) * 20, -20 + (i % 3) * 20], [-250 + i * 120 + S(e.T, .7, i) * 20, -20 + (i % 3) * 20]], 9, WHITE); }) },
    { set: "rocks", on: "dave", sfx: "pop", dave: D(0, { pose: "proud", face: "proud", wear: ["ring", "snorkel"] }) }],
  b2: [
    { set: "rocks", sfx: "up", cam: { z: [1.05, 1], shake: 6 }, dave: D(-300, { pose: "run", face: "happy", wear: ["ring", "snorkel"], dx: e => X(e, e.t * 320) }) },
    { set: "rocks", on: "he", nth: 3, sfx: "whoosh", cam: { z: [1, 1.1] }, dave: D(-240, { pose: "dive", face: "happy", wear: ["ring", "snorkel"], dx: e => X(e, e.t * 130), dy: e => -330 - Math.sin(clamp(e.t / 1.6) * 3.1) * 90 }) }],
  b3: [{ set: "rocks", sfx: ["thud", { n: "yelp", at: .2 }], cam: { z: [1.2, 1.05], shake: 18, fade: .5 }, dave: D(0, { pose: "flat", face: "pain", y: 110, rot: 3.14, wear: ["ring", "snorkel"] }), front: (c, e) => { for (let i = 0; i < 12; i++) { const a = -Math.PI * i / 11, r = 260 + clamp(e.t / .5) * 260; at(c, e.cx + Math.cos(a) * r, e.g + 40 + Math.sin(a) * r * .7, .5, i, () => PROPS.rock(c)); } } }],
  b4: [
    { set: "rocks", sfx: "fail", dave: D(-120, { pose: "sit", face: "sad" }), front: put(300, 70, .8, (c, e) => { for (let i = 0; i < 4; i++) curve(c, [[-260, -i * 60], [-90, -i * 60 - 22 * S(e.T, .8, i)], [90, -i * 60 + 22 * S(e.T, .8, i)], [260, -i * 60]], null, 12, "#FFE9B8", false); }) },
    { set: "chart", on: "hot", sfx: "slide", focus: e => [0, -330], near: [1.12, 1.18], front: (c, e) => at(c, e.cx, e.g - 330, e.tall ? .6 : 1, 0, () => { rect(c, -760, 190, 1520, 90, "#F4C262"); line(c, [[-760, 190], [760, 190]], 16); c.globalAlpha = .5; rect(c, -760, 90, 1520, 92, "#FF7A3A"); c.globalAlpha = 1; text(c, "HOT AIR", -560, 164, 72); cloud(c, -440, -230, .8); oval(c, 610, -60, 66, 60, WHITE, 16); oval(c, 592, -64, 10, 13, INK, 0); line(c, [[610, 0], [610, 180]], 16); const k = clamp(e.t / 1.4), P = Array.from({ length: 30 }, (_, i) => { const u = i / 29; return [-430 + u * 980, -200 + 340 * 4 * u * (1 - u) * .95 + u * 140]; }); walkLine(c, P, YELLOW, k); text(c, "LIGHT", 60, -60, 80, { fill: YELLOW }); }) },
    { set: "rocks", on: "it", nth: 2, sfx: "pop", cam: { z: [1, 1.1] }, near: [1.03, 1.08], focus: e => [0, -480], dave: D(-420, { s: .5, pose: "point", face: "shock", say: "that's sky?" }), front: put(330, 60, 1, (c, e) => { c.globalAlpha = .85; oval(c, 0, 0, 380, 70, "#7FD8F5", 0); c.globalAlpha = 1; at(c, 0, 4, [1, -.4], 0, () => cloud(c, 0, 0, .8)); }) }],
  b5: [
    { set: "dunes", sfx: "whoosh", dave: D(0, { pose: "dive", face: "smug", wear: ["ring", "snorkel"], dy: e => -300 + e.t * 90 }), front: (c, e) => { for (const x of [-560, 520]) cloud(c, e.cx + X(e, x), e.g - 330, .9); } },
    { set: "rocks", on: "by", sfx: ["thud", { n: "yelp", at: .3 }], cam: { z: [1.15, 1], shake: 14, fade: .5 }, dave: D(0, { pose: "flat", face: "out", y: 110, rot: 3.14, wear: ["ring", "snorkel"] }), front: put(0, -330, 1, (c, e) => text(c, "LAKE 4", 0, 0, 150, { fill: "#8FE0FF" })) }],
  b6: [
    { set: "grey", sfx: "ding", dave: D(0, { pose: "up", face: "happy", say: "shade!" }) },
    { set: "grey", on: "but", sfx: "hm", cam: { z: [1.05, 1.2], y: 560 }, dave: D(0, { pose: "think", face: "worry" }) },
    { set: "grey", on: "and", sfx: "boing", dave: D(0, { pose: "walk", face: "out", dx: e => Math.sin(e.t * 2.4) * 260 }) }],
  b7: [
    { set: "chart", sfx: "ding", dave: D(-420, { pose: "hold", hold: "notes", face: "calm", wear: ["tie", "sunglasses"] }), front: (c, e) => at(c, X(e, 260), 60, e.tall ? .8 : .9, 0, () => africa(c, e, () => { at(c, 0, -270, 1, 0, () => { oval(c, 0, 0, 34, 34, RED, 13); }); })) },
    { set: "dunes", on: "people", sfx: "pop", dave: e => [-520, -170, 180].map((x, i) => ({ x: X(e, x) + e.t * 60, s: .34, pose: "walk", face: "calm", wear: "tshirt", tint: ["#F2CDA8", "#C98F62", "#8A5A3C"][i], t: e.T + i * .3 })) },
    { set: "chart", on: "when", sfx: "slide", focus: e => [0, -350], near: [1.08, 1.12], front: (c, e) => at(c, e.cx, e.g - 330, e.tall ? .6 : 1, 0, () => { sun(c, 560, -190, 66); walkLine(c, Array.from({ length: 30 }, (_, i) => [-600 + i * 40, 90 + Math.sin(i * .5) * 8]), "#5BD65B", e.t / 2.2); text(c, "STRAIGHT", 0, 240, 120, { fill: "#5BD65B" }); }) }],
  b8: [
    { set: "chart", sfx: "whoosh", focus: e => [0, -330], near: [1.08, 1.12], front: (c, e) => at(c, e.cx, e.g - 330, e.tall ? .7 : 1.05, 0, () => { cloud(c, 480, -210, 1, "#C9D3DD"); walkLine(c, loop, RED, e.t / 2.2); text(c, "CIRCLES", 0, 280, 130, { fill: RED }); }) },
    { set: "grey", on: "and", sfx: "hm", dave: D(-60, { pose: "march", face: "proud", dx: e => e.t * 160 }), front: prints(6, -760, 120) }],
  b9: [
    { set: "grey", sfx: "aha", cam: { z: [1.25, 1.4], y: 560 }, dave: D(0, { pose: "cheeks", face: "shock" }) },
    { set: "grey", on: "footprints", sfx: "tada", dave: D(-480, { pose: "point", face: "happy" }), front: prints(8, -240, 130) },
    { set: "grey", on: "somebody", sfx: "pop", cam: { z: [1.1, 1.2] }, dave: D(0, { pose: "up", face: "happy", say: "hello?" }), front: prints(9, -560, 130) }],
  b10: [
    { set: "grey", sfx: "whoosh", dave: D(-420, { pose: "march", face: "happy", dx: e => e.t * 170 }), front: prints(12, -780, 130) },
    { set: "grey", on: "and", sfx: "hm", cam: { z: [1, 1.1] }, dave: D(-420, { pose: "stand", face: "shock" }), front: put(330, 0, .8, castle) },
    { set: "grey", on: "somebody", sfx: "ding", cam: { z: [1.05, 1.25], y: 230 }, focus: e => [0, -160], front: all(put(0, 60, 1.5, castle), put(-460, 40, 1.1, bucket, .5)) }],
  b11: [{ set: "grey", sfx: "fail", dave: D(-300, { pose: "proud", face: "smug", say: "mine's better" }), front: put(260, 50, 1.2, castle) }],
  n1: [
    { set: "tent2", sfx: { n: "slide", v: .6 }, dave: D(-300, { pose: "stand", face: "worry", s: .4 }) },
    { set: "nightchart", on: "some", sfx: "ding", focus: e => [0, -380], near: [1.12, 1.18], front: (c, e) => { const k = ease((e.t - (e.word("four") ?? 2) + .6) / .8); at(c, e.cx + X(e, -360), e.g - 330, e.tall ? .7 : 1, 0, () => { box(c, -50, -330, 100, 520, 50, WHITE, 18); oval(c, 0, 210, 94, 94, RED, 18); rect(c, -20, -240 + k * 330, 40, 420 - k * 330, k > .7 ? BLUE : RED); }); text(c, k < .5 ? "38°C" : "-4°C", e.cx + X(e, 260), e.g - 330, e.tall ? 150 : 250, { fill: k < .5 ? RED : "#8FE0FF" }); text(c, k < .5 ? "DAY" : "NIGHT", e.cx + X(e, 260), e.g - 200, e.tall ? 80 : 110); } }],
  n2: [{ set: "night", sfx: "brr", cam: { z: [1.05, 1.2] }, dave: D(0, { pose: "hug", face: "cold" }), front: (c, e) => at(c, e.cx, e.g - 226, .8, 0, () => towel(c)) }],
  n3: [
    { set: "night", sfx: "pop", dave: D(0, { s: .3, pose: "hug", face: "worry" }), front: (c, e) => { for (let i = 0; i < 8; i++) { const x = e.cx + X(e, -800 + i * 230), y = e.g - 60 - hash(i) * 200; if (i === 3 || i === 4) continue; for (const k of [-1, 1]) { oval(c, x + k * 26, y, 16, S(e.T, .4, i) > -.9 ? 15 : 2, YELLOW, 0); oval(c, x + k * 26, y, 5, 8, INK, 0); } } } },
    { set: "dunes", on: "sleep", sfx: { n: "whimper", v: .6 }, front: (c, e) => { put(0, 40, 1.4, (c, e) => fennec(c, .2))(c, e); dark(c, e, 0); for (let i = 0; i < 3; i++) { const u = (e.T * .5 + i / 3) % 1; c.globalAlpha = 1 - u; text(c, "Z", e.cx + 260 + u * 100, e.g - 330 - u * 200, 80 + u * 60); c.globalAlpha = 1; } }, focus: e => [0, -200] },
    { set: "night", on: "dave", sfx: "fail", dave: D(0, { pose: "crouch", face: "tired", say: "oh." }) }],
  n4: [
    { set: "night", sfx: "ding", cam: { z: [1.05, 1.25], y: 240 }, focus: e => [0, -260], front: put(-40, 40, 1.7, (c, e) => fennec(c, e.T)) },
    { set: "nightchart", on: "those", sfx: "slide", focus: e => [0, -380], near: [1.12, 1.2], front: (c, e) => { at(c, e.cx - 60, e.g + 20, e.tall ? 1.5 : 2.1, 0, () => fennec(c, e.T)); text(c, "HEAT OUT", e.cx + X(e, -620), e.g - 360, e.tall ? 64 : 92, { fill: RED }); text(c, "DINNER IN", e.cx + X(e, 640), e.g - 360, e.tall ? 64 : 92, { fill: "#5BD65B" }); } },
    { set: "night", on: "dinner", sfx: "pop", cam: { z: [1.1, 1.2], y: 200 }, focus: e => [0, -180], front: all(put(-180, 40, 1.2, (c, e) => fennec(c, e.T)), put(330, 60, 1, (c, e) => { for (let i = 0; i < 3; i++) shape(c, `M${-60 - i * 34} ${-20 - i * 20}C${-30 - i * 20} ${-70 - i * 34} ${30 + i * 20} ${-70 - i * 34} ${60 + i * 34} ${-20 - i * 20}`, null, 11, WHITE); oval(c, 0, 6, 60, 22, "#7B7BC4", 11); })) }],
  n5: [{ set: "night", sfx: ["growl"], cam: { z: [1.1, 1], shake: 7 }, dave: D(-330, { pose: "crouch", face: "puff" }), front: put(330, 40, 1.1, (c, e) => { fennec(c, e.T); text(c, "?!", 40, -500, 130, { fill: YELLOW }); }) }],
  n6: [
    { set: "night", sfx: "alarm", cam: { z: [1.1, 1.3], y: 230 }, focus: e => [0, -150], front: put(-20, 60, 1.6, (c, e) => scorpion(c, e.T)) },
    { set: "night", on: "you", sfx: "boom", dave: D(-420, { pose: "stand", face: "worry" }), front: put(280, 50, 1.1, (c, e) => { c.scale(-1, 1); scorpion(c, e.T); }) }],
  n7: [
    { set: "nightchart", sfx: "hm", dave: D(-420, { pose: "offer", face: "smug" }), front: put(320, 40, 1.2, (c, e) => { c.scale(-1, 1); scorpion(c, e.T); }) },
    { set: "night", on: "but", sfx: "yelp", cam: { z: [1.5, 1.8], y: 330 }, focus: e => [X(e, -100), -330], front: put(60, 80, 1.9, (c, e) => scorpion(c, e.T)) },
    { set: "night", on: "this", sfx: "alarm", dave: D(-300, { pose: "cheeks", face: "panic" }), front: put(330, 50, 1, (c, e) => { c.scale(-1, 1); scorpion(c, e.T); }) }],
  n8: [
    { set: "night", sfx: "hm", dave: D(-380, { pose: "think", face: "worry" }), front: put(300, 50, 1.1, (c, e) => { c.scale(-1, 1); scorpion(c, e.T); }) },
    { set: "nightchart", on: "under", sfx: "zap", cam: { z: [1.1, 1.25] }, focus: e => [0, -230], front: (c, e) => { dark(c, e, .5, "#12062E"); at(c, e.cx, e.g - 60, e.tall ? 1.3 : 2.1, 0, () => scorpion(c, e.T, 1)); } }],
  n9: [{ set: "night", sfx: "tada", cam: { z: [1, 1.1] }, dave: D(-300, { pose: "fleearms", face: "happy", wear: ["ring", "sunglasses"], dx: e => Math.sin(e.t * 9) * 40 }), back: (c, e) => { for (let i = 0; i < 6; i++) { c.globalAlpha = .4; poly(c, [[e.cx, 60], [e.cx + Math.cos(e.T * 2 + i * 1.05) * 1500 - 90, e.g + 60], [e.cx + Math.cos(e.T * 2 + i * 1.05) * 1500 + 130, e.g + 60]], [RED, YELLOW, BLUE, "#5BD65B", "#FF9EC4", "#36F2C8"][i], 0); c.globalAlpha = 1; } oval(c, e.cx, 70, 90, 90, "#C9D3DD", 15); for (const k of [-40, 0, 40]) line(c, [[e.cx - 80, 70 + k], [e.cx + 80, 70 + k]], 7); }, front: uv }],
  n10: [
    { set: "night", quiet: true, sfx: "hm", dave: D(200, { pose: "walk", face: "worry", dx: e => -e.t * 130 }), front: put(560, 50, .8, (c, e) => { c.scale(-1, 1); scorpion(c, e.T); }) },
    { set: "night", on: "snake", sfx: ["boing", "scream"], cam: { z: [1.2, 1.05], shake: 14 }, dave: D(0, { pose: "sit", face: "scream", dy: e => -60 - Math.sin(clamp(e.t / .6) * 3.1) * 220 }), front: put(60, 90, 1.2, (c, e) => viper(c, e.T, { open: 1 })) }],
  n11: [
    { set: "night", sfx: "alarm", cam: { z: [1.05, 1.25], y: 170 }, focus: e => [X(e, 120), -120], front: put(-60, 40, 1.7, (c, e) => viper(c, e.T)) },
    { set: "nightchart", on: "horn", sfx: "ding", cam: { z: [1.05, 1.2] }, focus: e => [X(e, 200), -230], front: put(-360, -60, 2.4, (c, e) => viper(c, e.T)) },
    { set: "night", on: "hides", sfx: "slide", cam: { z: [1.2, 1.35], y: 150 }, focus: e => [0, -60], front: (c, e) => { put(-200, 70, 1.5, (c, e) => viper(c, e.T))(c, e); ground(c, e, "#5A5AA0", { y: e.g + 40, amp: 10 }); } }],
  n12: [{ set: "night", sfx: "pop", cam: { z: [1.15, 1.3] }, dave: D(-140, { pose: "stand", face: "shock" }), front: put(360, 50, .9, (c, e) => { c.scale(-1, 1); viper(c, e.T); }) }],
  n13: [
    { set: "night", sfx: "whimper", dave: D(0, { pose: "hug", face: "panic", y: -150 }), front: all(put(0, 10, 1.6, c => { c.scale(1, -1); bucket(c); }), put(-420, 60, .7, (c, e) => scorpion(c, e.T)), put(420, 60, .7, (c, e) => { c.scale(-1, 1); viper(c, e.T); })) },
    { set: "night", on: "and", sfx: { n: "boom", v: .7 }, cam: { z: [1.05, 1.15], shake: 8 }, dave: D(0, { pose: "hug", face: "shock", y: -150 }), front: (c, e) => { put(0, 10, 1.6, c => { c.scale(1, -1); bucket(c); })(c, e); for (let i = 0; i < 6; i++) { const u = (e.T * .5 + i / 6) % 1; c.globalAlpha = 1 - u; at(c, e.cx + X(e, -700 + i * 280), e.g - 60 - u * 420, 1.3, S(e.T, .6, i) * .2, () => { oval(c, 0, 0, 24, 18, YELLOW, 9); line(c, [[20, 0], [20, -90], [54, -74]], 11); }); c.globalAlpha = 1; } } }],
  n14: [
    { set: "nightchart", sfx: { n: "boom", v: .5 }, cam: { z: [1.02, 1.1], shake: 5 }, focus: e => [0, -330], near: [1.1, 1.16], front: (c, e) => at(c, e.cx, e.g - 60, e.tall ? .7 : 1.1, 0, () => { shape(c, "M-640 80C-420 60 -200 -420 60 -480C130 -300 300 40 640 80Z", "#F4C262", 20); shape(c, "M60 -480C40 -300 120 40 200 80H640C300 40 130 -300 60 -480Z", "#E09B3D", 15); for (let i = 0; i < 10; i++) { const u = (e.T * .7 + i / 10) % 1; oval(c, 90 + u * 330 + (i % 3) * 16, -420 + u * 470, 15, 12, "#A9702A", 0); } for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(300, -200, 90 + ((e.T + i / 3) % 1) * 260, -1.1, .1); c.lineWidth = 15; c.strokeStyle = WHITE; c.stroke(); } }) },
    { set: "nightchart", on: "it", sfx: "boom", front: card("105 DECIBELS", "OF SAND") }],
  n15: [{ set: "night", sfx: "hm", dave: D(0, { pose: "point", face: "tired", y: -150, say: "shhh!" }), front: put(0, 10, 1.6, c => { c.scale(1, -1); bucket(c); }) }],
  c1: [
    { set: "dunes", sfx: "whimper", dave: D(0, { pose: "walk", face: "out", dx: e => -100 + e.t * 40 }) },
    { set: "dunes", on: "and", sfx: "trumpet", cam: { z: [1, 1.1] }, focus: e => [X(e, 100), -420], near: [1.05, 1.1], back: camelAt(-150, 1.1, { dx: e => -120 + e.t * 60 }) }],
  c2: [
    { set: "chart", sfx: "ding", focus: e => [0, -330], near: [1.02, 1.06], back: camelAt(-150, 1.1, { o: { move: 0 } }), front: (c, e) => { const x = e.cx - (e.tall ? 135 : 150), y = e.g - (e.tall ? 370 : 530); shape(c, `M${x} ${y - 60}c60 70 60 120 0 126c-60 -6 -60 -56 0 -126Z`, BLUE, 13); text(c, "?", x + 170, y + 40, 130, { fill: YELLOW }); } },
    { set: "dunes", on: "and", sfx: "aha", dave: D(-480, { pose: "offer", hold: { item: "straw", s: 1.3 }, face: "smug" }), back: camelAt(480, .95, { flip: true, o: { move: 0 } }) }],
  c3: [
    { set: "dunes", sfx: "fail", dave: D(-480, { pose: "offer", hold: { item: "straw", s: 1.3 }, face: "shock" }), back: camelAt(480, .95, { flip: true, o: { move: 0, sly: 1 } }) },
    { set: "chart", on: "the", sfx: "slide", front: (c, e) => at(c, e.cx, e.g - 180, e.tall ? .8 : 1.2, 0, () => { shape(c, "M-420 0C-260 -20 -190 -400 0 -410C190 -400 260 -20 420 0Z", "#D59A52", 22); shape(c, "M-210 -40C-150 -100 -110 -330 0 -340C110 -330 150 -100 210 -40Z", "#FFE9A8", 16); text(c, "FAT", 0, -110, 150, { fill: YELLOW }); }) }],
  c4: [
    { set: "oasis", sfx: "gulp", focus: e => [X(e, 160), -300], back: camelAt(-200, .95, { o: { move: 0, tongue: 1 } }) },
    { set: "chart", on: "a", sfx: "slide", front: (c, e) => { for (let i = 0; i < 24; i++) { if (e.t < i * .06) break; at(c, e.cx + X(e, -560 + (i % 8) * 176), e.g - 560 + Math.floor(i / 8) * 180, e.tall ? .5 : .68, 0, () => bottle(c)); } text(c, "100+ LITRES", e.cx, e.g - 10, e.tall ? 90 : 130, { fill: "#8FE0FF" }); }, focus: e => [0, -300], near: [1.08, 1.12] },
    { set: "dunes", on: "that's", sfx: ["splash", "bubbles"], back: camelAt(-120, .95, { o: { move: 0, sly: 1 } }), front: (c, e) => { for (const q of [-1, 1]) at(c, e.cx + q * X(e, 520), e.g + 20, 1, 0, () => { box(c, -76, -520, 152, 540, 60, q > 0 ? BLUE : RED, 17); for (let i = 0; i < 6; i++) line(c, [[-60, -460 + i * 84 + ((e.T * 160) % 84)], [60, -490 + i * 84 + ((e.T * 160) % 84)]], 12, WHITE); }); bubbles(c, e, e.cx, e.g, { n: 14, w: 900, h: 560, r: 36 }); } }],
  c6: [
    { set: "dunes", sfx: "ding", dave: D(-480, { s: .5, pose: "up", face: "happy", say: "taxi!" }), back: camelAt(480, .95, { flip: true, o: { move: 0, sly: 1 } }) },
    { set: "dunes", on: "in", sfx: "whoosh", cam: { z: [1.05, 1], shake: 10 }, focus: e => [X(e, 120), -400], back: camelAt(-170, 1.05, { o: { move: 1.3 } }), front: (c, e) => speed(c, e, "#FFF1CC", .7) },
    { set: "chart", on: "sixty-five", sfx: "boom", front: card("65 KM/H", "ANGRY SOFA") }],
  c7: [
    { set: "dunes", sfx: "up", cam: { z: [1.05, 1], shake: 8 }, back: camelAt(-220, .95, { dx: e => e.t * 70, o: { move: 1.3 } }), dave: D(-220, { pose: "sit", face: "scream", s: .38, dy: e => e.tall ? -300 : -400, dx: e => e.t * 70 - (e.tall ? 60 : 0) }) },
    { set: "dunes", on: "four", sfx: ["boing", { n: "thud", at: .7 }], cam: { z: [1.1, 1], shake: 12 }, back: camelAt(420, .9, { dx: e => e.t * 420, o: { move: 1.4 } }), dave: D(-120, { pose: "fall", face: "scream", s: .44, dr: e => -e.t * 6, dy: e => Math.min(60, -420 + e.t * 520) }) }],
  c8: [
    { set: "dunes", sfx: "hm", dave: D(0, { pose: "sit", face: "sad", y: 0 }), back: camelAt(700, .4, { dx: e => e.t * 60 }) },
    { set: "dunes", on: "dave", quiet: true, sfx: { n: "boom", v: .8 }, cam: { z: [1.1, 1.5], y: 500 }, dave: D(0, { pose: "stand", face: "shock" }), back: (c, e) => { c.globalAlpha = .5; rect(c, -700, -700, 3400, 3000, "#C77F3A"); c.globalAlpha = 1; } }],
  s1: [
    { set: "dunes", sfx: "boom", cam: { z: [1, 1.05], shake: 6 }, focus: e => [X(e, 200), -430], near: [1.1, 1.18], front: (c, e) => dust(c, e, e.cx + X(e, 60) - e.t * 26), dave: D(-560, { pose: "stand", face: "shock", s: .34 }) },
    { set: "chart", on: "the", sfx: "slide", front: (c, e) => { at(c, e.cx + X(e, 200), e.g, 1, 0, () => { for (let r = 0; r < 4; r++) for (let i = 0; i < 6; i++) oval(c, (i - 1) * X(e, 170), -r * 150 - 40 + Math.sin(e.T * 2 + i + r) * 10, X(e, 150), 104, ["#9A5722", "#B36A2B", "#C77F3A", "#D9954F"][r], 14); }); arrow(c, e.cx + X(e, -340), e.g + 20, e.cx + X(e, -340), e.g - 520, YELLOW); text(c, "1.6 KM", e.cx + X(e, -590), e.g - 260, e.tall ? 84 : 120, { fill: YELLOW }); text(c, "DAVE", e.cx + X(e, -600), e.g + 40, 54); oval(c, e.cx + X(e, -470), e.g + 20, 7, 7, WHITE, 5); }, focus: e => [0, -330], near: [1.08, 1.12] }],
  s2: [
    { set: "storm", sfx: ["whoosh", "roar"], cam: { z: [1.1, 1], shake: 14 }, dave: D(-120, { pose: "run", face: "scream", dx: e => e.t * 60 }) },
    { set: "chart", on: "hundred", sfx: "boom", front: card("100 KM/H", "NO WARNING", RED) },
    { set: "storm", on: "with", sfx: "whoosh", cam: { z: [1.05, 1.15], shake: 12 }, dave: D(0, { pose: "fall", face: "panic", y: -180, dr: e => e.t * 1.6 }) }],
  s3: [
    { set: "storm", sfx: "ding", cam: { z: [1, 1.15], shake: 4 }, focus: e => [X(e, 330), -560], near: [1.15, 1.2], back: camelAt(-60, 1.05, { o: { move: 0, sly: 1 } }) },
    { set: "storm", on: "people", sfx: "pop", cam: { z: [1.05, 1.15], shake: 3 }, focus: e => [0, -420], front: all(host(-260, 1, 1, "#2B4FA8", { glass: 0 }), host(300, .92, -1, "#5B3A8E", { glass: 0 })) }],
  s4: [{ set: "storm", sfx: "tada", cam: { z: [1.1, 1.25], shake: 8 }, dave: D(0, { pose: "hold", face: "smug" }), front: put(110, -230, 1.3, bucket) }],
  s5: [
    { set: "storm", sfx: { n: "thud", v: .7 }, cam: { z: [1.05, 1.1], shake: 8 }, dave: D(-300, { pose: "march", face: "calm", dx: e => e.t * 90 }), front: (c, e) => at(c, e.cx + X(e, -300) + e.t * 90, e.g - 410, 2.8, Math.sin(e.T * 8) * .04, () => { hat(c); }) },
    { set: "storm", on: "so", sfx: { n: "slide", on: "hole" }, cam: { z: [1, 1.08], shake: 6 }, back: put(260, 90, 1, c => oval(c, 0, 0, 230, 60, INK, 16, "#5A2C0E")), dave: e => { const h = e.word("hole") ?? 1.4, k = clamp((e.t - h) / .5); return { wear: "ring", x: X(e, -260) + Math.min(e.t / h, 1) * X(e, 520), y: 60 + k * k * 700, sunk: k > 0 ? k * k * 1400 - 60 : null, pose: k > 0 ? "up" : "march", face: "calm" }; }, front: (c, e) => { const h = e.word("hole") ?? 1.4, k = clamp((e.t - h) / .5); if (k < .45) at(c, e.cx + X(e, -260) + Math.min(e.t / h, 1) * X(e, 520), e.g - 350 + k * k * 700, 2.8, 0, () => { hat(c); }); } }],
  v1: [
    { set: "cave", sfx: ["thud", { n: "whimper", v: .6, at: .5 }], cam: { z: [1.15, 1] }, dave: D(0, { pose: "sit", face: "out" }), front: (c, e) => dark(c, e, .5 * (1 - clamp(e.t / 1.6))) },
    { set: "cave", on: "and", sfx: "ding", cam: { z: [1, 1.1] }, focus: e => [0, -470], back: swimmers }],
  v2: [
    { set: "chart", sfx: "slide", front: (c, e) => africa(c, e, () => { oval(c, 170, -215, 32, 32, RED, 13); text(c, "EGYPT", 170, -270, 70); }), focus: e => [X(e, 200), -580], near: [1.2, 1.3] },
    { set: "cave", on: "the", nth: 1, sfx: "pop", back: swimmers, dave: D(-560, { pose: "think", face: "calm", s: .36 }) },
    { set: "cave", on: "yes", sfx: "bubbles", cam: { z: [1.35, 1.5], x: 60, y: 420 }, back: swimmers, focus: e => [X(e, -200), -520], near: [1.5, 1.6] }],
  v3: [{ set: "cave", sfx: "tada", back: swimmers, dave: D(-60, { pose: "fleearms", face: "happy", wear: ["ring", "snorkel"], say: "i knew it!" }) }],
  v4: [
    { set: "cave", sfx: "hm", dave: D(0, { pose: "proud", face: "smug" }) },
    { set: "green", on: "until", sfx: "up", cam: { z: [1.2, 1] }, dave: D(-420, { pose: "cheeks", face: "shock" }) },
    { set: "green", on: "with", sfx: ["splash", "growl"], cam: { z: [1, 1.15], y: 200 }, focus: e => [X(e, 100), -120], front: all(put(200, 90, 1.3, (c, e) => hippo(c, e.T)), put(-420, 100, .8, (c, e) => hippo(c, e.T))) }],
  v5: [
    { set: "green", sfx: "ding", dave: D(-300, { pose: "proud", face: "happy", wear: ["ring", "sunglasses"] }), front: put(330, 90, .9, (c, e) => hippo(c, e.T)) },
    { set: "dunes", on: "he's", sfx: "fail", cam: { z: [1.2, 1.05] }, dave: D(0, { pose: "stand", face: "sad", wear: ["ring", "sunglasses"], say: "sold out?" }) }],
  v6: [
    { set: "rocks", sfx: "hm", focus: e => [X(e, 60), -200], cam: { z: [1, 1.1], y: 260 }, front: put(-20, -110, 1.35, (c, e) => whale(c, .2)) },
    { set: "chart", on: "and", sfx: { n: "boing", on: "legs" }, cam: { z: [1, 1.15] }, focus: e => [X(e, -300), -330], near: [1.35, 1.45], front: put(60, -390, 1.4, c => { whale(c, .2); legs(c); }) },
    { set: "chart", on: "toes", sfx: "pop", front: (c, e) => at(c, e.cx, e.g - 300, e.tall ? 1.2 : 1.9, 0, () => { shape(c, "M-150 60C-170 -60 -70 -90 0 -80C90 -70 150 -30 150 40C140 90 -140 100 -150 60Z", "#6C8CA8", 16); for (let i = 0; i < 5; i++) oval(c, 60 + i * 26, -50 + i * 26 - Math.abs(S(e.T, 1, i)) * 10, 22, 20, "#6C8CA8", 13); }) }],
  v7: [{ set: "rocks", sfx: "pop", dave: D(-420, { pose: "offer", face: "happy" }), front: all(put(-170, -250, 1.1, shoe), put(260, -70, .85, c => { whale(c, .2); legs(c); })) }],
  r1: [
    { set: "wadi", sfx: "hm", dave: D(0, { pose: "stand", face: "tired" }), cam: { z: [1.3, 1.45], y: 560 }, front: (c, e) => { const k = (e.t % 1); oval(c, e.cx + 10, e.g - 760 + k * 200, 16, 24, BLUE, 10); } },
    { set: "wadi", on: "it's", nth: 2, sfx: "splash", dave: D(0, { pose: "up", face: "happy" }) },
    { set: "wadi", on: "rain", sfx: "tada", dave: D(0, { pose: "fleearms", face: "happy", dy: e => -Math.abs(Math.sin(e.t * 8)) * 90 }) }],
  r2: [
    { set: "wadi", sfx: "up", dave: D(0, { pose: "flail", face: "happy", dx: e => Math.sin(e.t * 4) * 180 }) },
    { set: "wadi", on: "and", sfx: "hm", cam: { z: [1.1, 1.3] }, dave: D(0, { pose: "think", face: "worry" }) }],
  r3: [{ set: "wadi", quiet: true, sfx: ["boom", "roar"], cam: { z: [1.05, 1.15], shake: 16 }, dave: D(-420, { pose: "cheeks", face: "shock", s: .4 }), front: (c, e) => { const x = e.cx + X(e, 420) - e.t * 260; shape(c, `M${x + 1600} ${e.H + 300}H${x - 60}C${x + 60} ${e.g - 100} ${x - 160} ${e.g - 260} ${x - 200} ${e.g - 420}C${x - 60} ${e.g - 520} ${x + 160} ${e.g - 480} ${x + 260} ${e.g - 380}H${x + 1600}Z`, "#A9713D", 19); for (let i = 0; i < 9; i++) oval(c, x - 190 + i * 74, e.g - 440 + Math.sin(i * 2 + e.T * 8) * 26, 50, 44, "#F3DDBB", 13); } }],
  r4: [
    { set: "flood", sfx: ["splash", "whoosh"], cam: { z: [1.1, 1], shake: 10 } },
    { set: "chart", on: "and", sfx: "slide", focus: e => [0, -330], near: [1.08, 1.12], front: (c, e) => at(c, e.cx, e.g - 280, e.tall ? .6 : 1, 0, () => { shape(c, "M-760 200L-420 -40L-240 40L120 150L760 170V330H-760Z", "#C98351", 18); cloud(c, -520, -260, 1.1, "#8B98A8"); for (let i = 0; i < 8; i++) line(c, [[-640 + i * 40, -180 + ((e.T * 300 + i * 40) % 130)], [-650 + i * 40, -150 + ((e.T * 300 + i * 40) % 130)]], 10, "#8FE0FF"); walkLine(c, [[-420, -30], [-300, 30], [-160, 80], [60, 140], [300, 158], [520, 164]], "#35B6E8", e.t / 2.4); sun(c, 600, -230, 50); at(c, 610, 160, .3, 0, () => { oval(c, 0, -480, 110, 110, WHITE, 40); line(c, [[0, -370], [0, -130]], 44); line(c, [[-90, 0], [0, -130], [90, 0]], 44); line(c, [[-120, -200], [0, -320], [120, -200]], 44); }); }) },
    { set: "wadi", on: "you", sfx: "ding", dave: D(-300, { pose: "proud", face: "smug", wear: ["ring", "sunglasses"] }) }],
  r5: [{ set: "flood", sfx: ["splash", "scream"], cam: { z: [1.2, 1], shake: 18 }, dave: D(0, { pose: "flail", face: "scream", y: 160, dr: e => Math.sin(e.t * 5) * .3, sunk: 170 }) }],
  r6: [
    { set: "flood", sfx: "scream", cam: { z: [1.05, 1.1], shake: 12 }, dave: D(-300, { pose: "sink", face: "panic", y: 200, sunk: 330, dx: e => e.t * 90 }) },
    { set: "flood", on: "but", sfx: "aha", cam: { z: [1.1, 1.2], shake: 4 }, dave: D(0, { pose: "stand", face: "shock", y: 130, sunk: 250, dr: e => S(e.t, .6) * .1 }) },
    { set: "flood", on: "rubber", sfx: "tada", cam: { z: [1.25, 1.1], shake: 2 }, dave: D(0, { pose: "up", face: "proud", y: 120, sunk: 240, dr: e => S(e.t, .5) * .1 }), front: (c, e) => glow(c, e.cx, e.g - 60, 200, "#FFF6A8", .25) }],
  r7: [{ set: "flood", sfx: "ding", cam: { z: [1, 1.12] }, dave: D(-200, { pose: "proud", face: "smug", y: 120, sunk: 240, wear: ["ring", "sunglasses"], dx: e => e.t * 120, dr: e => S(e.t, .5) * .1 }) }],
  o1: [
    { set: "oasis", sfx: ["splash", { n: "thud", at: .3 }], cam: { z: [1.2, 1.05] }, dave: D(-260, { pose: "sit", face: "out" }) },
    { set: "oasis", on: "there's", nth: 2, sfx: "pop", cam: { z: [1.2, 1.4], x: -560, y: 560 }, focus: e => [X(e, -640), -520], near: [1.5, 1.6] },
    { set: "oasis", on: "and", sfx: "ding", cam: { z: [1.1, 1.3], x: 200, y: 60 }, focus: e => [X(e, 330), 20] }],
  o2: [
    { set: "oasis", sfx: "hm", dave: D(-360, { pose: "proud", face: "smug", say: "nice try" }) },
    { set: "oasis", on: "he", sfx: "whoosh", dave: D(-360, { pose: "point", face: "smug" }), front: (c, e) => { const k = clamp((e.t - .2) / 1.3); at(c, e.cx + X(e, -230 + k * 520), e.g - 300 - Math.sin(k * 3.1) * 220 + k * 280, 1.1, e.t * 7, () => shoe(c)); } }],
  o3: [{ set: "oasis", sfx: "splash", cam: { z: [1.05, 1.15], y: 300 }, dave: D(-300, { pose: "cheeks", face: "shock" }), front: put(330, 90, 1, (c, e) => { const k = clamp(e.t / .5); for (let i = 0; i < 9; i++) { const a = -Math.PI * (i + .5) / 9; oval(c, Math.cos(a) * 260 * k, Math.sin(a) * 330 * k + 200 * k * k, 24, 32, "#7FD8F5", 12); } }) }],
  o4: [
    { set: "oasis", sfx: "tada", dave: D(330, { pose: "up", face: "happy", y: 170, sunk: 250 }) },
    { set: "chart", on: "and", sfx: "slide", focus: e => [0, -300], near: [1.08, 1.12], front: (c, e) => at(c, e.cx, e.g - 330, e.tall ? .6 : 1, 0, () => { rect(c, -900, 0, 1800, 800, "#C98351"); shape(c, "M-1000 0C-600 -60 -400 -120 -100 -40C200 30 500 -90 1000 0V60H-1000Z", "#F4C262", 17); shape(c, "M-660 190C-560 110 -300 160 -60 130C200 100 520 140 660 200C700 300 480 350 200 340C-100 350 -640 370 -660 190Z", "#35B6E8", 18); text(c, "ANCIENT WATER", 0, 270, 100); line(c, [[360, -30], [360, 140]], 44); line(c, [[360, -30], [360, 140]], 22, "#35B6E8"); at(c, -260, -70, .26, 0, () => { oval(c, 0, -480, 120, 115, WHITE, 44); line(c, [[0, -370], [0, -130]], 46); line(c, [[-90, 0], [0, -130], [90, 0]], 46); line(c, [[-150, -200], [0, -320], [150, -200]], 46); }); }) }],
  o5: [
    { set: "oasis", sfx: "fail", dave: D(-300, { pose: "cheeks", face: "sad" }) },
    { set: "oasis", on: "dave", sfx: "aha", dave: D(-300, { pose: "offer", hold: { item: "straw", s: 2.6 }, face: "smug", side: 1 }) }],
  o6: [
    { set: "tent", sfx: "tada", cam: { z: [1.15, 1] }, focus: e => [0, -420], front: all(host(-420, 1, 1, "#2B4FA8"), host(0, .92, 1, "#1F7A8C"), host(430, 1, -1, "#5B3A8E")) },
    { set: "chart", on: "travellers", sfx: "slide", front: (c, e) => at(c, e.cx, e.g - 350, e.tall ? .7 : 1, -.03, () => { shape(c, "M-430 -260C-300 -290 300 -290 430 -260V250C300 280 -300 280 -430 250Z", "#F6E2B0", 18); text(c, "1,000 YEARS AGO", 0, -140, 92, { lw: 0, fill: "#5A2A18" }); for (let i = 0; i < 4; i++) line(c, [[-330, -70 + i * 70], [330 - (i % 2) * 120, -70 + i * 70]], 10, "#A9824A"); at(c, 330, 120, 1, .5, () => { shape(c, "M0 90C-60 -40 0 -190 70 -230C80 -130 60 -10 0 90Z", WHITE, 13); }); }) }],
  o7: [{ set: "tent", sfx: "ding", cam: { z: [1.15, 1.35], y: 520 }, focus: e => [X(e, -260), -520], near: [1.5, 1.6], front: all(host(-260, 1.15, 1, "#2B4FA8"), host(360, 1, -1, "#1F7A8C")) }],
  o8: [
    { set: "tent", sfx: "hm", front: all(host(-520, .95, 1, "#2B4FA8", { glass: 0 }), host(520, .95, -1, "#5B3A8E", { glass: 0 })), dave: D(0, { pose: "shrug", face: "happy" }) },
    { set: "tent", on: "ring", sfx: "boing", cam: { z: [1.5, 1.6], y: 200 }, focus: e => [0, -200], dave: D(0, { pose: "stand", face: "happy" }) },
    { set: "tent", on: "and", quiet: true, sfx: { n: "hm", v: .7 }, front: all(host(-330, 1.1, 1, "#2B4FA8", { glass: 0 }), host(330, 1.1, -1, "#5B3A8E", { glass: 0 })), focus: e => [0, -460] }],
  o9: [
    { set: "tent", sfx: "pop", cam: { z: [1, 1.1] }, front: all(host(-420, .95, 1, "#2B4FA8"), host(440, .95, -1, "#1F7A8C"), teapot), focus: e => [0, -300] },
    { set: "tent", on: "and", sfx: "ding", cam: { z: [1.1, 1.2], y: 260 }, focus: e => [0, -190], front: (c, e) => { for (let i = 0; i < 3; i++) if (e.t > i * .3) teaGlass(c, e.cx + X(e, -330 + i * 330), e.g + 20, 2.6 * back(clamp((e.t - i * .3) / .2))); } }],
  o10: [
    { set: "tent", sfx: "gulp", dave: D(0, { pose: "sit", face: "puff" }), front: (c, e) => { for (let i = 0; i < 11; i++) teaGlass(c, e.cx + X(e, -640 + i * 128), e.g + 70, 1); } },
    { set: "tent", on: "then", sfx: "aha", dave: D(-260, { pose: "point", face: "happy" }), front: put(260, 40, 1.2, c => { for (const [x, y] of [[-110, -60], [-40, -70], [40, -66], [110, -58], [-70, -110], [10, -120], [80, -108], [0, -164]]) oval(c, x, y, 46, 30, "#8A3E1C", 13); shape(c, "M-200 -50H200C180 30 -180 30 -200 -50Z", "#E8C15A", 16); }) },
    { set: "chart", on: "more", sfx: "ding", front: card("63% SUGAR", "SMALL AND DANGEROUS") },
    { set: "tent", on: "dave", nth: 2, sfx: ["zap", "aha"], cam: { z: [1.3, 1.5], y: 520, shake: 9 }, dave: D(0, { pose: "flail", face: "shock" }), back: (c, e) => { for (let i = 0; i < 8; i++) at(c, e.cx, e.g - 400, 1, i * TAU / 8 + e.T, () => poly(c, [[0, 0], [1500, -170], [1500, 170]], [RED, YELLOW, "#5BD65B", BLUE][i % 4], 0)); } }],
  e1: [
    { set: "oasis", sfx: "tada", dave: D(-160, { pose: "up", face: "happy", say: "day five!" }) },
    { set: "tent", on: "he", sfx: "ding", dave: D(0, { pose: "sit", face: "happy" }), front: all(host(-520, .95, 1, "#2B4FA8"), host(540, .95, -1, "#5B3A8E")) },
    { set: "chart", on: "all", sfx: "pop", front: card("2 MORE DAYS", "OF SITTING DOWN", "#5BD65B") }],
  e2: [{ set: "tent", sfx: "tick", cam: { z: [1.1, 1.3] }, dave: D(0, { pose: "sit", face: "smug" }) }],
  e3: [
    { set: "tent", sfx: "alarm", dave: D(0, { pose: "up", face: "proud" }) },
    { set: "dunes", on: "he", sfx: "slide", focus: e => [X(e, 60), -120], front: all(put(-240, 60, 1.1, castle), put(270, 70, 1.3, towel)) },
    { set: "tent", on: "somebody", sfx: "scream", cam: { z: [1.3, 1.45], y: 560 }, dave: D(0, { pose: "cheeks", face: "panic" }) }],
  e4: [{ set: "dunes", sfx: "up", dave: D(-420, { pose: "march", face: "smug", dx: e => e.t * 190 }), front: prints(6, -960, 120) }],
  e5: [{ set: "grey", quiet: true, sfx: { n: "boom", v: .8 }, cam: { z: [1, 1.2], y: 560 }, dave: D(0, { pose: "stand", face: "worry" }) }],
  e6: [
    { set: "grey", sfx: "whoosh", dave: D(-300, { pose: "walk", face: "tired", dx: e => e.t * 140 }) },
    { set: "grey", on: "footprints", sfx: "tada", dave: D(-480, { pose: "point", face: "happy" }), front: prints(8, -240, 130) },
    { set: "grey", on: "somebody", sfx: "fail", cam: { z: [1.05, 1], y: 380 }, whole: true, dave: e => { const a = e.t * 1.1 - 2.4; return { wear: "ring", x: Math.cos(a) * X(e, 520), y: -90 + Math.sin(a) * 130, s: .3 + Math.sin(a) * .05, pose: "march", face: "happy", flip: Math.sin(a) > 0 }; }, back: (c, e) => { for (let i = 0; i < 34; i++) { const a = i / 34 * TAU; oval(c, e.cx + Math.cos(a) * X(e, 520), e.g - 84 + Math.sin(a) * 130, 17, 8, "#8A6A34", 0); } put(0, -20, .6, castle)(c, e); } }],
  e7: [
    { set: "chart", sfx: "boom", front: card("5 DAYS, 9 HOURS", "DAVE'S TIME", RED) },
    { set: "tent", on: "and", sfx: "gulp", focus: e => [0, -60], front: (c, e) => { for (let i = 0; i < 11; i++) teaGlass(c, e.cx + X(e, -640 + i * 128), e.g + 40 - Math.abs(S(e.T, 1, i * .5)) * 20, 1.2); teapot(c, { ...e, g: e.g - 170 }); } }],
  e8: [
    { set: "chart", sfx: "ding", dave: D(0, { pose: "think", face: "calm" }) },
    { set: "chart", on: "tell", sfx: "pop", dave: D(-240, { pose: "hold", hold: "phone", face: "happy" }), front: put(300, -330, 1, (c, e) => { box(c, -230, -110, 460, 200, 40, WHITE, 16); text(c, "I'M GOING", 0, -20, 76, { lw: 0, fill: INK }); text(c, "TO...", 0, 56, 76, { lw: 0, fill: INK }); }) },
    { set: "dunes", on: "carry", sfx: "pop", front: (c, e) => { for (let i = 0; i < 6; i++) at(c, e.cx + X(e, -600 + i * 240), e.g + 10, 1.7, 0, () => bottle(c)); } },
    { set: "rocks", on: "and", sfx: "ding", dave: D(0, { pose: "sit", face: "calm", wear: ["ring", "sunglasses"] }), front: put(0, -360, 1.3, (c, e) => { shape(c, "M-330 0C-300 -190 300 -190 330 0Z", RED, 17); shape(c, "M-110 -6C-90 -130 90 -130 110 -6", null, 11); }) }],
  e9: [
    { set: "grey", sfx: "pop", cam: { z: [1, 1.05] }, dave: D(-300, { pose: "march", face: "proud", dx: e => e.t * 130 }), front: prints(8, -900, 130) },
    { set: "grey", on: "please", sfx: "boing", dave: e => ({ wear: "ring", x: 0, pose: "march", face: "happy", flip: S(e.t, .5) > 0 }) }],
  e10: [{ set: "dunes", sfx: { n: "tada", on: "dave" }, cam: { z: [1, 1.15] }, whole: true, back: camelAt(480, .8, { flip: true, o: { move: 0, sly: 1 } }), dave: D(-260, { pose: "point", face: "smug", wear: ["ring", "sunglasses"], say: "you?" }) }],
  e11: [{ set: "dunes", quiet: true, sfx: "ding", cam: { z: [1.05, 1] }, near: [1.04, 1.1], focus: e => [0, -420], dave: D(-460, { s: .28, pose: "up", face: "happy", say: "over here!" }), front: put(420, 20, 1, (c, e) => { line(c, [[0, 40], [0, -260]], 34); line(c, [[0, 36], [0, -256]], 14, "#A8662F"); box(c, -230, -430, 460, 210, 18, "#E8C48A", 16); text(c, "MISSING", 0, -330, 92, { lw: 0, fill: RED }); text(c, "ONE DAVE", 0, -252, 66, { lw: 0, fill: INK }); }) }],
};
sets.tent2 = (c, e) => { sky(c, e, "#E8663F"); rect(c, -400, -400, e.W + 800, 640, "#A83F5E"); oval(c, e.cx + X(e, 200), e.g - 60, 190, 190, "#FFD15C", 0); dune(c, e, "#8E4A3A", "#6B3350", "#7C3E46"); };
ambience.tent2 = "wind";
