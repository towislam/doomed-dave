// Things drawn on top of the scene: survival clock, big captions, speech bubbles.
import { INK, WHITE, RED, CREAM, YELLOW, TAU, clamp, ease, back, at, oval, shape, text, measure, clockText, box, line } from "./art.mjs";
import { clockAt } from "./timeline.mjs";
const gap = s => s >= 5400 ? Math.round(s / 3600) + " H" : s >= 100 ? Math.round(s / 60) + " MIN" : Math.max(1, Math.round(s)) + " S";
export function clockLayout(W, H) { return H > W ? { x: W / 2, y: 252, r: 118 } : { x: 178, y: 172, r: 112 }; }
export function drawClock(c, tl, T, W, H) {
  if (tl.script.clear && clockAt(tl, T) == null) return; // clear style: no clock until the story gives a time
  const v = clockAt(tl, T), { x, y, r } = clockLayout(W, H), max = Math.max(...tl.clock.map(k => k.v), 1), frac = f => clamp(tl.script.clockScale === "log" ? Math.log(1 + f) / Math.log(1 + max) : f / max);
  const hit = tl.clock.findLast(k => (k.hit || k.gain) && k.t <= T && T - k.t < 1.3), first = tl.clock[0], intro = first ? clamp((T - first.t) / .3) : 0;
  const q = hit ? T - hit.t : 9, shake = hit?.hit && q < .4 ? Math.sin(q * 70) * 14 * (1 - q / .4) : 0, low = v != null && frac(v) < .2 && v > 0, s = (first && T >= first.t ? .7 + .3 * back(intro) : 1) * (low ? 1 + .035 * Math.sin(T * 12) : 1) * (hit?.gain && q < .5 ? 1 + .18 * Math.sin(q * Math.PI * 2) : 1);
  at(c, x + shake, y, s, shake * .004, () => {
    oval(c, 0, 0, r + 14, r + 14, INK, 0); oval(c, 0, 0, r - 20, r - 20, v === 0 ? "#FFC7C2" : CREAM, 0);
    const arc = (f0, f1, col, w = 30) => { c.beginPath(); c.arc(0, 0, r - 2, -TAU / 4 + f0 * TAU, -TAU / 4 + f1 * TAU); c.lineWidth = w; c.lineCap = "butt"; c.strokeStyle = col; c.stroke(); };
    const f = v == null ? 1 : frac(v); arc(0, 1, "#4A4852", 18); if (f > 0) arc(0, f, low ? RED : "#FF6B3D", 18);
    if (v == null) text(c, "?", 0, 40, 120, { lw: 0, fill: INK }); else { const str = clockText(v); text(c, str, 0, 24, str.length > 5 ? 50 : 66, { lw: 0, fill: low || v === 0 ? RED : INK, max: r * 1.42 }); text(c, tl.script.clockWord ?? "LEFT", 0, 56, 24, { lw: 0, fill: INK }); }
  });
  if (hit?.hit && q < 1.3) { // the lost piece snaps off and falls
    const i = tl.clock.indexOf(hit), was = i ? clockAt(tl, hit.t - .001) : max, f0 = frac(hit.v), f1 = Math.max(frac(was), f0 + .03), mid = -TAU / 4 + (f0 + f1) / 2 * TAU;
    c.save(); c.globalAlpha = 1 - ease((q - .9) / .4); c.translate(x + Math.cos(mid) * q * 170, y + Math.sin(mid) * q * 60 + 900 * q * q); c.rotate(q * 3 * (Math.cos(mid) > 0 ? 1 : -1));
    for (const [w, col] of [[44, INK], [18, RED]]) { c.beginPath(); c.arc(0, 0, r - 2, -TAU / 4 + f0 * TAU, -TAU / 4 + f1 * TAU); c.lineWidth = w; c.lineCap = "butt"; c.strokeStyle = col; c.stroke(); } c.restore();
    const lab = hit.label ?? "-" + gap(was - hit.v); if (lab) text(c, lab, H > W ? x + 285 : x + 270, y + 20 - q * 40, 62, { fill: RED, max: H > W ? 300 : 280 });
  } else if (hit?.gain) text(c, hit.label ?? "+" + gap(hit.v - (clockAt(tl, hit.t - .001) ?? 0)), H > W ? x + 285 : x + 270, y + 20 - q * 40, 62, { fill: "#5BD65B", max: 300 });
}
export function captions(tl) { // groups of up to three short words; clear style: a whole phrase of up to six words on two rows
  const out = [], most = tl.script?.clear ? 6 : 3, room = tl.script?.clear ? 30 : tl.wide ? 22 : 15; let g = null;
  for (const w of tl.words) { const len = g ? g.words.reduce((n, x) => n + x.w.length + 1, 0) + w.w.length : 0; if (!g || g.line !== w.line || g.words.length >= most || len > room || /[.!?,:;]["']?$/.test(g.words.at(-1).w)) out.push(g = { line: w.line, a: w.a, words: [] }); g.words.push(w); g.b = w.b; }
  if (most > 3) for (let i = 1; i < out.length; i++) { const p = out[i - 1], x = out[i]; while (p.line === x.line && x.words.length < 2 && p.words.length > 3 && !/[.!?,:;]["']?$/.test(p.words.at(-1).w)) { x.words.unshift(p.words.pop()); x.a = x.words[0].a; p.b = p.words.at(-1).b; } } // never one lonely word
  out.forEach((x, i) => { const n = out[i + 1]; x.end = n && n.a - x.b < .7 ? n.a : x.b + .35; }); return out;
}
export function drawCaption(c, caps, T, W, H, accent) {
  const g = caps.find(x => T >= x.a - .02 && T < x.end); if (!g) return;
  const tall = H > W; if (g.words.length > 3 || (tall && g.words.reduce((n, w) => n + w.w.length + 1, 0) > 16)) return twoRows(c, g, T, W, tall, accent);
  const y = tall ? 1440 : 1010, words = g.words.map(w => w.w.toUpperCase().replace(/[“”]/g, "").replace(/[.,;:…]+$/, "").replace(/’/g, "'")); let size = tall ? 112 : 84; const gap = size * .26;
  let w = words.reduce((n, x) => n + measure(c, x, size), 0) + gap * (words.length - 1); const k = Math.min(1, (tall ? 900 : 1300) / w), pop = .82 + .18 * back(clamp((T - g.a + .02) / .13));
  at(c, W / 2, y, k * pop, 0, () => { let x = -w / 2; g.words.forEach((q, i) => { const ww = measure(c, words[i], size), live = T >= q.a - .02; text(c, words[i], x, 0, size, { align: "left", lw: size * .27, fill: q.strong ? accent : live ? WHITE : "#D9D9DE" }); x += ww + gap; }); });
}
const clean = w => w.toUpperCase().replace(/[“”]/g, "").replace(/[.,;:…]+$/, "").replace(/’/g, "'");
function twoRows(c, g, T, W, tall, accent) { // splits where the two rows are most equal
  const words = g.words.map(w => clean(w.w)), size = tall ? 104 : 78, gap = size * .26, ww = words.map(w => measure(c, w, size)), wide = (a, b = words.length) => ww.slice(a, b).reduce((n, x) => n + x, 0) + gap * (b - a - 1);
  let cut = 1; for (let i = 1; i < words.length; i++) if (Math.max(wide(0, i), wide(i)) < Math.max(wide(0, cut), wide(cut))) cut = i;
  const k = Math.min(1, (tall ? 920 : 1300) / Math.max(wide(0, cut), wide(cut, words.length))), pop = .9 + .1 * back(clamp((T - g.a + .02) / .13));
  at(c, W / 2, tall ? 1400 : 950, k * pop, 0, () => [[0, cut], [cut, words.length]].forEach(([a, b], r) => { let x = -wide(a, b) / 2; for (let i = a; i < b; i++) { text(c, words[i], x, r * size * 1.14, size, { align: "left", lw: size * .27, fill: g.words[i].strong ? accent : T >= g.words[i].a - .02 ? WHITE : "#D9D9DE" }); x += ww[i] + gap; } }));
}
export function bubble(c, str, x, y, t, { size = 58, side = 1, fill = WHITE, W = 1080 } = {}) { // x,y = tip of the tail, near Dave's head
  const rows = str.toUpperCase().split("\n"), w = Math.max(...rows.map(r => measure(c, r, size))) + 70, h = rows.length * size * 1.08 + 46, k = back(clamp(t / .18));
  at(c, x, y, k, 0, () => { const bx = side > 0 ? Math.min(30, W - 50 - w - x) : Math.max(-30 - w, 50 - x), by = -h - 56; c.beginPath(); c.moveTo(0, 0); c.lineTo(side * 74, by + h - 6); c.lineTo(side * 134, by + h - 6); c.closePath(); c.fillStyle = fill; c.lineWidth = 13; c.strokeStyle = INK; c.lineJoin = "round"; c.stroke(); box(c, bx, by, w, h, 34, fill, 13); c.beginPath(); c.moveTo(6 * side, -10); c.lineTo(side * 80, by + h - 9); c.lineTo(side * 128, by + h - 9); c.closePath(); c.fill(); rows.forEach((r, i) => text(c, r, bx + w / 2, by + size * .98 + 12 + i * size * 1.08, size, { lw: 0, fill: INK })); });
}
