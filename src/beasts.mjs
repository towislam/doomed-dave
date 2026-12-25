// Animals, dangers and other people. Side views face right unless noted. (0,0) is on the ground under the middle, or the centre for flying and swimming ones.
import { INK, WHITE, RED, YELLOW, BLUE, TAU, shape, line, curve, oval, poly, at, wob, lerp, hash } from "./art.mjs";
const S = (t, f = 1, p = 0) => Math.sin(t * TAU * f + p);
const eye = (c, x, y, r, angry = 1, dir = 1) => { oval(c, x, y, r, r, WHITE, r * .34); oval(c, x + r * .3 * dir, y + r * .1, r * .36, r * .36, INK, 0); if (angry) line(c, [[x - r * 1.2 * dir, y - r * 1.35], [x + r * 1.1 * dir, y - r * .6]], r * .5); };
const teeth = (c, pts, d, lw = 8) => { for (let i = 0; i < pts.length - 1; i++) { const [a, b] = [pts[i], pts[i + 1]]; poly(c, [a, b, [(a[0] + b[0]) / 2 + d[0], (a[1] + b[1]) / 2 + d[1]]], WHITE, lw); } };
const between = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => [lerp(a[0], b[0], i / n), lerp(a[1], b[1], i / n)]);

export function shark(c, t, { jaw = .5 + .5 * S(t, 1.3), body = "#6C8CA8" } = {}) {
  const k = S(t, 1.2) * 26, j = 30 + jaw * 80;
  shape(c, `M-300 0C-360 ${-30 + k} -400 ${-120 + k} -430 ${-150 + k}C-400 ${-60 + k} -400 ${20 + k} -440 ${110 + k}C-370 ${70 + k} -330 40 -300 20Z`, body, 16);
  shape(c, "M-40 -110C-40 -200 -70 -230 -110 -250C-10 -250 60 -190 80 -100Z", body, 16);
  shape(c, `M-320 10C-200 -130 100 -170 330 -30C290 -10 250 0 190 6L210 ${j + 20}C130 130 -140 130 -320 10Z`, body, 16);
  shape(c, `M-240 44C-120 60 60 60 150 40L206 ${j + 16}C110 124 -110 116 -240 44Z`, "#E8EEF3", 10);
  shape(c, `M328 -30C270 0 210 4 130 12L206 ${j + 18}C240 ${j - 10} 290 20 328 -30Z`, "#8E1B22", 12);
  teeth(c, between([300, -14], [140, 14], 6), [0, 34]); teeth(c, between([150, 24 + j * .4], [214, j + 6], 3), [24, -20]);
  shape(c, "M-20 70C-40 140 -80 170 -130 180C-120 130 -110 90 -100 60Z", body, 14);
  for (const x of [20, 50, 80]) shape(c, `M${x} -30C${x - 14} 0 ${x - 14} 20 ${x} 44`, null, 9);
  eye(c, 190, -52, 24);
}
export function trex(c, t, { jaw = .5 + .5 * S(t, .9), skin = "#6DB33F" } = {}) {
  const b = S(t, .9) * 8, d = "#4C8A2A";
  shape(c, `M-120 ${-330 + b}C-260 -330 -380 -300 -520 ${-400 + b * 3}C-430 -230 -280 -180 -120 -200Z`, skin, 18);
  const leg = (x, f) => shape(c, `M${x - 80} -250C${x - 110} -140 ${x + 10} -130 ${x - 20} -40L${x - 40} 0H${x + 90}C${x + 84} -26 ${x + 50} -36 ${x + 30} -40C${x + 60} -120 ${x + 110} -180 ${x + 70} -280Z`, f, 18);
  leg(-60, d);
  shape(c, `M-160 -330C-60 -420 40 -440 110 ${-560 + b}L210 -470C200 -330 140 -190 0 -180C-110 -170 -180 -230 -160 -330Z`, skin, 18);
  shape(c, "M196 -440C190 -330 130 -210 10 -194C90 -250 130 -330 150 -440Z", "#CFE8A9", 0);
  leg(40, skin);
  for (const x of [150, 190]) line(c, [[x, -340], [x + 70, -320], [x + 76, -280]], 24);
  at(c, 130, -560 + b, 1, -.06 + b * .003, () => {
    const j = jaw * .42; // lower jaw, then head
    at(c, 20, 10, 1, j, () => { shape(c, "M-40 -10C60 30 200 34 300 20C300 60 260 86 200 90C100 100 0 90 -50 50Z", skin, 18); teeth(c, between([90, 24], [280, 22], 6), [0, -32]); });
    shape(c, "M-60 40C-100 -60 -60 -170 40 -176C90 -180 130 -150 180 -140C260 -130 330 -110 330 -40C330 0 310 20 280 22C200 20 100 10 40 30Z", skin, 18);
    teeth(c, between([110, 18], [310, 14], 7), [0, 36]);
    oval(c, 296, -74, 8, 10, INK, 0); eye(c, 84, -100, 32);
  });
  for (const [x, y] of [[-60, -340], [-10, -380], [40, -300], [-110, -290], [60, -420]]) oval(c, x, y, 16, 11, d, 0);
}
export function volcano(c, t, { rock = "#7B4B3A", h = 620, w = 900, lava = 1, plume = "#5B5560" } = {}) {
  if (lava) { for (let i = 0; i < 12; i++) { const u = (t * .22 + i / 12) % 1, a = hash(i) - .5; oval(c, a * 90 + a * u * 620 + u * 60, -h - 20 - u * 620, 60 + u * 190, 50 + u * 160, i % 2 ? plume : "#77707C", 14); }
    for (let i = 0; i < 7; i++) { const u = (t * .9 + i / 7) % 1, a = (hash(i + 9) - .5) * 700; oval(c, a * u, -h - 380 * u + 640 * u * u, 20, 20, i % 2 ? "#FF7A1A" : RED, 10); } }
  shape(c, `M${-w / 2} 0C${-w * .3} ${-h * .25} ${-w * .2} ${-h * .8} -110 ${-h}C-60 ${-h + 30} 60 ${-h + 30} 110 ${-h}C${w * .2} ${-h * .8} ${w * .3} ${-h * .25} ${w / 2} 0Z`, rock, 18);
  if (lava) shape(c, `M-108 ${-h}C-60 ${-h + 30} 60 ${-h + 30} 108 ${-h}C124 ${-h + 70} 128 ${-h + 130} 100 ${-h + 150}C70 ${-h + 140} 80 ${-h + 80} 50 ${-h + 90}C20 ${-h + 100} 50 ${-h + 260} 10 ${-h + 290}C-30 ${-h + 270} -10 ${-h + 120} -40 ${-h + 110}C-70 ${-h + 110} -60 ${-h + 200} -100 ${-h + 190}C-130 ${-h + 150} -126 ${-h + 70} -108 ${-h}Z`, "#FF7A1A", 14);
}
export function tornado(c, t, { h = 900, w = 520, fill = "#7D8FA3", dark = "#5C6C80", debris = true } = {}) {
  const n = 11, X = v => S(t, .5, v * 4) * 40 * (1 - v) + S(t, .9, v * 6) * 16, W = v => w * (.1 + .9 * v ** 1.5) / 2;
  const L = [], R = []; for (let i = 0; i <= n; i++) { const v = i / n; L.push([X(v) - W(v), -h * v]); R.unshift([X(v) + W(v), -h * v]); }
  if (debris) bits(0);
  curve(c, [...L, ...R], fill, 18);
  for (let i = 1; i < n; i++) { const v = (i + (t * 1.4) % 1 - .5) / n, x = X(v), q = W(v) * .92; c.beginPath(); c.ellipse(x, -h * v, q, 10 + q * .13, 0, .25, Math.PI - .5); c.lineWidth = 13; c.strokeStyle = i % 2 ? dark : INK; c.stroke(); }
  if (debris) bits(1);
  function bits(front) { for (let i = 0; i < 12; i++) { const v = .08 + hash(i) * .8, a = t * (3.4 + hash(i + 3)) + i * 2; if ((Math.sin(a) > 0) != !!front) continue; at(c, X(v) + Math.cos(a) * (W(v) + 70), -h * v + Math.sin(a) * 26, 1, a * 2, () => i % 3 ? box4(c, 34, 14) : oval(c, 0, 0, 15, 15, "#6DB33F", 8)); } }
}
const box4 = (c, w, h) => poly(c, [[-w, -h], [w, -h], [w, h], [-w, h]], "#B5793C", 9);
const four = (c, t, { body, back, belly, legs = "#000", speed = 1.6, move = 1 }) => { for (const [x, p] of legs) { const k = S(t, speed, p) * 46 * move; line(c, [[x, -150], [x + k * .4, -74], [x + k, -8]], 52); line(c, [[x, -150], [x + k * .4, -74], [x + k, -8]], 24, body); } };
export function sabre(c, t, { move = 1, jaw = .7, fur = "#D99A4E" } = {}) {
  shape(c, `M-210 -230C-260 -250 -290 -240 -300 ${-280 + S(t, 1.5) * 20}`, null, 50); shape(c, `M-210 -230C-260 -250 -290 -240 -300 ${-280 + S(t, 1.5) * 20}`, null, 24, fur);
  four(c, t, { body: "#B97B35", legs: [[-120, 2], [130, 5]], move });
  shape(c, "M-230 -210C-230 -290 -120 -290 -20 -280C70 -310 180 -330 220 -260C230 -180 170 -130 60 -130C-60 -120 -230 -110 -230 -210Z", fur, 18);
  four(c, t, { body: fur, legs: [[-170, 0], [170, 3.4]], move });
  for (const x of [-130, -70, -10]) line(c, [[x, -276], [x + 16, -226]], 14, "#8A5520");
  at(c, 240, -300, 1, S(t, .8) * .05, () => { at(c, 0, 20, 1, jaw * .5, () => shape(c, "M-10 0C40 30 90 30 120 10C116 50 60 70 10 56Z", fur, 15));
    poly(c, [[-60, -70], [-66, -128], [-14, -96]], fur, 15); shape(c, "M-90 0C-100 -90 0 -110 50 -80C100 -70 140 -50 136 -8C130 26 60 24 20 24C-30 50 -84 40 -90 0Z", fur, 18);
    poly(c, [[70, 14], [100, 12], [80, 108]], WHITE, 11); poly(c, [[106, 10], [128, 4], [116, 88]], WHITE, 11); oval(c, 128, -34, 14, 11, INK, 0); eye(c, 40, -44, 20); });
}
export function mammoth(c, t, { fur = "#8A5A35", move = 1 } = {}) {
  const b = S(t, .7) * 8;
  for (const [x, p] of [[-160, 0], [130, 2]]) { const k = S(t, .8, p) * 26 * move; line(c, [[x, -240], [x + k, -30]], 120); line(c, [[x, -240], [x + k, -30]], 88, "#6B4326"); }
  shape(c, `M-320 -240C-340 -480 -160 -560 0 ${-560 + b}C60 -660 220 -660 270 ${-530 + b}C320 -430 260 -330 190 -300L150 -200L110 -240L70 -170L20 -220L-30 -160L-80 -215L-140 -160L-190 -220L-250 -170Z`, fur, 20);
  for (const [x, p] of [[-230, 3], [60, 5]]) { const k = S(t, .8, p) * 26 * move; line(c, [[x, -240], [x + k, -30]], 120); line(c, [[x, -240], [x + k, -30]], 88, fur); }
  shape(c, `M250 -470C330 -430 330 -260 ${300 + b * 2} -150C290 -90 340 -70 370 -110`, null, 100); shape(c, `M250 -470C330 -430 330 -260 ${300 + b * 2} -150C290 -90 340 -70 370 -110`, null, 66, fur);
  shape(c, "M230 -370C250 -220 370 -190 440 -330C400 -270 310 -270 280 -390Z", "#FFF3DC", 15); shape(c, "M60 -560C0 -540 0 -430 60 -400C120 -420 120 -520 60 -560Z", "#6B4326", 16); eye(c, 200, -480, 22);
}
export function wolf(c, t, { move = 1, fur = "#7C8794", back = "#59636F", jaw = .5 } = {}) {
  at(c, 0, 0, .8, 0, () => { shape(c, "M-200 -230C-280 -240 -330 -200 -350 -140C-280 -170 -220 -170 -190 -190Z", fur, 18); four(c, t, { body: back, legs: [[-110, 2], [120, 5]], speed: 2.2, move });
    shape(c, "M-220 -220C-200 -280 -60 -270 40 -280C120 -330 210 -300 200 -230C190 -160 80 -140 -20 -150C-120 -140 -230 -140 -220 -220Z", fur, 18); four(c, t, { body: fur, legs: [[-160, 0], [150, 3.4]], speed: 2.2, move });
    at(c, 210, -310, 1, 0, () => { at(c, 10, 10, 1, jaw * .5, () => shape(c, "M0 0L130 10C120 40 40 50 0 36Z", fur, 14)); poly(c, [[-60, -50], [-50, -130], [0, -70]], fur, 15); poly(c, [[-14, -60], [14, -128], [44, -56]], fur, 15); shape(c, "M-80 0C-80 -80 20 -90 60 -50L160 -24C170 10 60 24 20 24C-20 50 -80 40 -80 0Z", fur, 17); teeth(c, between([70, 14], [150, 0], 3), [0, 26], 7); oval(c, 158, -18, 13, 11, INK, 0); eye(c, 34, -34, 17); }); });
}
export function angler(c, t, { jaw = .5 + .5 * S(t, .8) } = {}) {
  shape(c, `M-190 0C-250 -30 -290 -80 -320 -90C-300 -20 -300 30 -324 ${90 + S(t, 1.4) * 14}C-280 70 -230 40 -190 20Z`, "#4A3F6B", 14);
  shape(c, `M150 -60C120 -170 -120 -190 -210 0C-140 150 80 190 170 ${80 + jaw * 40}C120 70 60 40 40 10C70 -20 120 -40 150 -60Z`, "#5B4E85", 16);
  teeth(c, between([148, -56], [44, 6], 5), [16, 40]); teeth(c, between([52, 26], [166, 76 + jaw * 40], 5), [22, -44]);
  shape(c, `M20 -140C40 -260 150 -270 200 ${-200 + S(t, .7) * 14}`, null, 12); const y = -196 + S(t, .7) * 14; c.globalAlpha = .35; oval(c, 204, y, 70 + S(t, 2) * 8, 70 + S(t, 2) * 8, "#FFF6A8", 0); c.globalAlpha = 1; oval(c, 204, y, 24, 24, "#FFF6A8", 10);
  eye(c, 30, -84, 24); shape(c, "M-60 20C-90 60 -130 60 -150 40", null, 11);
}
export function snake(c, t, { fill = "#7FB03B", len = 5 } = {}) { const p = []; for (let i = 0; i <= 24; i++) p.push([-300 + i * 22, -26 + S(t, 1.2, i * .5) * 26]); curve(c, p, null, 62, INK, false); curve(c, p, null, 38, fill, false); const e = p.at(-1); at(c, e[0] + 20, e[1], 1, 0, () => { if (S(t, 3) > 0) line(c, [[50, 0], [84, -8]], 7, RED); oval(c, 0, -6, 54, 36, fill, 14); eye(c, 16, -20, 12); }); }
// Another stick person, so scenes are not empty. Coloured head, own hair. Pose names are Dave's.
export const people = { tribe: { tint: "#E9B78B", hair: "wild" }, roman: { tint: "#F2CDA8", hair: "short" } };

export function hyena(c, t, o = {}) { wolf(c, t, { fur: "#B8935C", back: "#8A6A3E", ...o }); at(c, 0, 0, .8, 0, () => { for (const [x, y, r] of [[-170, -215, 14], [-110, -235, 17], [-60, -200, 15], [-10, -240, 17], [40, -205, 15], [90, -245, 14], [130, -200, 13], [-130, -180, 11]]) oval(c, x, y, r, r * .85, "#5B4023", 0); for (let i = 0; i < 6; i++) line(c, [[20 + i * 26, -284 - i * 5], [2 + i * 26, -318 - i * 5]], 14, "#5B4023"); }); }
export function bear(c, t, { jaw = .4, fur = "#6E4A32", move = 1, sleep = false } = {}) { // big quiet mountain of a bear, looks right
  const b = S(t, .4) * 7;
  four(c, t, { body: "#523524", legs: [[-150, 2], [150, 5]], move, speed: .8 }); for (const x of [-190, 120]) { line(c, [[x, -200], [x, -26]], 124); line(c, [[x, -200], [x, -26]], 90, "#5E3F2A"); }
  shape(c, `M-330 -200C-360 -400 -200 ${-470 + b} -40 ${-450 + b}C60 -520 240 -500 280 -380C310 -250 240 -150 80 -140C-80 -120 -310 -90 -330 -200Z`, fur, 20); for (const x of [-110, 210]) { const k = S(t, .7, x) * 14 * move; line(c, [[x, -190], [x + k, -26]], 128); line(c, [[x, -190], [x + k, -26]], 94, fur); }
  at(c, 300, -390 + b, 1, sleep ? .3 : S(t, .6) * .04, () => { oval(c, -70, -110, 40, 40, fur, 17); oval(c, 50, -122, 40, 40, fur, 17); at(c, 40, 60, 1, jaw * .5, () => shape(c, "M-20 0L130 4C130 60 30 66 -10 40Z", "#523524", 16)); oval(c, 0, -20, 138, 122, fur, 19); shape(c, "M50 -40C100 -60 190 -40 196 10C196 60 90 74 46 60Z", "#A27A58", 16); teeth(c, between([80, 60], [180, 44], 3), [0, 30], 7); oval(c, 182, -14, 24, 18, INK, 0); if (sleep) shape(c, "M0 -44C14 -30 34 -30 48 -44", null, 13); else eye(c, 26, -50, 22); });
}
export function babymammoth(c, t) { const b = Math.abs(S(t, 1.4)) * 10; for (const x of [-60, 50]) { line(c, [[x, -70], [x, -14]], 62); line(c, [[x, -70], [x, -14]], 38, "#A8703F"); } at(c, 0, -b, 1, 0, () => { const p = []; for (let i = 0; i < 26; i++) { const a = i / 26 * TAU, r = i % 2 ? 142 : 124; p.push([Math.cos(a) * r, -160 + Math.sin(a) * r]); } poly(c, p, "#C08850", 15); shape(c, "M96 -150C150 -140 150 -70 186 -84", null, 58); shape(c, "M96 -150C150 -140 150 -70 186 -84", null, 34, "#C08850"); oval(c, -24, -150, 34, 48, "#A8703F", 12); for (const x of [34, 88]) { oval(c, x, -190, 24, 28, WHITE, 11); oval(c, x + 5, -186, 13, 16, INK, 0); oval(c, x + 9, -192, 5, 5, WHITE, 0); } shape(c, "M40 -130C52 -116 70 -116 80 -128", null, 9); for (const k of [-16, 0, 16]) line(c, [[k, -290], [k * 2, -326]], 13); }); }
