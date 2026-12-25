// Small drawing helpers shared by everything. All art in this project is drawn by this code.
import { createCanvas, GlobalFonts, Path2D } from "@napi-rs/canvas";
import { fileURLToPath } from "node:url";
GlobalFonts.registerFromPath(fileURLToPath(new URL("../assets/fonts/LuckiestGuy-Regular.ttf", import.meta.url)), "Lucky");
export { createCanvas, Path2D };
export const INK = "#1C1B22", WHITE = "#FFFFFF", RED = "#F0322B", YELLOW = "#FFC81E", CREAM = "#FFE07A", BLUE = "#35A7F2";
export const TAU = Math.PI * 2;
export const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, k) => a + (b - a) * k;
export const ease = k => { k = clamp(k); return k * k * (3 - 2 * k); };
export const back = k => { k = clamp(k) - 1; return 1 + 2.70158 * k ** 3 + 1.70158 * k ** 2; };
export const hash = n => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
export const wob = (t, seed = 0, f = 1) => Math.sin(t * TAU * f + seed * 5.1) * 0.6 + Math.sin(t * TAU * f * 1.7 + seed * 2.3) * 0.4;

const cache = new Map();
const path = d => { if (typeof d !== "string") return d; let p = cache.get(d); if (!p) cache.set(d, p = new Path2D(d)); return p; };
export function shape(c, d, fill, lw = 14, stroke = INK) {
  const p = path(d);
  c.lineCap = c.lineJoin = "round";
  if (fill) { c.fillStyle = fill; c.fill(p); }
  if (lw) { c.lineWidth = lw; c.strokeStyle = stroke; c.stroke(p); }
}
export const line = (c, pts, lw = 14, stroke = INK) => poly(c, pts, null, lw, stroke, false);
export function poly(c, pts, fill, lw = 14, stroke = INK, close = true) {
  c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); if (close) c.closePath(); paint(c, fill, lw, stroke);
}
export function curve(c, pts, fill, lw = 14, stroke = INK, close = true) { // smooth line through points
  const n = pts.length, at = i => close ? pts[(i + n) % n] : pts[clamp(i, 0, n - 1)];
  c.beginPath(); c.moveTo(...pts[0]);
  for (let i = 0; i < (close ? n : n - 1); i++) {
    const [a, b, d, e] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    c.bezierCurveTo(b[0] + (d[0] - a[0]) / 6, b[1] + (d[1] - a[1]) / 6, d[0] - (e[0] - b[0]) / 6, d[1] - (e[1] - b[1]) / 6, d[0], d[1]);
  }
  if (close) c.closePath(); paint(c, fill, lw, stroke);
}
export function oval(c, x, y, rx, ry, fill, lw = 14, stroke = INK, rot = 0) {
  c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); paint(c, fill, lw, stroke);
}
function paint(c, fill, lw, stroke) {
  c.lineCap = c.lineJoin = "round";
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (lw) { c.lineWidth = lw; c.strokeStyle = stroke; c.stroke(); }
}
export const rect = (c, x, y, w, h, fill) => { c.fillStyle = fill; c.fillRect(x, y, w, h); };
export function box(c, x, y, w, h, r, fill, lw = 14, stroke = INK) { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, fill, lw, stroke); }
export function at(c, x, y, s, rot, fn) { // draw fn moved, scaled and turned
  c.save(); c.translate(x, y); if (rot) c.rotate(rot); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(c); c.restore();
}
export function text(c, str, x, y, size, { fill = WHITE, stroke = INK, lw = size * 0.2, align = "center", max = 0 } = {}) {
  c.font = `${size}px Lucky`;
  if (max) { const w = c.measureText(str).width; if (w > max) { size *= max / w; lw *= max / w; c.font = `${size}px Lucky`; } }
  c.textAlign = align; c.textBaseline = "alphabetic"; c.lineJoin = "round";
  if (lw) { c.lineWidth = lw; c.strokeStyle = stroke; c.strokeText(str, x, y); }
  c.fillStyle = fill; c.fillText(str, x, y);
  return size;
}
export function measure(c, str, size) { c.font = `${size}px Lucky`; return c.measureText(str).width; }
// "2 min" style times. Used by the clock and thumbnails, so they always match.
export function clockText(s) {
  s = Math.max(0, s);
  if (s >= 86400 * 2) return `${Math.floor(s / 86400)} DAYS`;
  if (s >= 3600) return `${Math.floor(s / 3600)}:${String(Math.floor(s % 3600 / 60)).padStart(2, "0")}H`;
  if (s >= 10) s = Math.ceil(s - .001); if (s >= 10) return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  return s.toFixed(1);
}
