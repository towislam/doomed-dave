import { INK, WHITE, RED, YELLOW, BLUE, TAU, rect, line, oval, shape, curve, poly, box, at, text, hash, clamp, ease, back } from "../../src/art.mjs";
import { sky, rays, ground, hills, bits, glow, dark, arrow, streaks, flash } from "../../src/scenes.mjs";
import { dave } from "../../src/dave.mjs";
import { WEAR } from "../../src/props.mjs";
export const ambience = { dusk: "wind", noon: "wind", night: "night", nightbare: "night", duskbare: "wind", hab: "none", habdark: "none", door: "night", storm: "storm", chart: "none", space: "deep", cockpit: "rumble", dawn: "wind", grave: "wind" };
const S = (t, f = 1, p = 0) => Math.sin(t * TAU * f + p), RUST = "#B9502E", DRUST = "#5B2C3F", PAPER = "#FFF6D8", ICE = "#BDEBFF", ORANGE = "#FF8A3D";
const X = (e, v) => v * (e.tall ? .5 : 1), sc = e => e.tall ? .64 : .5;
const all = (...f) => (c, e) => f.forEach(q => q(c, e));
const put = (x, y, s, fn, r = 0) => (c, e) => at(c, e.cx + X(e, x), e.g + y, s * (e.tall ? .8 : 1), typeof r === "function" ? r(e) : r, () => fn(c, e));
export const D = (x, o = {}) => e => ({ wear: IN, ...o, x: X(e, x) + (o.dx?.(e) ?? 0), y: o.dy?.(e) ?? o.y ?? 0, rot: o.dr?.(e) ?? o.rot ?? 0 });
export const card = (big, small, col = YELLOW, y = -420) => (c, e) => { const k = back(clamp(e.t / .25)); at(c, e.cx, e.g + y, k, 0, () => { text(c, big, 0, 0, e.tall ? 170 : 220, { fill: col, max: e.W * .8 }); if (small) text(c, small, 0, 130, e.tall ? 74 : 92, { max: e.W * .8 }); }); };
// ---- what Dave wears here
WEAR.suit = { body: (c, t, { sh, hipY }) => { shape(c, `M-70 ${sh - 76}L70 ${sh - 76}L118 ${sh + 20}L84 ${sh + 60}L92 ${hipY + 40}H-92L-84 ${sh + 60}L-118 ${sh + 20}Z`, ORANGE, 26); box(c, -40, sh + 40, 80, 56, 10, WHITE, 14); oval(c, -14, sh + 68, 9, 9, RED, 0); oval(c, 16, sh + 68, 9, 9, "#35C46A", 0); line(c, [[-88, hipY], [88, hipY]], 20, WHITE); } };
const paperhat = (c, y) => { shape(c, `M-190 ${y}L0 ${y - 190}L190 ${y}Z`, PAPER, 22); shape(c, `M-270 ${y - 50}C-150 ${y + 30} 150 ${y + 30} 270 ${y - 50}L190 ${y + 40}C90 ${y + 66} -90 ${y + 66} -190 ${y + 40}Z`, PAPER, 22); for (const [a, b, q] of [[-50, 40, -86], [-80, 80, -50], [-120, -20, 24], [10, 130, 22]]) line(c, [[a, y + q], [b, y + q]], 12, "#5A6FB8"); };
WEAR.notehat = { head: c => paperhat(c, -236) }; WEAR.notehatH = { head: c => paperhat(c, -330) };
WEAR.party = { head: c => { poly(c, [[-90, -300], [90, -300], [0, -520]], "#FF5CA8", 22); line(c, [[-56, -370], [50, -350]], 18, YELLOW); oval(c, 0, -530, 34, 34, YELLOW, 16); } };
export const IN = ["suit", "notehat"], OUT = ["suit", "helmet", "notehatH"], BARE = ["suit"];
// ---- Gary
export const gary = (c, x, y, s, t, o = {}) => at(c, x, y, s, (o.r ?? 0) + S(t, .6) * .03, () => {
  shape(c, "M-150 20C-170 -80 -90 -130 -10 -118C70 -130 160 -90 156 0C160 90 80 120 0 112C-80 124 -140 90 -150 20Z", o.col ?? "#D9A55B", 22); for (const [a, b] of [[-104, 40], [100, 50], [60, -88], [-70, -84], [10, 88]]) oval(c, a, b, 10, 7, "#9A6A30", 0);
  const f = o.face ?? "calm", w = f === "fear" || f === "shock" ? 1.25 : 1; for (const q of [-46, 50]) { oval(c, q, -20, 32 * w, 32 * w, WHITE, 13); oval(c, q + (o.look ?? 0) * 12, -16 + (o.up ?? 0) * -12, f === "fear" ? 9 : 14, f === "fear" ? 9 : 14, INK, 0); if (f === "flat" || f === "angry") { c.save(); c.beginPath(); c.ellipse(q, -20, 32, 32, 0, 0, TAU); c.clip(); rect(c, q - 40, -60, 80, 34, o.col ?? "#D9A55B"); c.restore(); line(c, [[q - 32, -26 + (f === "angry" ? (q < 0 ? -10 : 10) : 0)], [q + 32, -26 + (f === "angry" ? (q < 0 ? 10 : -10) : 0)]], 13); } }
  if (f === "happy") shape(c, "M-30 40C-10 66 20 66 38 38", null, 13); else if (f === "fear") curve(c, [[-34, 54], [-12, 42], [8, 56], [28, 42], [46, 54]], null, 12, INK, false); else if (f === "shock") oval(c, 4, 54, 16, 20, INK, 0); else line(c, [[-22, 48], [30, 48]], 13);
  if (o.helm) { c.globalAlpha = .28; oval(c, 0, -6, 206, 180, "#BFEFFF", 0); c.globalAlpha = 1; oval(c, 0, -6, 206, 180, null, 17); line(c, [[-120, -96], [-70, -136]], 14, WHITE); } if (o.hat) at(c, 0, 170, .6, 0, () => WEAR.party.head(c)); if (o.dirt) for (const [a, b] of [[-90, -60], [70, 70], [120, -20], [-40, 90]]) oval(c, a, b, 26, 17, RUST, 9); });
export const G = (x, o = {}) => (c, e) => gary(c, e.cx + X(e, x) + (o.dx?.(e) ?? 0), e.g + (o.dy?.(e) ?? o.y ?? -395 * sc(e)), (o.s ?? .42) * (e.tall ? 1.25 : 1), e.T, { helm: 1, ...o });
const GI = (x, o = {}) => G(x, { helm: 0, ...o });
const HOLD = { pose: "hold" };
// ---- the base, the rocket, the rover, the crew
const rocket = (c, t, o = {}) => { if (o.fire) for (const [k, col] of [[1, "#FF7A1A"], [.6, YELLOW]]) shape(c, `M${-90 * k} 10C${-120 * k} ${200 * k} -30 ${(320 + S(t, 9) * 50) * k} 0 ${(420 + S(t, 7) * 60) * k}C30 ${(320 + S(t, 8) * 50) * k} ${120 * k} ${200 * k} ${90 * k} 10Z`, col, k === 1 ? 18 : 0);
  if (!o.fire) for (const f of [-1, 1]) line(c, [[f * 90, -60], [f * 170, 0]], 26); for (const f of [-1, 1]) shape(c, `M${f * 100} -240L${f * 210} -90L${f * 200} -20L${f * 96} -60Z`, RED, 20); shape(c, "M-100 -30C-140 -360 -90 -560 0 -680C90 -560 140 -360 100 -30Z", "#F4F6FA", 22); shape(c, "M-72 -560C-46 -620 -20 -656 0 -680C20 -656 46 -620 72 -560Z", RED, 18); oval(c, 0, -410, 56, 56, ICE, 20); if (o.dave) { c.save(); c.beginPath(); c.arc(0, -410, 48, 0, TAU); c.clip(); at(c, 0, -400, .17, 0, () => { oval(c, 0, 0, 252, 240, WHITE, 40); for (const q of [-90, 90]) oval(c, q, -30, 60, 60, INK, 0); }); c.restore(); } line(c, [[-104, -150], [104, -150]], 14); box(c, -44, -130, 88, 100, 14, "#C9D3DD", 16); };
const dome = (c, t, o = {}) => { shape(c, "M-330 10C-330 -300 330 -300 330 10Z", "#E6EBF2", 22); shape(c, "M-170 -190C-60 -236 60 -236 170 -190", null, 14); line(c, [[0, -222], [0, -330]], 14); oval(c, 0, -340, 16, 16, S(t, .8) > 0 ? RED : "#7A2020", 11); oval(c, 150, -110, 52, 52, o.off ? "#2B3350" : "#FFE27A", 18); box(c, -150, -170, 150, 180, 40, o.open ? "#FFE27A" : "#8FA3B5", 20); if (!o.open) oval(c, -30, -80, 10, 10, INK, 0); for (const q of [380, 540]) { line(c, [[q, 10], [q, -60]], 14); poly(c, [[q - 80, -40], [q + 50, -110], [q + 80, -76], [q - 50, -6]], o.dust ? "#C98A5A" : "#3A56B8", 14); } };
const rover = (c, t, o = {}) => { const h = o.sad ? 26 : S(t, 1) * 8; for (const q of [-150, 0, 150]) { line(c, [[q, -50], [q * .6, -120]], 22); oval(c, q, -44, 50, 50, "#59636F", 20); oval(c, q, -44, 16, 16, WHITE, 0); } box(c, -190, -220, 370, 110, 16, "#E9EEF4", 22); line(c, [[-150, -220], [-196, -330]], 14); line(c, [[100, -220], [110, -400 + h]], 26); at(c, 116, -440 + h, 1, o.sad ? .16 : S(t, 1) * .08, () => { box(c, -90, -60, 190, 110, 18, "#F4F6FA", 20); for (const q of [-34, 46]) { oval(c, q, -6, 34, 34, INK, 0); oval(c, q + 8, -16, 11, 11, WHITE, 0); } if (o.sad) { line(c, [[-70, -52], [-14, -66]], 14); line(c, [[80, -52], [26, -66]], 14); } if (o.hat) at(c, 0, 200, .85, 0, () => WEAR.party.head(c)); }); };
export const crewman = (c, x, y, s, t, i, o = {}) => at(c, x, y, s, 0, () => { const w = S(t, 1.3, i) * 60; for (const f of [-1, 1]) line(c, [[f * 50, -260], [f * 66, 0]], 96); for (const f of [-1, 1]) line(c, [[f * 50, -260], [f * 66, -6]], 56, "#C9744A"); const arm = o.sulk ? [[-120, -400], [-150, -260], [-60, -300]] : [[-110, -470], [-220, -560 + w * .3], [-230 + w, -720]]; for (const [lw, col] of [[90, INK], [52, "#C9744A"]]) { line(c, arm, lw, col); line(c, [[110, -470], [190, -340], [150, -240]], lw, col); } box(c, -140, -540, 280, 310, 70, "#D98A5C", 24); box(c, -56, -440, 112, 80, 12, "#8E4526", 16); oval(c, 0, -650, 150, 145, "#D98A5C", 24); shape(c, "M-104 -690C-90 -760 90 -760 104 -690C116 -600 80 -570 0 -570C-80 -570 -116 -600 -104 -690Z", "#2B2A48", 18); if (o.sulk) { for (const q of [-40, 40]) { oval(c, q, -660, 24, 24, WHITE, 0); oval(c, q, -654 , 10, 10, INK, 0); } line(c, [[-34, -606], [34, -606]], 11, WHITE); } else line(c, [[-70, -700], [-30, -726]], 16, "#8FA0E0"); for (let k = 0; k < 5; k++) oval(c, (hash(i * 9 + k) - .5) * 220, -300 - hash(i * 5 + k) * 220, 20, 13, RUST, 0); });
const pizza = (c, s = 1) => at(c, 0, 0, s, 0, () => { box(c, -130, -46, 260, 50, 6, "#E7D2A8", 16); box(c, -130, -74, 260, 34, 6, "#F6E6C4", 16); text(c, "PIZZA", 0, 0, 44, { lw: 0, fill: RED }); });
const slice = c => { poly(c, [[-90, -50], [90, -50], [0, 130]], YELLOW, 18); line(c, [[-96, -54], [96, -54]], 44); line(c, [[-94, -54], [94, -54]], 22, "#C98343"); for (const [a, b] of [[-26, -8], [30, 4], [0, 54]]) oval(c, a, b, 17, 17, RED, 9); };
const machine = (c, t, o = {}) => { box(c, -230, -250, 460, 250, 22, "#D8B04A", 22); box(c, -200, -220, 280, 190, 14, o.on ? "#FFE9A0" : "#2B3350", 18); for (let i = 0; i < 3; i++) oval(c, 150, -190 + i * 64, 22, 22, i === 0 ? (o.on ? "#35C46A" : RED) : WHITE, 14); };
const smoke = (c, e, x, y, n = 8) => { for (let i = 0; i < n; i++) { const u = (e.T * .6 + i / n) % 1; c.globalAlpha = 1 - u; oval(c, x + (hash(i) - .5) * 200 + u * 40, y - u * 300, 40 + u * 70, 36 + u * 60, "#7A7F92", 11); } c.globalAlpha = 1; };
const tanks = c => { for (let i = 0; i < 4; i++) { const x = -165 + i * 110; box(c, x - 42, -330, 84, 320, 38, "#4FC3F7", 18); box(c, x - 18, -366, 36, 40, 6, "#C9D3DD", 13); } };
const cupboard = (open = 1) => c => { box(c, -260, -560, 520, 580, 14, "#8FA3B5", 22); if (open) { box(c, -226, -400, 452, 400, 8, "#26304A", 16); tanks(c); } text(c, "AIR", 0, -430, 130, { fill: WHITE }); };
const bunk = c => { for (const y of [0, -230]) { box(c, -240, y - 90, 480, 60, 14, "#F4F6FA", 18); box(c, -240, y - 50, 480, 34, 6, "#5E7FA8", 16); box(c, -226, y - 126, 120, 48, 22, WHITE, 14); } for (const x of [-240, 240]) line(c, [[x, 10], [x, -360]], 24); };
const jar = (c, full) => { box(c, -76, -170, 152, 190, 34, "#D9F3FF", 18); if (full) for (const [a, b] of [[-30, -60], [20, -110], [34, -30]]) oval(c, a, b, 9, 9, RUST, 0); box(c, -84, -206, 168, 44, 10, "#8E5B3A", 16); };
const balloon = (c, x, y, s, col, t, i = 0) => at(c, x + S(t, .4, i) * 12, y, s, S(t, .3, i) * .08, () => { curve(c, [[0, 96], [10, 170], [-8, 250]], null, 9, INK, false); oval(c, 0, 0, 78, 94, col, 17); poly(c, [[-14, 94], [14, 94], [0, 78]], col, 11); line(c, [[-34, -40], [-20, -58]], 13, WHITE); });
const COL = ["#FF5CA8", YELLOW, "#5BD65B", "#4FC3F7", ORANGE, "#B98CFF"];
const spud = (c, x, y, s, face) => at(c, x, y, s, .2, () => { shape(c, "M-190 20C-210 -90 -120 -160 0 -140C90 -160 200 -100 190 10C200 110 100 150 0 134C-100 150 -180 110 -190 20Z", "#A79A94", 20); for (const [a, b, r] of [[-90, -30, 40], [60, 40, 30], [90, -60, 24], [-20, 80, 20], [0, -80, 18]]) oval(c, a, b, r, r * .8, "#7F736F", 12); });
const big = (c, t) => { box(c, -230, -110, 460, 190, 26, "#C9D3DD", 24); oval(c, 0, -40, 150, 74, "#8E1B22", 20); oval(c, 0, -66 + (t > 0 ? 24 : 0), 140, 70, RED, 22); line(c, [[-70, -92 + (t > 0 ? 24 : 0)], [-20, -108 + (t > 0 ? 24 : 0)]], 16, "#FFB0AA"); };
const noteBig = (c, rows) => { poly(c, [[-430, -300], [430, -300], [430, 260], [-430, 260]], PAPER, 22); line(c, [[0, -296], [-60, 256]], 8, "#D9CFA8"); line(c, [[-426, 20], [426, -30]], 8, "#D9CFA8"); rows.forEach(([s, y, z = 92, col = "#33407A"]) => text(c, s, 0, y, z, { lw: 0, fill: col, max: 790 })); };
const stars = (c, e, a = 1, n = 70) => { for (let i = 0; i < n; i++) { c.globalAlpha = a * (.5 + .5 * S(e.T, .3 + hash(i) * .5, i)); oval(c, hash(i) * (e.W + 300) - 150, hash(i * 3) * (e.g - 200), 5 + hash(i * 5) * 5, 5 + hash(i * 5) * 5, WHITE, 0); } c.globalAlpha = 1; };
const craters = (c, e, col) => { for (const [x, y, r] of [[-620, 90, 90], [520, 130, 130], [60, 170, 70], [-250, 260, 120], [300, 420, 150]]) oval(c, e.cx + X(e, x), e.g + y, r, r * .26, col, 11); };
const camp = (c, e, o) => { at(c, e.cx + X(e, -640), e.g - 40, e.tall ? .42 : .55, 0, () => dome(c, e.T, o)); if (!o?.norocket) at(c, e.cx + X(e, 700), e.g - 40, e.tall ? .5 : .62, 0, () => rocket(c, e.T)); };
const hab = (c, e, dim) => { sky(c, e, dim ? "#1D3345" : "#4C93A0"); for (let i = -1; i < e.W / 240 + 1; i++) line(c, [[i * 240, -100], [i * 240, e.g - 20]], 9, dim ? "#152636" : "#3F818E"); rect(c, -500, e.g - 200, e.W + 1000, 40, dim ? "#152636" : "#F2A65A"); oval(c, e.cx + X(e, 560), e.g - 560, 130, 130, "#241C40", 24); for (const [a, b] of [[-50, -40], [30, 10], [60, -60], [-20, 50]]) oval(c, e.cx + X(e, 560) + a, e.g - 560 + b, 6, 6, WHITE, 0); at(c, e.cx + X(e, -690), e.g - 20, e.tall ? .7 : .95, 0, () => bunk(c)); ground(c, e, dim ? "#14222F" : "#2F5F6A", { amp: 0 }); };
export const sets = {
  dusk: (c, e) => { sky(c, e, "#B98A78"); const x = e.cx + X(e, 250), y = e.g - 210; glow(c, x, y, 760, "#6FB8F0", .55); glow(c, x, y, 330, "#A9E1FF", .7); oval(c, x, y, 62, 62, WHITE, 0); hills(c, e, "#7E3F3A", { y: e.g - 110, h: 130, seed: 7 }); camp(c, e, e.scene); ground(c, e, "#96462F"); craters(c, e, "#7A3524"); },
  noon: (c, e) => { sky(c, e, "#F0B27C"); oval(c, e.cx + X(e, 420), e.g - 640, 58, 58, "#FFF7DC", 0); hills(c, e, "#D77B4A", { y: e.g - 110, h: 170, seed: 11 }); ground(c, e, "#C9582F"); craters(c, e, "#A84522"); },
  night: (c, e) => { sky(c, e, "#1B1838"); stars(c, e); hills(c, e, "#3A2342", { y: e.g - 110, h: 150, seed: 7 }); camp(c, e); ground(c, e, DRUST); craters(c, e, "#452034"); },
  hab: (c, e) => hab(c, e), habdark: (c, e) => hab(c, e, 1),
  door: (c, e) => { sky(c, e, "#37707C"); for (let i = -1; i < 9; i++) line(c, [[i * 260, -100], [i * 260, e.g]], 9, "#2D5F6A"); ground(c, e, "#24505A", { amp: 0 }); box(c, e.cx - 290, e.g - 700, 580, 690, 130, "#C9D3DD", 28); box(c, e.cx - 230, e.g - 640, 460, 620, 100, "#A9B7C4", 18); oval(c, e.cx, e.g - 440, 130, 130, "#241C40", 24); for (const [a, b] of [[-60, -30], [40, 30], [20, -70]]) oval(c, e.cx + a, e.g - 440 + b, 6, 6, WHITE, 0); at(c, e.cx, e.g - 190, 1, 0, () => { oval(c, 0, 0, 76, 76, RED, 20); for (let i = 0; i < 3; i++) at(c, 0, 0, 1, i * TAU / 6, () => line(c, [[-60, 0], [60, 0]], 18)); }); },
  storm: (c, e) => { sky(c, e, "#8A4A34"); for (let i = 0; i < 12; i++) { const u = ((e.T * .22 + i / 12) % 1); oval(c, -400 + u * (e.W + 800), e.g - 700 + hash(i) * 640, 260, 170, i % 2 ? "#A35B3E" : "#74392A", 0); } ground(c, e, "#6B3226"); streaks(c, e, { n: 16, vx: 1500, len: 130, lw: 8, col: "#E0A078", alpha: .55 }); },
  chart: (c, e) => { sky(c, e, "#3B2A6B"); rays(c, e, e.cx, e.g - 380, "#46337C", 16, .03); },
  space: (c, e) => { sky(c, e, "#120F26"); stars(c, { ...e, g: e.H + 200 }); },
  cockpit: (c, e) => { sky(c, e, "#2B3350"); box(c, e.cx - X(e, 620), e.g - 740, X(e, 1240), 520, 90, e.scene?.day ? "#6FB8F0" : "#120F26", 26); if (!e.scene) for (let i = 0; i < 16; i++) oval(c, e.cx + X(e, (hash(i) - .5) * 1100), e.g - 700 + hash(i * 3) * 430, 7, 7, WHITE, 0); box(c, -300, e.g - 130, e.W + 600, 900, 20, "#59636F", 22); for (let i = 0; i < 10; i++) oval(c, e.cx + X(e, -780 + i * 172), e.g - 70, 24, 24, S(e.T, 1, i) > 0 ? COL[i % 6] : "#333C4C", 12); },
  dawn: (c, e) => { sky(c, e, "#4A3A6B"); const x = e.cx + X(e, 120), y = e.g - 150; glow(c, x, y, 900, "#5BB0F0", .5); glow(c, x, y, 380, "#A9E1FF", .7); oval(c, x, y, 66, 66, WHITE, 0); hills(c, e, "#4A2A4C", { y: e.g - 110, h: 110, seed: 7 }); ground(c, e, "#7A3A3C"); craters(c, e, "#5F2B30"); },
};
const knock = (c, e, n = 3) => { for (let i = 0; i < n; i++) { const w = i * .55, q = e.t - w; if (q > 0 && q < .5) for (let k = 0; k < 5; k++) { const a = -2.6 + k * .52; line(c, [[e.cx + Math.cos(a) * (330 + q * 80), e.g - 380 + Math.sin(a) * (330 + q * 80)], [e.cx + Math.cos(a) * (410 + q * 120), e.g - 380 + Math.sin(a) * (410 + q * 120)]], 22, YELLOW); } } };
const visitors = (c, e, day) => { c.save(); c.beginPath(); c.arc(e.cx, e.g - 440, 118, 0, TAU); c.clip(); rect(c, e.cx - 140, e.g - 580, 280, 280, "#6FB8F0"); for (let i = 0; i < 4; i++) crewman(c, e.cx - 84 + i * 56, e.g - 300, .19, e.T, i); c.restore(); };
const KN = ["thud", { n: "thud", at: .55 }, { n: "thud", at: 1.1 }];
const zzz = (c, e, x, y) => { for (let i = 0; i < 3; i++) text(c, "Z", x + i * 60, y - i * 70 + S(e.T, .5, i) * 8, 70 + i * 26, { fill: WHITE }); };
const party = (c, e) => { for (let i = 0; i < 16; i++) balloon(c, e.cx + X(e, -860 + (i * 233) % 1750), e.g - 420 - hash(i) * 260, .7, COL[i % 6], e.T, i); };
export const shots = {
  h1: [
    { set: "dusk", cam: { z: [1.02, 1.12] }, sfx: ["yelp"], dave: D(0, { pose: "flail", face: "shock", wear: ["suit", "helmet"] }) },
    { set: "dusk", on: "sun", cam: { z: [1.1, 1.02] }, sfx: ["slide"], front: (c, e) => arrow(c, e.cx + X(e, 250), e.g - 560, e.cx + X(e, 250), e.g - 330 + S(e.T, 1.5) * 16, YELLOW, 30) },
    { set: "hab", on: "and", cam: { z: [1.15, 1] }, sfx: ["hm"], dave: D(80, { pose: "shrug", face: "worry", wear: BARE, say: "hello?" }) }],
  h2: [
    { set: "hab", cam: { z: [1.02, 1.1], x: -200 }, sfx: ["pop"], front: (c, e) => arrow(c, e.cx + X(e, -330), e.g - 330, e.cx + X(e, -500), e.g - 250, RED, 28) },
    { set: "hab", on: "suits", sfx: ["pop"], front: (c, e) => { for (let i = 0; i < 4; i++) at(c, e.cx + X(e, -260 + i * 200), e.g - 420, e.tall ? .7 : 1, 0, () => { line(c, [[0, -70], [0, -30]], 14); line(c, [[-60, 20], [0, -30], [60, 20]], 14); c.setLineDash([22, 20]); box(c, -60, 30, 120, 210, 30, null, 11, WHITE); c.setLineDash([]); }); } },
    { set: "nightbare", on: "you", sfx: ["thud"], front: (c, e) => at(c, e.cx, e.g + 10, e.tall ? 1 : 1, 0, () => rocket(c, e.T)) },
    { set: "chart", on: "big", cam: { z: [1, 1.12] }, sfx: ["ding"], front: put(0, -260, 1.7, c => big(c, 0)) }],
  h3: [
    { set: "hab", sfx: ["aha"], dave: D(0, { pose: "up", face: "happy", wear: BARE, say: "easy" }) },
    { set: "chart", on: "that's", sfx: ["slide"], front: card("12 HOURS", "OF DARK") }],
  h4: [
    { set: "hab", sfx: ["hm"], dave: D(-60, { pose: "think", face: "worry", wear: BARE }) },
    { set: "chart", on: "only", sfx: ["thud", { n: "alarm", on: "eight" }], front: (c, e) => { for (let i = 0; i < 12; i++) { const x = e.cx + X(e, -605 + i * 110), k = back(clamp((e.t - i * .05) / .2)); at(c, x, e.g - 220, k * (e.tall ? .55 : 1), 0, () => { box(c, -42, -260, 84, 250, 38, i < 8 ? "#4FC3F7" : "#2A2050", 16); if (i > 7) text(c, "?", 0, -90, 110, { fill: RED }); }); } } }],
  h5: [
    { set: "hab", cam: { z: [1.2, 1.02] }, sfx: ["tada"], dave: D(0, { pose: "proud", face: "proud", wear: BARE }) },
    { set: "hab", on: "he", sfx: ["pop"], dave: D(0, { ...HOLD, face: "happy", wear: BARE }), front: put(0, -140, .8, c => { box(c, -180, -90, 360, 190, 20, "#B5651D", 20); line(c, [[-60, -90], [-60, -130], [60, -130], [60, -90]], 22); }) },
    { set: "chart", nth: 2, on: "he", cam: { z: [1, 1.12] }, sfx: ["fail"], front: G(0, { helm: 0, y: -330, s: 1.7 }) }],
  h6: [{ set: "chart", cam: { z: [1.1, 1.2] }, sfx: ["ding"], front: all(G(0, { helm: 0, y: -330, s: 1.5, face: "happy" }), (c, e) => text(c, "GARY", e.cx, e.g - 640, 170, { fill: YELLOW })) }],
  h7: [
    { set: "hab", sfx: ["pop"], dave: D(-260, { pose: "stand", face: "calm", wear: BARE }), front: put(300, -150, .5, c => noteBig(c, [["DAVE!", -180, 130, RED], ["~~~~~~", -60], ["~~~~~~~", 50], ["~~~~", 160]])) },
    { set: "hab", on: "but", sfx: ["hm"], dave: D(-60, { pose: "shrug", face: "smug", wear: BARE, say: "boring" }) },
    { set: "hab", on: "folds", cam: { z: [1.05, 1.25], y: 440 }, sfx: ["squelch", { n: "tada", on: "hat" }], dave: D(0, { pose: "proud", face: "proud" }) }],
  h8: [{ set: "chart", cam: { z: [1.05, 1.3] }, quiet: true, front: (c, e) => at(c, e.cx, e.g + 100, 1.5, 0, () => paperhat(c, -230)) }],
  a1: [
    { set: "hab", sfx: ["whoosh"], dave: D(-100, { pose: "walk", face: "happy", wear: OUT, dx: e => e.t * 160 }) },
    { set: "dusk", on: "and", cam: { z: [1, 1.1] }, sfx: ["tada"], dave: D(-230, { ...HOLD, face: "happy", wear: OUT }), front: G(-230, { face: "happy" }) }],
  a2: [
    { set: "chart", sfx: ["slide"], front: (c, e) => { const y = e.g - 380; oval(c, e.cx - X(e, 640), y, 90, 90, "#FFF6C8", 18); for (let i = 0; i < 26; i++) oval(c, e.cx + (hash(i) - .5) * X(e, 330), y + (hash(i * 3) - .5) * 520, 15, 12, "#D98A5C", 7); const k = ease(e.t / 1.2); for (const [q, col, far] of [[-130, "#FF6A5C", 0], [0, YELLOW, 0], [130, "#4FC3F7", 1]]) { const x1 = far ? e.cx + X(e, 700) : e.cx + X(e, 60); line(c, [[e.cx - X(e, 520), y + q], [e.cx - X(e, 520) + (x1 - e.cx + X(e, 520)) * k, y + q]], 44); line(c, [[e.cx - X(e, 520), y + q], [e.cx - X(e, 520) + (x1 - e.cx + X(e, 520)) * k, y + q]], 24, col); } } },
    { set: "dusk", on: "so", sfx: ["hm"], dave: D(-260, { pose: "point", face: "shock", wear: OUT, say: "wrong way\nround" }) }],
  a3: [{ set: "dusk", cam: { z: [1.05, 1.15] }, sfx: ["ding"], front: G(0, { y: -110, s: .95, face: "happy", up: 1 }) }],
  a4: [
    { set: "noon", sfx: ["pop"], dave: D(-160, { pose: "proud", face: "happy", wear: ["suit", "helmet", "sunglasses", "notehatH"] }), front: (c, e) => text(c, "20°C", e.cx + X(e, 380), e.g - 420, 170, { fill: YELLOW }) },
    { set: "night", on: "but", cam: { z: [1.02, 1.12], shake: 2 }, sfx: ["slide", "brr"], dave: D(-160, { pose: "hug", face: "cold", wear: OUT, tint: "#CFEFFF" }), front: (c, e) => text(c, "-73°C", e.cx + X(e, 380), e.g - 420, 190, { fill: ICE }) }],
  a5: [{ set: "noon", sfx: ["hm"], near: [1.08, 1.14], dave: D(0, { pose: "stand", face: "cold", wear: OUT }), front: (c, e) => { const w = e.word("feet") ?? 2.5, h = e.word("winter") ?? 3.4; if (e.t > w) { text(c, "SPRING", e.cx + X(e, 480), e.g - 60, 130, { fill: "#8BE36B" }); for (let i = 0; i < 6; i++) { const x = e.cx + X(e, -260 + i * 100); line(c, [[x, e.g + 10], [x, e.g - 50]], 11, "#3E8E3A"); for (let k = 0; k < 5; k++) oval(c, x + Math.cos(k * 1.26) * 18, e.g - 60 + Math.sin(k * 1.26) * 18, 13, 13, COL[i], 6); } } if (e.t > h) { text(c, "WINTER", e.cx + X(e, 480), e.g - 440, 130, { fill: ICE }); for (let i = 0; i < 18; i++) oval(c, e.cx + (hash(i) - .5) * 460, e.g - 680 + ((hash(i * 3) * 400 + e.T * 120) % 400), 11, 11, WHITE, 5); } } }],
  a6: [
    { set: "noon", sfx: ["boing"], dave: D(0, { pose: "back", face: "smug", wear: ["suit", "helmet"], rot: Math.PI, y: -40 }) },
    { set: "noon", on: "now", sfx: ["fail"], cam: { z: [1.2, 1.35], y: 520 }, dave: D(0, { pose: "flail", face: "pain", wear: ["suit", "helmet"], rot: Math.PI, y: -40 }) }],
  a7: [
    { set: "hab", sfx: ["whoosh"], dave: D(-300, { pose: "run", face: "cold", wear: OUT, dx: e => e.t * 330 }) },
    { set: "hab", on: "lovely", sfx: ["hm"], front: (c, e) => { dave(c, { x: e.cx, y: e.g + 120, s: sc(e) * 1.1, t: e.T, pose: "stand", face: e.t < 1 ? "happy" : "worry", wear: IN }); shape(c, `M${e.cx - 330} ${e.g + 20}C${e.cx - 300} ${e.g - 260} ${e.cx + 300} ${e.g - 260} ${e.cx + 330} ${e.g + 20}Z`, "#D94F70", 20); for (let i = 0; i < 4; i++) line(c, [[e.cx - 210 + i * 130, e.g - 130], [e.cx - 200 + i * 130, e.g - 10]], 18, "#FFB3C4"); GI(200, { y: -190, s: .4 })(c, e); } }],
  a8: [{ set: "duskbare", cam: { z: [1, 1.15] }, sfx: ["whoosh"], front: (c, e) => { at(c, e.cx - 60, e.g + 10, e.tall ? 1 : 1.35, 0, () => dome(c, e.T, { open: 1 })); for (let i = 0; i < 8; i++) { const u = (e.T * .9 + i / 8) % 1; c.globalAlpha = 1 - u; oval(c, e.cx - 180 - u * 500, e.g - 110 - u * 120 + S(e.T, 1, i) * 26, 30 + u * 50, 26 + u * 40, "#D9F3FF", 9); } c.globalAlpha = 1; } }],
  a9: [
    { set: "door", sfx: ["thud"], cam: { z: [1.05, 1.1], shake: 8, fade: .5 }, dave: D(-520, { pose: "cheeks", face: "shock" }) },
    { set: "chart", on: "two", sfx: ["fail"], front: card("-2 HOURS", "OF PERFECTLY GOOD AIR", RED) }],
  b1: [
    { set: "hab", sfx: ["aha"], dave: D(0, { pose: "up", face: "proud" }) },
    { set: "night", on: "he", sfx: ["whoosh", { n: "pop", on: "jar" }], dave: D(-60, { pose: "run", face: "happy", wear: OUT, dx: e => S(e.T, .4) * 220 }), front: (c, e) => at(c, e.cx + X(e, 40) + S(e.T, .4) * 220 + 130, e.g - 330, .8, .4, () => jar(c)) }],
  b2: [
    { set: "chart", sfx: ["ding"], front: (c, e) => { const k = ease(e.t / .8), y = e.g - 380; box(c, e.cx - X(e, 700), y - 110, X(e, 1400), 220, 30, "#2A2050", 22); box(c, e.cx - X(e, 700), y - 110, Math.max(60, X(e, 1400) * .95 * k), 220, 30, "#FF6A5C", 22); text(c, "CO2  95%", e.cx, y + 46, 150, { max: X(e, 1200) }); } },
    { set: "hab", on: "dave", sfx: ["fail"], dave: D(-160, { ...HOLD, face: "sad" }), front: (c, e) => { at(c, e.cx + X(e, -160), e.g - 390 * sc(e) + 60, .7, 0, () => jar(c, 1)); text(c, "USELESS", e.cx + X(e, 370), e.g - 260, 120, { fill: RED }); } }],
  b3: [
    { set: "noon", sfx: ["tada"], front: put(0, 10, 1.25, (c, e) => rover(c, e.T)) },
    { set: "chart", on: "makes", sfx: ["up", { n: "ding", on: "oxygen" }], front: (c, e) => { const y = e.g - 250; at(c, e.cx, y, e.tall ? .75 : 1.2, 0, () => machine(c, e.T, { on: 1 })); for (let i = 0; i < 5; i++) { const u = (e.T * .5 + i / 5) % 1; oval(c, e.cx - X(e, 820) + u * X(e, 520), y - 130, 34, 34, "#FF6A5C", 12); oval(c, e.cx + X(e, 330) + u * X(e, 520), y - 130, 34, 34, "#4FC3F7", 12); } } },
    { set: "hab", on: "it's", sfx: ["hm"], front: all(put(0, -40, 1.1, (c, e) => machine(c, e.T)), (c, e) => { line(c, [[e.cx - 260, e.g - 380], [e.cx + 260, e.g - 380]], 18, YELLOW); text(c, "MICROWAVE-SIZED", e.cx, e.g - 430, 100, { fill: YELLOW, max: e.W * .8 }); }) }],
  b4: [{ set: "chart", sfx: ["ding"], front: card("10 MINUTES", "FOR ONE ASTRONAUT", "#4FC3F7") }],
  b5: [{ set: "chart", sfx: ["pop"], front: all((c, e) => at(c, e.cx - X(e, 300), e.g - 130, e.tall ? .8 : 1.2, 0, () => { const b = Math.abs(S(e.T, 1.5)) * 14; for (const q of [-110, -60, 60, 110]) line(c, [[q, -90], [q, 0]], 32); shape(c, `M-160 ${-150 - b}C-170 -60 160 -60 160 ${-150 - b}C160 -230 -150 -230 -160 ${-150 - b}Z`, "#C98B5E", 20); line(c, [[-150, -160 - b], [-230, -240 + S(e.T, 4) * 30]], 26); at(c, 190, -230 - b, 1, 0, () => { oval(c, 0, 0, 105, 95, "#C98B5E", 20); shape(c, "M-90 -50C-160 -20 -140 90 -90 80C-60 40 -60 -20 -60 -70Z", "#8A5A35", 16); oval(c, 84, 20, 56, 40, "#E8C49A", 16); oval(c, 124, 0, 20, 16, INK, 0); oval(c, 14, -20, 15, 18, INK, 0); shape(c, "M70 56C70 110 110 110 106 50Z", "#F2707A", 12); }); }), (c, e) => { text(c, "10 HOURS", e.cx + X(e, 440), e.g - 380, 140, { fill: YELLOW, max: X(e, 720) }); text(c, "OF SMALL DOG", e.cx + X(e, 440), e.g - 270, 80, { max: X(e, 720) }); }) }],
  b6: [{ set: "hab", sfx: ["chomp", { n: "chomp", at: .6 }, { n: "chomp", at: 1.2 }], cam: { z: [1.2, 1.3], y: 420 }, dave: D(0, { pose: "hold", face: "puff" }), front: put(0, -190, .7, c => { shape(c, "M-150 -40H150C140 60 -140 60 -150 -40Z", RED, 18); for (let i = 0; i < 6; i++) oval(c, -110 + i * 44, -50, 26, 20, "#A8703F", 10); text(c, "DAVE", 0, 26, 56, { lw: 0 }); }) }],
  b7: [
    { set: "hab", sfx: ["aha"], dave: D(-330, { pose: "point", face: "happy" }), front: put(260, -20, 1.05, (c, e) => machine(c, e.T)) },
    { set: "hab", on: "so", cam: { z: [1.15, 1.3], y: 200 }, sfx: ["pop", { n: "ding", at: .8 }], front: all(put(0, -20, 1.6, (c, e) => machine(c, e.T, { on: 1 })), (c, e) => gary(c, e.cx - (e.tall ? 76 : 96), e.g - (e.tall ? 170 : 210), e.tall ? .62 : .72, e.T, { face: "fear", r: S(e.T, .4) * .5 })) }],
  b8: [
    { set: "hab", sfx: ["tada"], front: all((c, e) => smoke(c, e, e.cx, e.g - 240), GI(0, { y: -150, s: .9, face: "flat" })) },
    { set: "hab", on: "the", sfx: ["zap", "boom"], cam: { z: [1.1, 1.02], shake: 14, fade: .8 }, front: (c, e) => { put(0, -20, 1.2, (c, e) => machine(c, e.T))(c, e); smoke(c, e, e.cx, e.g - 280, 12); for (let i = 0; i < 4; i++) { const a = e.T * 9 + i * 1.6; line(c, [[e.cx + Math.cos(a) * 230, e.g - 170 + Math.sin(a) * 150], [e.cx + Math.cos(a) * 300, e.g - 200 + Math.sin(a) * 210], [e.cx + Math.cos(a) * 350, e.g - 170 + Math.sin(a) * 230]], 14, YELLOW); } } }],
  b9: [
    { set: "hab", sfx: ["ding"], dave: D(-60, { pose: "proud", face: "happy", say: "ten!" }) },
    { set: "grave", on: "rest", sfx: [{ n: "whimper", at: 1.7, v: .4 }], dave: D(-330, { pose: "stand", face: "sad", wear: ["suit", "helmet"] }), front: all(G(-110, { y: -50, s: .4, face: "flat" }), put(260, 0, 1, c => { shape(c, "M-150 10V-240C-150 -360 150 -360 150 -240V10Z", "#A9B0BC", 20); text(c, "OVEN?", 0, -190, 84, { lw: 0, fill: INK }); text(c, "10 MIN", 0, -100, 60, { lw: 0, fill: INK }); })) }],
  b10: [
    { set: "night", cam: { z: [1.02, 1.12] }, quiet: true, sfx: { n: "whimper", v: .4 } },
    { set: "door", on: "somebody", cam: { z: [1.02, 1.2] }, sfx: [{ n: "thud", on: "knocks" }], dave: D(-480, { pose: "stand", face: "shock" }) }],
  c1: [{ set: "door", cam: { z: [1.1, 1.2], shake: 5 }, sfx: KN, front: (c, e) => knock(c, e) }],
  c2: [
    { set: "nightbare", sfx: ["hm"], front: (c, e) => { at(c, e.cx, e.g + 10, e.tall ? 1 : 1.35, 0, () => { dome(c, e.T, { open: 1 }); at(c, -75, 0, .3, 0, () => dave(c, { x: 0, y: 0, s: .5, t: e.T, pose: "shrug", face: "worry", wear: ["suit", "helmet"] })); at(c, -210, 12, .32, 0, () => pizza(c)); }); } },
    { set: "night", on: "so", cam: { z: [1.2, 1.4], shake: 9 }, sfx: [{ n: "scream", on: "screams" }], dave: D(0, { pose: "cheeks", face: "scream", wear: OUT }) }],
  c3: [
    { set: "night", cam: { z: [1.1, 1] }, quiet: true, dave: D(0, { s: .2, pose: "cheeks", face: "scream", wear: OUT }) },
    { set: "chart", on: "scientists", sfx: ["hm"], front: (c, e) => at(c, e.cx, e.g - 330, e.tall ? 1 : 1.3, S(e.T, .6) * .08, () => { line(c, [[0, 40], [0, 260]], 50); line(c, [[0, 40], [0, 256]], 22, "#C9D3DD"); box(c, -90, -190, 180, 270, 88, "#8FA3B5", 22); for (let i = 0; i < 4; i++) line(c, [[-76, -110 + i * 48], [76, -110 + i * 48]], 9); text(c, "?", 210, -60, 210, { fill: YELLOW }); text(c, "?", -210, -60, 210, { fill: YELLOW }); }) }],
  c4: [{ set: "chart", sfx: ["slide", { n: "fail", on: "eight" }], near: [1.08, 1.14], front: (c, e) => { const w = e.word("eight") ?? 4, x0 = e.cx - X(e, 640), L = X(e, 1300); for (const [y, nm, len, col, st] of [[-520, "EARTH  65 M", L, "#4FC3F7", 0], [-230, "MARS  8 M", L * 8 / 65, "#FF6A5C", w - .4]]) { const k = ease((e.t - st) / .9); if (e.t < st) continue; text(c, nm, x0 + 10, e.g + y - 60, 96, { align: "left", max: L }); for (const [q, cl] of [[60, INK], [34, col]]) line(c, [[x0, e.g + y], [x0 + len * k + 1, e.g + y]], q, cl); } } }, { set: "night", on: "high", sfx: [{ n: "yelp", v: .4 }], cam: { z: [1, 1.05] }, dave: D(-300, { pose: "cheeks", face: "scream", wear: OUT }), front: (c, e) => { for (let i = 0; i < 3; i++) { const u = (e.T * 1.2 + i / 3) % 1; c.globalAlpha = 1 - u; shape(c, `M${e.cx + X(e, -140) + u * 160} ${e.g - 520}Q${e.cx + X(e, -80) + u * 160} ${e.g - 420} ${e.cx + X(e, -140) + u * 160} ${e.g - 320}`, null, 20, WHITE); } c.globalAlpha = 1; text(c, "AAA", e.cx + X(e, 300), e.g - 200, 40, { fill: WHITE }); } }],
  c5: [{ set: "night", cam: { z: [1.5, 1.7], y: 430 }, quiet: true, dave: D(0, { pose: "cheeks", face: "scream", wear: OUT }) }],
  c6: [
    { set: "hab", sfx: ["whoosh"], dave: D(-330, { pose: "run", face: "panic", dx: e => e.t * 260 }) },
    { set: "cockpit", on: "he", nth: 2, sfx: ["zap", { n: "scream", on: "help", v: .5 }], dave: D(-200, { pose: "hold", face: "scream", y: 60, sunk: 380, say: "HELP!", sayAt: 1.3 }), front: put(-200, -230, .8, c => { box(c, -30, -80, 60, 110, 28, "#8FA3B5", 16); line(c, [[0, 30], [0, 120]], 20); }) }],
  c7: [
    { set: "space", sfx: ["up"], near: [1.08, 1.14], front: (c, e) => { const xm = e.cx + X(e, 700), xe = e.cx - X(e, 640), y = e.g - 420; oval(c, xm, y, 150, 150, "#D2603A", 20); oval(c, xm - 50, y - 30, 34, 26, "#A84522", 0); oval(c, xm + 40, y + 50, 26, 20, "#A84522", 0); oval(c, xe, y, 120, 120, "#3E9BD6", 20); shape(c, `M${xe - 60} ${y - 40}C${xe} ${y - 90} ${xe + 60} ${y - 40} ${xe + 10} ${y}C${xe - 10} ${y + 50} ${xe - 60} ${y + 20} ${xe - 60} ${y - 40}Z`, "#5BB85B", 10); const w = 4.2, u = e.t < w ? clamp(e.t / w) : 1 - clamp((e.t - w) / 3.4); const x = xm - 190 + (xe + 160 - xm + 190) * u; c.setLineDash([16, 30]); line(c, [[xm - 180, y], [xe + 150, y]], 9, "#8FA0E0"); c.setLineDash([]); at(c, x, y, 1, 0, () => { box(c, -62, -42, 124, 84, 8, WHITE, 16); line(c, [[-56, -36], [0, 12], [56, -36]], 12); }); text(c, "4 TO 24 MINUTES", e.cx, e.g - 160, 120, { fill: YELLOW, max: e.W * .8 }); } }],
  c8: [
    { set: "hab", sfx: [{ n: "tick" }, { n: "tick", at: .4 }, { n: "tick", at: .8 }], dave: D(-60, { pose: "sit", face: "tired", y: 30 }), front: GI(330, { y: -60, s: .5, face: "flat" }) },
    { set: "hab", on: "waits", nth: 2, sfx: [{ n: "tick" }, { n: "tick", at: .4 }], dave: D(-60, { pose: "sit", face: { brow: [0, 0], eye: 1, pup: 1, look: [0, 0], mouth: "flat", shut: 1 }, y: 30 }), front: all(GI(330, { y: -60, s: .5, face: "flat" }), (c, e) => zzz(c, e, e.cx + X(e, 40) + 60, e.g - 460)) },
    { set: "hab", on: "forty", sfx: ["alarm"], cam: { z: [1.1, 1.2], shake: 4 }, dave: D(-60, { pose: "sink", face: "shock" }), front: GI(330, { y: -60, s: .5, face: "shock" }) }],
  c9: [{ set: "chart", sfx: ["ding", { n: "fail", at: .6 }], cam: { z: [1, 1.1] }, front: (c, e) => at(c, e.cx, e.g - 380, 1, 0, () => { box(c, -X(e, 620), -200, X(e, 1240), 360, 40, "#1E3A2C", 26); text(c, "WHO IS THIS?", 0, 40, 170, { fill: "#7CFF9A", lw: 0, max: X(e, 1100) }); }) }],
  d1: [
    { set: "hab", sfx: ["growl"], dave: D(-260, { pose: "crouch", face: "tired" }), front: GI(300, { y: -60, s: .6, look: -1 }) },
    { set: "hab", on: "he", cam: { z: [1.5, 1.6], y: 440 }, sfx: ["hm"], dave: D(0, { pose: "stand", face: { brow: [6, -26], eye: .9, pup: 1.1, look: [1, .2], mouth: "tongue" } }) },
    { set: "hab", on: "gary", nth: 2, cam: { z: [1.2, 1.5], y: 140 }, sfx: ["whimper"], front: GI(0, { y: -110, s: 1.1, face: "fear", look: -1 }) }],
  d2: [
    { set: "hab", sfx: ["thud"], dave: D(-60, { pose: "hug", face: "pain" }), front: GI(-60, { y: -190, s: .4, face: "flat" }) },
    { set: "chart", on: "but", sfx: ["aha"], front: (c, e) => { for (let i = 0; i < 7; i++) { const k = back(clamp((e.t - .3 - i * .12) / .2)); if (k > 0) gary(c, e.cx + X(e, -600 + i * 200), e.g - 160 - (i % 2) * 70, .34 * k, e.T + i, { face: "happy" }); } gary(c, e.cx, e.g - 480, .85, e.T, { face: "shock" }); } }],
  d3: [
    { set: "night", sfx: ["whoosh"], dave: D(-160, { ...HOLD, face: "proud", wear: OUT }), front: G(-160, { face: "calm" }) },
    { set: "night", on: "it's", sfx: ["thud", { n: "thud", at: .5 }], dave: D(-260, { pose: "crouch", face: "happy", wear: OUT }), front: all((c, e) => { shape(c, `M${e.cx + X(e, 60)} ${e.g + 40}C${e.cx + X(e, 120)} ${e.g - 70} ${e.cx + X(e, 420)} ${e.g - 70} ${e.cx + X(e, 480)} ${e.g + 40}Z`, "#7A3A44", 18); }, G(270, { y: -80, s: .5, face: "shock" })) }],
  d4: [
    { set: "chart", sfx: ["alarm"], front: (c, e) => at(c, e.cx, e.g - 330, 1.2, S(e.T, .5) * .04, () => { poly(c, [[0, -300], [310, 220], [-310, 220]], YELLOW, 30); oval(c, 0, 30, 92, 84, INK, 0); box(c, -46, 90, 92, 60, 10, INK, 0); for (const q of [-36, 36]) oval(c, q, 30, 24, 26, YELLOW, 0); for (const q of [-18, 18]) line(c, [[q, 110], [q, 150]], 10, YELLOW); }) },
    { set: "night", on: "perchlorates", sfx: ["ding"], front: (c, e) => { text(c, "PERCHLORATES", e.cx, e.g - 430, 150, { fill: YELLOW, max: e.W * .8 }); for (let i = 0; i < 12; i++) at(c, e.cx + X(e, -720 + i * 130), e.g - 90 + (i % 3) * 40, 1, i + e.T * .4, () => { poly(c, [[-26, -26], [26, -26], [26, 26], [-26, 26]], i % 2 ? WHITE : "#C8F06B", 12); }); } },
    { set: "night", on: "bad", sfx: ["fail"], dave: D(0, { pose: "cheeks", face: "shock", wear: OUT }) }],
  d5: [
    { set: "night", cam: { z: [1.1, 1.2], y: 150 }, sfx: ["tick", { n: "tick", at: .5 }], front: all((c, e) => { gary(c, e.cx, e.g - 80, 1, e.T, { face: "angry", dirt: 1 }); shape(c, `M${e.cx - 330} ${e.g + 90}C${e.cx - 260} ${e.g - 90} ${e.cx + 260} ${e.g - 90} ${e.cx + 330} ${e.g + 90}Z`, "#7A3A44", 20); }) },
    { set: "night", on: "dave", sfx: ["pop"], dave: D(0, { ...HOLD, face: "sad", wear: OUT, say: "sorry" }), front: G(0, { face: "angry", helm: 0, dirt: 1 }) }],
  d6: [
    { set: "night", sfx: ["hm"], dave: D(-200, { pose: "think", face: "calm", wear: OUT }) },
    { set: "chart", on: "mars", sfx: ["ding"], front: (c, e) => { const y = e.g - 370; oval(c, e.cx, y, 300, 300, "#D2603A", 26); for (const [a, b, r] of [[-110, 40, 46], [90, 90, 34], [60, -60, 28]]) oval(c, e.cx + a, y + b, r, r * .8, "#A84522", 0); shape(c, `M${e.cx - 190} ${y - 226}C${e.cx - 90} ${y - 150} ${e.cx + 80} ${y - 160} ${e.cx + 190} ${y - 226}C${e.cx + 90} ${y - 324} ${e.cx - 90} ${y - 324} ${e.cx - 190} ${y - 226}Z`, ICE, 18); } },
    { set: "night", on: "trouble", sfx: ["slide", { n: "thud", on: "ice" }], dave: D(-330, { pose: "point", face: "cold", wear: OUT }), front: put(260, 0, 1.2, c => { poly(c, [[-160, 10], [-140, -170], [10, -230], [150, -160], [170, 10]], ICE, 20); line(c, [[-90, -120], [-40, -150]], 16, WHITE); line(c, [[40, -60], [90, -90]], 16, WHITE); }) }],
  d7: [
    { set: "night", cam: { z: [1.02, 1.1], shake: 6 }, sfx: ["slide", { n: "boom", at: 1.1 }], front: (c, e) => { const u = clamp(e.t / 1.1), x = e.cx - X(e, 700) + u * X(e, 800), y = e.g - 760 + u * 720; if (u < 1) { for (let i = 5; i > 0; i--) oval(c, x - i * 46, y - i * 42, 60 - i * 7, 60 - i * 7, i % 2 ? YELLOW : ORANGE, 0); oval(c, x, y, 62, 58, "#6B5550", 18); } else { for (let i = 0; i < 12; i++) { const a = -Math.PI * (i + .5) / 12, q = e.t - 1.1; oval(c, x + Math.cos(a) * 620 * q, y + Math.sin(a) * 700 * q + 420 * q * q, 34, 30, i % 2 ? ICE : RUST, 12); } } flash(c, e, 1.1, .3); } },
    { set: "chart", on: "hole", sfx: ["ding"], front: (c, e) => { const y = e.g - 260; oval(c, e.cx, y, X(e, 620), 150, "#A84522", 24); oval(c, e.cx, y + 20, X(e, 480), 96, "#6B2A1C", 16); arrow(c, e.cx, y - 220, e.cx + X(e, 600), y - 220, YELLOW, 26); arrow(c, e.cx, y - 220, e.cx - X(e, 600), y - 220, YELLOW, 26); text(c, "150 M", e.cx, y - 290, 150); } },
    { set: "noon", on: "out", sfx: ["thud"], dave: D(-420, { s: .34, pose: "point", face: "shock", wear: OUT }), front: (c, e) => { for (const [x, s] of [[-120, .8], [170, 1.2], [560, .9]]) put(x, 20, s, c => { poly(c, [[-160, 10], [-140, -170], [10, -230], [150, -160], [170, 10]], ICE, 20); line(c, [[-90, -120], [-40, -150]], 16, WHITE); })(c, e); } }],
  d8: [
    { set: "night", cam: { z: [1.05, 1.12], shake: 3 }, sfx: ["thud", { n: "thud", at: .6 }, { n: "thud", at: 1.2 }], dave: D(-60, { pose: "crouch", face: "pain", wear: OUT, y: 60, sunk: 80 }), front: (c, e) => { for (let i = 0; i < 6; i++) { const u = (e.T * 1.1 + i / 6) % 1; oval(c, e.cx + X(e, 120) + u * 330, e.g - 60 - Math.sin(u * 3.1) * 230, 24, 20, RUST, 11); } } },
    { set: "night", on: "and", sfx: ["tada", { n: "fail", at: .6 }], dave: D(0, { pose: "sink", face: "happy", wear: OUT }), front: (c, e) => at(c, e.cx, e.g - 1180 * sc(e), .9, 0, () => shape(c, "M-90 30L-110 -40L-40 -90L60 -80L110 -10L70 50Z", "#8A6A6A", 18)) }],
  d9: [{ set: "night", sfx: ["hm"], cam: { z: [1.15, 1.25], y: 160 }, front: all(G(-230, { y: -90, s: .75, face: "angry", look: 1 }), (c, e) => at(c, e.cx + X(e, 260), e.g - 70, 1.3, 0, () => { shape(c, "M-90 50L-110 -40L-40 -90L60 -80L110 -10L80 50Z", "#8A6A6A", 18); for (const q of [-30, 34]) { oval(c, q, -20, 22, 22, WHITE, 11); oval(c, q, -18, 9, 9, INK, 0); } line(c, [[-16, 24], [24, 24]], 11); })) }],
  d10: [{ set: "night", cam: { z: [1, 1.08] }, sfx: ["slide"], dave: D(-60, { pose: "stand", face: { brow: [-34, 14], eye: 1.1, pup: .8, look: [.8, -.9], mouth: "wobble" }, wear: OUT }), back: (c, e) => { const u = clamp(e.t / Math.max(1, e.d)); for (let i = 0; i < 9; i++) oval(c, e.W + 300 - u * e.W * .75 + hash(i) * 300, i * e.g / 9 + 40, 230, 160, i % 2 ? "#8A4A34" : "#6B3226", 0); } }],
  s1: [
    { set: "storm", cam: { z: [1.05, 1.15], shake: 6 }, sfx: ["roar"], dave: D(-60, { pose: "cheeks", face: "scream", wear: OUT }) },
    { set: "chart", on: "in", sfx: ["boom", { n: "crack", on: "smashed" }], front: (c, e) => { const k = e.word("smashed") ?? 2; box(c, e.cx - X(e, 640), e.g - 680, X(e, 1280), 560, 20, "#8A4A34", 26); const b = e.t > k ? 1 : 0; at(c, e.cx - 40, e.g - 130, .75, b * -.5, () => dome(c, e.T, { off: b })); if (b) for (let i = 0; i < 10; i++) { const q = e.t - k; at(c, e.cx + (hash(i) - .5) * 1000 * q * 2, e.g - 300 - hash(i * 3) * 300 * q, 1, i + q * 6, () => box(c, -30, -20, 60, 40, 4, "#E6EBF2", 12)); } for (let i = 0; i < 9; i++) for (const y of [e.g - 660, e.g - 160]) box(c, e.cx - X(e, 610) + i * X(e, 140), y, X(e, 70), 28, 5, WHITE, 0); } }],
  s2: [
    { set: "storm", cam: { z: [1.02, 1.08], shake: 4 }, sfx: ["squelch"], front: (c, e) => { at(c, e.cx, e.g + 10, e.tall ? .9 : 1, 0, () => rocket(c, e.T)); dave(c, { x: e.cx, y: e.g, s: sc(e) * .8, t: e.T, pose: { hl: [-40, 200], hr: [40, 200], fl: [-50, 0], fr: [50, 0], rot: 0, bob: 0, tilt: 0, dy: 0, el: 1, er: -1, kl: 1, kr: -1 }, face: "worry", wear: OUT }); for (const y of [-210, -170, -130]) { line(c, [[e.cx - 120, e.g + y], [e.cx + 120, e.g + y + 12]], 26); line(c, [[e.cx - 120, e.g + y], [e.cx + 120, e.g + y + 12]], 11, "#E8C48A"); } } },
    { set: "storm", on: "he", sfx: ["whimper"], front: G(0, { y: -110, s: 1, face: "fear" }) },
    { set: "storm", nth: 2, on: "he", cam: { z: [1.5, 1.7], y: 430, shake: 5 }, quiet: true, dave: D(0, { pose: "hug", face: "pain", wear: OUT }) }],
  s3: [{ set: "storm", cam: { z: [1.3, 1.4], y: 430 }, sfx: [{ n: "squelch", v: .7 }], dave: D(0, { pose: "stand", face: { brow: [0, 0], eye: 1, pup: 1, look: [0, 0], mouth: "flat" }, wear: ["suit", "helmet"] }), front: (c, e) => { const u = clamp(e.t / .5); at(c, e.cx - 700 + u * 720, e.g - 430 * sc(e) * 2 + 20, 1, -.1 + S(e.T, 1) * .05, () => shape(c, "M-120 -70C-60 -100 40 -50 120 -80C140 -10 110 50 124 90C40 70 -50 110 -120 80C-100 20 -140 -20 -120 -70Z", WHITE, 16)); } }],
  s4: [
    { set: "chart", sfx: ["whoosh"], front: card("60 MPH", "SOUNDS SCARY") },
    { set: "chart", on: "but", sfx: ["ding"], front: (c, e) => { for (const [x, n, nm] of [[-370, 60, "EARTH AIR"], [370, 1, "MARS AIR"]]) { const w = X(e, 620); box(c, e.cx + X(e, x) - w / 2, e.g - 620, w, 400, 24, "#2A2050", 22); for (let i = 0; i < n; i++) oval(c, e.cx + X(e, x) + (n === 1 ? 0 : (hash(i) - .5) * (w - 70)), e.g - 420 + (n === 1 ? 0 : (hash(i * 7) - .5) * 330), 16, 16, "#4FC3F7", 8); text(c, nm, e.cx + X(e, x), e.g - 130, 84, { max: w }); } } },
    { set: "storm", on: "so", sfx: ["hm"], dave: D(0, { pose: "shrug", face: "calm", wear: OUT }), front: (c, e) => { for (let i = 0; i < 3; i++) arrow(c, e.cx - X(e, 720), e.g - 420 + i * 120, e.cx - X(e, 560) + S(e.T, 1, i) * 20, e.g - 420 + i * 120, WHITE, 18); } }],
  s5: [
    { set: "storm", cam: { z: [1.05, 1.15], shake: 4 }, sfx: ["whoosh", { n: "whoosh", at: .5 }], dave: D(0, { pose: "flail", face: "pain", wear: OUT }) },
    { set: "storm", on: "then", sfx: ["squelch", { n: "fail", on: "wins" }], cam: { z: [1.1, 1.2] }, dave: D(0, { pose: "fall", face: "out", wear: OUT, dr: e => e.t * .5 }), front: (c, e) => { for (const y of [-330, -270, -200]) for (const [w, col] of [[30, INK], [13, "#E8C48A"]]) curve(c, [[e.cx - 170, e.g + y], [e.cx, e.g + y + 50], [e.cx + 170, e.g + y - 10], [e.cx + 210, e.g + y + 80]], null, w, col, false); } }],
  s6: [
    { set: "chart", cam: { z: [1, 1.1] }, sfx: ["zap"], front: (c, e) => { for (let i = 0; i < 9; i++) at(c, e.cx + X(e, -680 + (i % 5) * 340), e.g - 480 + Math.floor(i / 5) * 230 + S(e.T, 1, i) * 14, 1, e.T * .5 + i, () => { shape(c, "M-50 -20L-10 -54L46 -34L56 20L6 50L-46 30Z", "#D98A5C", 16); line(c, [[70, -40], [90, -10], [74, 0], [98, 34]], 11, YELLOW); }); } },
    { set: "storm", on: "so", sfx: ["pop", { n: "pop", at: .2 }, { n: "pop", at: .4 }], dave: D(0, { pose: "stand", face: "worry", wear: OUT }), front: (c, e) => { const n = Math.min(46, e.t * 24), s = sc(e); for (let i = 0; i < n; i++) { const a = hash(i) * TAU, head = i % 3 > 0; oval(c, e.cx + (head ? Math.cos(a) * 300 * s : (hash(i * 5) - .5) * 200 * s), e.g + (head ? -860 * s + Math.sin(a) * 290 * s : (-560 + hash(i * 7) * 320) * s), 22, 16, "#C9744A", 9); } } },
    { set: "chart", on: "foam", sfx: ["pop"], front: (c, e) => { put(0, -60, 1.3, c => { poly(c, [[-240, -160], [240, -160], [200, 60], [-200, 60]], "#C98B4A", 22); poly(c, [[-240, -160], [-330, -250], [-60, -240]], "#E0A868", 18); poly(c, [[240, -160], [330, -250], [60, -240]], "#E0A868", 18); })(c, e); for (let i = 0; i < 18; i++) { const u = (e.T * .5 + hash(i)) % 1; at(c, e.cx + (hash(i * 3) - .5) * 900 * u, e.g - 300 - Math.sin(u * 3.1) * 330, 1, i, () => shape(c, "M-30 -10C-20 -30 0 -10 10 -20C30 -30 40 0 24 14C6 24 -34 20 -30 -10Z", WHITE, 11)); } } }],
  s7: [
    { set: "storm", cam: { z: [1.05, 1.15] }, sfx: ["whoosh", { n: "whimper", at: 1.4 }], front: put(0, 10, 1.15, (c, e) => rover(c, e.T, { sad: 1 })) },
    { set: "chart", on: "it", sfx: ["pop"], front: card("PLAN: 90 DAYS", null, WHITE, -360) },
    { set: "chart", nth: 2, on: "it", sfx: ["tada"], front: all(card("PLAN: 90 DAYS", null, WHITE, -360), (c, e) => at(c, e.cx, e.g - 160, back(clamp((e.t - .3) / .25)), 0, () => text(c, "REAL: 14 YEARS", 0, 0, 190, { fill: YELLOW, max: e.W * .84 }))) }],
  s8: [{ set: "hab", cam: { z: [1.05, 1.15] }, sfx: ["hm"], dave: D(0, { pose: "sit", face: "tired", y: 30 }) }],
  s9: [
    { set: "storm", sfx: ["slide"], front: (c, e) => at(c, e.cx - 200, e.g + 10, e.tall ? .9 : 1.3, 0, () => dome(c, e.T, { dust: 1 })) },
    { set: "hab", on: "the", sfx: ["alarm"], front: (c, e) => at(c, e.cx, e.g - 300, 1.4, 0, () => { box(c, -220, -110, 420, 220, 24, "#2A2050", 24); box(c, 206, -46, 40, 92, 8, "#2A2050", 18); if (S(e.T, 2) > 0) box(c, -190, -80, 50, 160, 8, RED, 0); }) },
    { set: "habdark", on: "and", nth: 2, sfx: ["fail"], dave: D(0, { pose: "hug", face: "shock" }) }],
  f1: [
    { set: "night", cam: { z: [1.05, 1.12] }, sfx: ["hm"], dave: D(-330, { pose: "stand", face: "shock", wear: OUT }), back: (c, e) => { const x = e.cx + X(e, 240 + e.t * 26), y = e.g - 190 - e.t * 40; glow(c, x, y, 120, "#FFF6C8", .6); oval(c, x, y, 28, 26, "#FFF6C8", 0); } },
    { set: "night", on: "it's", sfx: ["tada"], cam: { z: [1.02, 1.1] }, dave: D(-260, { pose: "point", face: "happy", wear: OUT, say: "taxi!" }), back: (c, e) => { const x = e.cx + X(e, 380 + e.t * 30), y = e.g - 420 - e.t * 30; glow(c, x, y, 130, "#FFF6C8", .6); oval(c, x, y, 34, 30, "#FFF6C8", 0); } }],
  f2: [
    { set: "night", sfx: ["aha"], dave: D(0, { pose: "flail", face: "happy", wear: OUT }) },
    { set: "night", on: "he", sfx: ["boing"], dave: D(0, { pose: "sink", face: "proud", wear: OUT, dy: e => -Math.abs(S(e.t, .3)) * 190 }) },
    { set: "chart", on: "gravity", sfx: ["ding"], front: card("38%", "OF EARTH'S GRAVITY") },
    { set: "night", nth: 2, on: "he", sfx: ["up"], cam: { z: [1, 1.05] }, dave: D(0, { s: .36, pose: "sink", face: "shock", wear: OUT, dy: e => -Math.min(520, e.t * 330) }) }],
  f3: [{ set: "nightbare", cam: { z: [1.02, 1.1], shake: 8, fade: .5 }, sfx: ["thud"], front: (c, e) => { at(c, e.cx, e.g + 20, 1.1, 0, () => rocket(c, e.T)); dave(c, { x: e.cx + 10, y: e.g - 560, s: .3, t: e.T, pose: "float", face: "out", wear: ["suit", "helmet"], rot: 1.2 }); } }],
  f4: [
    { set: "night", sfx: [{ n: "tick" }, { n: "tick", at: .5 }], dave: D(-60, { pose: "flail", face: "tired", wear: OUT }), back: (c, e) => { const x = e.cx + X(e, 200 + e.t * 80), y = e.g - 640; spud(c, x, y, .3); } },
    { set: "night", on: "ship", sfx: ["whoosh"], dave: D(-160, { pose: "point", face: "shock", wear: OUT }), back: (c, e) => spud(c, e.cx + X(e, 260 + e.t * 110), e.g - 600, .34) },
    { set: "night", on: "how", sfx: ["hm"], cam: { z: [1.3, 1.4], y: 430 }, dave: D(0, { pose: "proud", face: { brow: [34, -20], eye: 1, pup: 1, look: [.6, -.4], mouth: "frown" }, wear: OUT }) }],
  f5: [
    { set: "space", cam: { z: [1.2, 1.02] }, sfx: ["boing"], front: (c, e) => { spud(c, e.cx, e.g - 370, e.tall ? 1.4 : 1.7); text(c, "PHOBOS", e.cx, e.g - 20, 130, { fill: YELLOW }); } },
    { set: "chart", on: "comes", sfx: ["up"], near: [1.08, 1.14], front: (c, e) => { const y = e.g - 180, R = X(e, 640), u = clamp(e.t / 3.4) ; line(c, [[e.cx - R - 100, y], [e.cx + R + 100, y]], 20); c.setLineDash([18, 26]); c.beginPath(); c.ellipse(e.cx, y, R, 420, 0, Math.PI, TAU); c.lineWidth = 9; c.strokeStyle = "#8FA0E0"; c.stroke(); c.setLineDash([]); const a = Math.PI * (1 + u); spud(c, e.cx + Math.cos(a) * R, y + Math.sin(a) * 420, .42); text(c, "WEST", e.cx - R, y + 100, 90, { fill: YELLOW }); text(c, "EAST", e.cx + R, y + 100, 90, { fill: YELLOW }); text(c, "4 HOURS", e.cx, y - 120, 140, { max: R * 1.4 }); if (e.t > 4.2) text(c, "X2", e.cx, y - 260, 120, { fill: YELLOW }); } }],
  f6: [{ set: "space", cam: { z: [1, 1.08] }, sfx: ["ding"], front: (c, e) => { spud(c, e.cx - X(e, 380), e.g - 380, e.tall ? .9 : 1.3); gary(c, e.cx + X(e, 400), e.g - 380, e.tall ? 1 : 1.5, e.T, { face: "shock" }); text(c, "=", e.cx + 10, e.g - 320, 200, { fill: YELLOW }); } }],
  f7: [
    { set: "night", sfx: ["hm"], cam: { z: [1.4, 1.5], y: 430 }, dave: D(0, { pose: "stand", face: { brow: [-40, 0], eye: 1.1, pup: .9, look: [.8, -.9], mouth: "o" }, wear: OUT }) },
    { set: "night", on: "he", sfx: ["hm"], cam: { z: [1.2, 1.3], y: 150 }, front: G(0, { y: -110, s: 1, up: 1 }) },
    { set: "night", on: "and", sfx: ["slide"], dave: D(-60, { pose: { hl: [-150, 190], hr: [190, 60], fl: [-75, 0], fr: [75, 0], rot: 0, bob: 0, tilt: .12, dy: 0, el: 1, er: -1, kl: 1, kr: -1 }, face: "sad", wear: ["suit", "helmet"] }), front: (c, e) => at(c, e.cx + X(e, -60) + 200 * sc(e), e.g - 260 * sc(e), sc(e), .2, () => paperhat(c, -200)) }],
  f8: [
    { set: "night", cam: { z: [1.1, 1.25], y: 330 }, sfx: ["aha"], front: (c, e) => { at(c, e.cx, e.g - 330, .95, -.04, () => noteBig(c, [["GONE TO THE", -170, 100], ["~~~~~~~~", -50], ["~~~~~~", 60], ["DON'T ~~~~", 190, 110, RED]])); c.globalAlpha = .62; rect(c, e.cx - 1500, e.g - 1600, 3000, 3000, "#120F26"); c.globalAlpha = 1; } },
    { set: "night", on: "so", sfx: ["fail"], dave: D(0, { pose: "shrug", face: "happy", wear: OUT }) }],
  f9: [{ set: "habdark", cam: { z: [1.05, 1.2] }, sfx: ["alarm"], dave: D(0, { pose: "cheeks", face: "panic" }) }],
  g1: [{ set: "habdark", cam: { z: [1.08, 1.12], shake: 22 }, sfx: ["boom", { n: "growl", at: .4 }], dave: D(0, { pose: "flail", face: "scream" }), front: GI(360, { y: -70, s: .5, face: "fear" }) }],
  g2: [
    { set: "chart", cam: { z: [1, 1.04], shake: 5 }, sfx: ["growl"], near: [1.08, 1.14], front: (c, e) => { const y = e.g - 380, p = []; for (let i = 0; i < 70; i++) { const u = i / 69, a = Math.exp(-(((u - .5) * 5) ** 2)); p.push([e.cx - X(e, 780) + u * X(e, 1560), y + S(i, .37) * 250 * a * (.6 + .4 * hash(i))]); } const n = Math.max(2, Math.floor(clamp(e.t / 2.4) * 70)); line(c, p.slice(0, n), 26); line(c, p.slice(0, n), 11, "#FF6A5C"); const w = e.word("five") ?? 3.6; if (e.t > w - .1) text(c, "MAGNITUDE 5", e.cx, e.g - 70, 130, { fill: YELLOW, max: e.W * .8 }); } }],
  g3: [
    { set: "habdark", cam: { z: [1.05, 1.1], shake: 18 }, sfx: ["thud", { n: "thud", at: .6 }, { n: "yelp", on: "dave" }, { n: "thud", at: 1.5 }], dave: D(-60, { pose: "fall", face: "panic" }) },
    { set: "habdark", on: "cupboard", sfx: ["up", { n: "ding", on: "open" }], cam: { z: [1, 1.1] }, dave: D(-420, { pose: "sit", face: "shock", y: 30 }), front: (c, e) => { const k = e.word("open") ?? .8; if (e.t > k) glow(c, e.cx + X(e, 280), e.g - 280, 480, "#A9E1FF", .5); put(280, -10, 1.05, cupboard(e.t > k))(c, e); } }],
  g4: [
    { set: "habdark", cam: { z: [1.15, 1.25], y: 260 }, sfx: ["tada"], front: (c, e) => { glow(c, e.cx, e.g - 280, 620, "#A9E1FF", .5); put(0, 0, 1.2, cupboard(1))(c, e); } },
    { set: "chart", on: "very", sfx: ["thud"], cam: { z: [1, 1.15] }, front: (c, e) => text(c, "AIR", e.cx, e.g - 200, e.tall ? 420 : 520, { fill: "#4FC3F7" }) }],
  g5: [{ set: "hab", cam: { z: [1, 1.08] }, sfx: ["fail"], dave: D(330, { pose: "stand", face: { brow: [0, 0], eye: 1, pup: .8, look: [-.7, 0], mouth: "flat" } }), front: (c, e) => put(-210, -10, .85, cupboard(1))(c, e) }],
  g6: [
    { set: "hab", sfx: ["tada"], dave: D(0, { pose: "sink", face: "happy" }), front: (c, e) => { for (const f of [-1, 1]) at(c, e.cx + f * X(e, 400), e.g - 10, .8, 0, () => tanks(c)); } },
    { set: "hab", on: "all", sfx: ["hm"], dave: D(-60, { pose: "sit", face: { brow: [-10, 6], eye: 1, pup: 1, look: [0, 0], mouth: "smile", shut: 1 }, y: 30 }), front: GI(340, { y: -60, s: .5, face: "happy" }) }],
  g7: [{ set: "night", cam: { z: [1.02, 1.12] }, sfx: ["ding", { n: "ding", at: .45, v: .6 }, { n: "ding", at: .9, v: .8 }], front: (c, e) => { put(330, 0, .55, (c, e) => rover(c, e.T))(c, e); for (let i = 0; i < 3; i++) { const u = (e.T * .5 + i / 3) % 1; c.globalAlpha = 1 - u; at(c, e.cx + X(e, 330) + u * 130 + i * 20, e.g - 320 - u * 200, .8, 0, () => { line(c, [[20, 0], [20, -80]], 24); line(c, [[20, 0], [20, -80]], 11, WHITE); oval(c, 0, 4, 24, 18, WHITE, 12); }); } c.globalAlpha = 1; } }],
  g8: [
    { set: "night", sfx: ["pop"], front: put(0, 10, 1.3, (c, e) => rover(c, e.T)) },
    { set: "noon", on: "one", sfx: ["ding", { n: "ding", at: .4, v: .7 }, { n: "ding", at: .8 }], front: all(put(-120, 10, 1.15, (c, e) => rover(c, e.T)), put(480, 0, 1, (c, e) => { box(c, -110, -90, 220, 100, 12, "#FFB3C4", 18); shape(c, "M-110 -80C-70 -50 -40 -90 0 -60C40 -40 70 -90 110 -76V-100H-110Z", WHITE, 14); line(c, [[0, -100], [0, -160]], 18, YELLOW); oval(c, 0, -180, 12 + S(e.T, 5) * 3, 20, ORANGE, 9); })) },
    { set: "chart", on: "happy", sfx: ["ding", { n: "ding", at: .3 }, { n: "whimper", at: 1.3 }], front: (c, e) => { ["HAPPY BIRTHDAY", "TO ME"].forEach((s, i) => text(c, s, e.cx, e.g - 430 + i * 170 + S(e.T, .8, i) * 10, 150, { fill: COL[i], max: e.W * .82 })); } }],
  g9: [{ set: "night", cam: { z: [1.3, 1] }, quiet: true, sfx: { n: "whimper", v: .5 }, front: put(0, 0, .5, (c, e) => rover(c, e.T, { sad: 1 })) }],
  g10: [
    { set: "hab", sfx: ["whimper"], cam: { z: [1.4, 1.5], y: 430 }, dave: D(0, { pose: "hug", face: { brow: [-46, 18], eye: 1.1, pup: 1.2, look: [0, .2], mouth: "wobble", sweat: 1 } }) },
    { set: "night", on: "so", sfx: ["tada"], cam: { z: [1.1, 1] }, back: party, dave: D(-360, { pose: "flail", face: "happy", wear: ["suit", "helmet"] }), front: all(put(260, 10, 1, (c, e) => rover(c, e.T, { hat: 1 })), G(-60, { y: -50, s: .4, face: "happy" })) },
    { set: "night", on: "ninety", sfx: ["pop", { n: "pop", at: .2 }, { n: "pop", at: .4 }], cam: { z: [1, 1.1] }, front: (c, e) => { for (let i = 0; i < 44; i++) balloon(c, e.cx + X(e, -900 + (i * 211) % 1850), e.g - 60 - (i % 6) * 125 - hash(i) * 40, .72, COL[i % 6], e.T, i); } }],
  g11: [
    { set: "hab", sfx: ["hm"], front: (c, e) => { for (const f of [-1, 1]) at(c, e.cx + f * X(e, 360), e.g - 10, .8, f * .5, () => tanks(c)); text(c, "EMPTY", e.cx, e.g - 430, 170, { fill: RED }); } },
    { set: "hab", on: "blow", sfx: ["fail"], cam: { z: [1.3, 1.45], y: 430 }, dave: D(0, { pose: "cheeks", face: "shock" }) }],
  z1: [
    { set: "night", cam: { z: [1, 1.06] }, sfx: ["slide"], dave: D(-200, { pose: "sit", face: "tired", wear: OUT, y: 30 }), front: (c, e) => { for (let i = 0; i < 5; i++) at(c, e.cx + X(e, 60 + i * 170), e.g + 10 + (i % 2) * 30, .5, i, () => shape(c, "M-70 0C-60 -40 20 -40 50 -10L90 -20L70 20C20 40 -60 40 -70 0Z", COL[i], 20)); } },
    { set: "habdark", on: "and", sfx: ["alarm"], cam: { z: [1.2, 1.4], y: 400, shake: 3 }, dave: D(0, { pose: "cheeks", face: "panic" }) }],
  z2: [
    { set: "dawn", cam: { z: [1.02, 1.12] }, sfx: ["ding"], dave: D(-330, { pose: "stand", face: "shock", wear: OUT }), front: G(-90, { y: -50, s: .42, face: "happy" }) },
    { set: "dawn", on: "he's", sfx: ["tada"], dave: D(-300, { pose: "sink", face: "happy", wear: OUT }) }],
  z3: [{ set: "door", cam: { z: [1.1, 1.22], shake: 6 }, sfx: KN, front: (c, e) => knock(c, e), dave: D(-500, { pose: "stand", face: "shock" }) }],
  z4: [
    { set: "door", cam: { z: [1.1, 1.5], y: 440 }, sfx: ["hm"], front: (c, e) => visitors(c, e) },
    { set: "dawn", on: "they're", cam: { z: [1.02, 1.1] }, sfx: ["thud"], front: (c, e) => { for (let i = 0; i < 4; i++) crewman(c, e.cx + X(e, -540 + i * 360), e.g + 10, e.tall ? .52 : .72, e.T, i); } },
    { set: "dawn", nth: 3, on: "they're", cam: { z: [1.3, 1.45], y: 420 }, sfx: ["growl"], front: (c, e) => { for (let i = 0; i < 2; i++) crewman(c, e.cx + X(e, -260 + i * 520), e.g + 60, e.tall ? .7 : .9, e.T, i); } }],
  z5: [{ set: "door", cam: { z: [1.45, 1.6], y: 420, x: -420, shake: 12 }, sfx: ["scream"], dave: D(-420, { pose: "cheeks", face: "scream" }) }],
  z6: [
    { set: "hab", sfx: ["yelp"], dave: D(-200, { ...HOLD, face: "panic" }), front: GI(-200, { face: "shock" }) },
    { set: "dawn", on: "he", nth: 2, sfx: ["whoosh"], cam: { z: [1.02, 1.08], shake: 5 }, dave: D(-420, { pose: "fleearms", face: "scream", wear: OUT, dx: e => e.t * 360 }), back: (c, e) => at(c, e.cx + X(e, 560), e.g - 10, e.tall ? .7 : .95, 0, () => rocket(c, e.T)) },
    { set: "chart", nth: 3, on: "he", cam: { z: [1, 1.25] }, sfx: ["hm"], front: (c, e) => put(0, -260, 1.7, c => big(c, 0))(c, e) },
    { set: "chart", on: "button", cam: { z: [1.25, 1.3], shake: 12 }, sfx: ["thud", "alarm"], front: (c, e) => put(0, -260, 1.7, c => big(c, 1))(c, e) }],
  z7: [
    { set: "dawn", cam: { z: [1.02, 1.06], shake: 16 }, sfx: ["boom", { n: "fire", at: .3 }], front: (c, e) => { at(c, e.cx + X(e, 200), e.g - 60 - e.t * e.t * 160, .8, 0, () => rocket(c, e.T, { fire: 1, dave: 1 })); for (let i = 0; i < 10; i++) { const u = (e.T * .8 + i / 10) % 1; oval(c, e.cx + X(e, 200) + (i % 2 ? 1 : -1) * u * 520, e.g - 20 - u * 60, 60 + u * 80, 50 + u * 60, i % 2 ? "#F1D9C4" : "#D9B49A", 0); } for (let i = 0; i < 4; i++) crewman(c, e.cx + X(e, -860 + i * 170), e.g + 10, .3, e.T, i); } },
    { set: "space", on: "planet", sfx: ["whoosh"], front: (c, e) => { const k = 1 / (1 + e.t * .7); oval(c, e.cx - X(e, 300), e.g - 200, 420 * k, 420 * k, "#D2603A", 22); at(c, e.cx + X(e, 360), e.g - 260, .75, .7, () => rocket(c, e.T, { fire: 1, dave: 1 })); } },
    { set: "cockpit", on: "and", sfx: ["hm"], dave: D(0, { pose: "hold", face: "calm", wear: BARE, y: 60, sunk: 380 }), front: (c, e) => { at(c, e.cx, e.g - 170, .8, 0, () => paperhat(c, 0)); GI(420, { y: -190, s: .5 })(c, e); } }],
  z8: [
    { set: "chart", cam: { z: [1, 1.05] }, sfx: ["pop"], front: (c, e) => at(c, e.cx, e.g - 370, 1, -.02, () => noteBig(c, [["GONE TO THE OTHER", -170], ["BASE FOR PIZZA!", -60, 100], ["BEHIND THE HILL.", 50], ["BACK IN THE MORNING", 170, 80]])) },
    { set: "cockpit", on: "back", sfx: ["fail"], cam: { z: [1.2, 1.35], y: 480 }, dave: D(0, { pose: "stand", face: "shock", wear: BARE, y: 60, sunk: 380 }) }],
  z9: [
    { set: "chart", cam: { z: [1.1, 1.3] }, sfx: ["ding"], front: (c, e) => at(c, e.cx, e.g - 370, 1, .02, () => noteBig(c, [["P.S.", -170, 90], ["PLEASE DON'T", -40, 120, RED], ["TOUCH THE BUTTON", 90, 110, RED]])) }],
  z10: [
    { set: "nightbare", sfx: [{ n: "thud", v: .7 }, { n: "thud", at: .4, v: .7 }], front: (c, e) => { at(c, e.cx + X(e, 160), e.g + 10, e.tall ? 1 : 1.35, 0, () => dome(c, e.T)); for (let i = 0; i < 4; i++) crewman(c, e.cx + X(e, -760 + i * 170), e.g + 16, .42, e.T, i); } },
    { set: "night", on: "they'd", sfx: ["pop"], cam: { z: [1.1, 1.25], y: 300 }, front: (c, e) => { glow(c, e.cx, e.g - 300, 420, "#FFE27A", .4); at(c, e.cx, e.g - 330, 1.9, S(e.T, .5) * .08, () => slice(c)); } }],
  z11: [
    { set: "chart", sfx: ["tada"], front: card("ALL NIGHT", "DAVE'S FINAL TIME", "#5BD65B") },
    { set: "cockpit", on: "he", sfx: ["aha"], dave: D(0, { pose: "sink", face: "proud", wear: BARE, y: 60, sunk: 380 }), front: GI(420, { y: -190, s: .5, face: "happy" }) }],
  z12: [
    { set: "space", sfx: ["whoosh"], front: (c, e) => { oval(c, e.cx - X(e, 780), e.g - 300, 60, 60, "#3E9BD6", 16); at(c, e.cx + X(e, 520) - e.t * 60, e.g - 240, .5, -1.5, () => rocket(c, e.T, { fire: 1, dave: 1 })); text(c, "9 MONTHS", e.cx - X(e, 60), e.g - 520, 160, { fill: YELLOW, max: e.W * .7 }); } },
    { set: "cockpit", on: "and", sfx: ["growl"], cam: { z: [1.05, 1.2], y: 420 }, dave: D(-260, { pose: "hold", face: { brow: [6, -26], eye: .9, pup: 1.1, look: [1, .2], mouth: "tongue" }, wear: BARE, y: 60, sunk: 380 }), front: GI(330, { y: -190, s: .55, face: "shock", look: -1 }) }],
  z13: [{ set: "cockpit", cam: { z: [1.2, 1.6], y: 260 }, sfx: ["gulp"], front: GI(0, { y: -240, s: 1, face: "fear", look: -1 }) }],
  z14: [
    { set: "noon", sfx: ["hm"], cam: { z: [1, 1.08] }, front: (c, e) => { for (let i = 0; i < 4; i++) crewman(c, e.cx + X(e, -560 + i * 300), e.g + 10, e.tall ? .48 : .64, e.T, i, { sulk: 1 }); for (let i = 0; i < 4; i++) at(c, e.cx + X(e, 680), e.g + 20 - i * 74, .95, 0, () => pizza(c)); } },
    { set: "noon", on: "no", sfx: ["fail"], front: (c, e) => { oval(c, e.cx, e.g + 20, 330, 60, "#5F2B20", 18); c.setLineDash([26, 24]); at(c, e.cx, e.g - 10, .95, 0, () => shape(c, "M-100 -30C-140 -360 -90 -560 0 -680C90 -560 140 -360 100 -30Z", null, 14, WHITE)); c.setLineDash([]); for (const f of [-1, 1]) crewman(c, e.cx + f * X(e, 480), e.g + 20, .56, e.T, f, { sulk: 1 }); } }],
  z15: [
    { set: "door", sfx: ["thud"], dave: D(-540, { pose: "point", face: "proud" }) },
    { set: "hab", on: "know", sfx: ["ding"], front: put(0, -10, 1, cupboard(1)) },
    { set: "chart", on: "and", sfx: ["pop"], front: (c, e) => at(c, e.cx, e.g - 370, 1, -.02, () => noteBig(c, [["READ", -110, 150, RED], ["THE", 20, 110], ["NOTE", 180, 170, RED]])) }],
  z16: [{ set: "dusk", cam: { z: [1.02, 1.15] }, sfx: ["hm"], dave: D(-60, { pose: "point", face: "smug", wear: OUT, say: "you?" }), front: G(-300, { y: -50, s: .45, face: "happy" }) }],
};
sets.grave = sets.dusk;
sets.nightbare = (c, e) => { sky(c, e, "#1B1838"); stars(c, e); hills(c, e, "#3A2342", { y: e.g - 110, h: 150, seed: 7 }); ground(c, e, DRUST); craters(c, e, "#452034"); };
sets.duskbare = (c, e) => { sky(c, e, "#B98A78"); const x = e.cx + X(e, 420), y = e.g - 210; glow(c, x, y, 760, "#6FB8F0", .55); glow(c, x, y, 330, "#A9E1FF", .7); oval(c, x, y, 62, 62, WHITE, 0); hills(c, e, "#7E3F3A", { y: e.g - 110, h: 130, seed: 7 }); ground(c, e, "#96462F"); craters(c, e, "#7A3524"); };
