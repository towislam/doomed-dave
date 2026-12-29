// Turns a script plus voice timings into one timeline: words, shots, sounds and the survival clock.
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { speak, cost, cached, MODELS } from "./voice.mjs";
export const ROOT = process.env.DAVE_ROOT ? process.env.DAVE_ROOT.replace(/\/?$/, "/") : fileURLToPath(new URL("../", import.meta.url)); // DAVE_ROOT: only for tests
export const SIZE = { short: [1080, 1920], long: [1920, 1080], clip: [1080, 1920], cut: [1080, 1920] };
export const readJson = p => JSON.parse(readFileSync(ROOT + p, "utf8"));
export const spoken = s => s.replace(/\*/g, "");
const plain = s => s.toLowerCase().replace(/[^a-z0-9']/g, "");
export function loadScript(id) { const s = readJson(`videos/${id}/script.json`); s.id = id; return s; }
export const modelFor = s => MODELS[s.voice ?? (s.format === "short" ? "short" : "long")];
export function voiceCost(s) { const m = modelFor(s); return s.lines.reduce((n, l) => n + (cached(spoken(l.say), m) ? 0 : cost(spoken(l.say), m)), 0); }
export async function timeline(id, { budget = 0, only } = {}) {
  const s = loadScript(id), model = modelFor(s), lines = only ? s.lines.slice(0, only) : s.lines, tempo = s.tempo ?? (s.format === "long" ? 1.06 : 1.18), words = [], out = []; let T = s.lead ?? .12, left = budget;
  for (const l of lines) {
    const text = spoken(l.say), v = await speak(text, model, { budget: left, video: id }); if (v.fresh) left -= cost(text, model);
    if (v.words) v.words = v.words.map(w => ({ ...w, a: w.a / tempo, b: w.b / tempo }));
    if (!v.words) throw new Error("No word times for: " + text);
    const strong = l.say.replace(/\[[^\]]*\]/g, "").split(/\s+/).filter(Boolean).map(w => w.includes("*"));
    const a = Math.max(0, v.words[0].a - .04), b = v.words.at(-1).b + .12;
    const ws = v.words.map((w, i) => ({ w: w.w, a: T + w.a - a, b: T + w.b - a, strong: !!strong[i], line: l.id }));
    words.push(...ws); out.push({ ...l, text, a: T, b: T + b - a, file: v.file, tempo, from: a, to: b, words: ws }); T += b - a + (l.pause ?? .15);
  }
  const end = T + (only ? .3 : s.tail ?? .5);
  const when = (line, on, nth = 1) => { const L = out.find(l => l.id === line); if (!L) return null; if (on == null) return L.a; if (typeof on === "number") return L.a + on; if (on === "end") return L.b; let n = 0; for (const w of L.words) if (plain(w.w) === plain(on) && ++n === nth) return w.a; throw new Error(`${id}: word "${on}" is not in line "${line}"`); };
  const mod = await import(pathToFileURL(ROOT + `videos/${id}/shots.mjs`).href), shots = [];
  for (const L of out) { const list = mod.shots[L.id]; if (!list) throw new Error(`${id}: no pictures for line "${L.id}"`); list.forEach((sh, i) => shots.push({ ...sh, line: L.id, a: i || sh.on != null ? when(L.id, sh.on, sh.nth) - (i ? .06 : 0) : L.a })); }
  shots.sort((x, y) => x.a - y.a); if (shots[0]) shots[0].a = 0; shots.forEach((x, i) => x.b = shots[i + 1]?.a ?? end);
  const clock = (s.clock ?? []).map(k => ({ ...k, t: when(k.line, k.on, k.nth) })).filter(k => k.t != null).sort((x, y) => x.t - y.t);
  const sfx = []; for (const x of shots) for (const q of [].concat(x.sfx ?? [])) { const o = typeof q === "string" ? { n: q } : q; sfx.push({ n: o.n, v: o.v ?? 1, t: o.on ? when(x.line, o.on, o.nth) : x.a + (o.at ?? 0) }); }
  for (const k of clock) if (k.hit) sfx.push({ n: "crack", v: .8, t: k.t }); for (const k of clock) if (k.gain) sfx.push({ n: "ding", v: 1, t: k.t });
  for (const x of shots.slice(1)) if (!x.sfx && !x.quiet) sfx.push({ n: "whoosh", v: .22, t: x.a - .1 });
  // long videos: a picture that stays too long gets extra camera angles, cut on a word
  if (s.autoCut) for (let i = 0; i < shots.length; i++) { const x = shots[i], n = Math.ceil((x.b - x.a) / s.autoCut); if (n < 2 || x.alt || x.whole) continue; const cuts = []; for (let k = 1; k < n; k++) { const want = x.a + (x.b - x.a) * k / n, w = words.map(q => q.a - .05).filter(q => q > (cuts.at(-1) ?? x.a) + 1.1 && q < x.b - 1.1).sort((p, q) => Math.abs(p - want) - Math.abs(q - want))[0]; cuts.push(w ?? want); } const ends = [...cuts, x.b]; x.b = cuts[0]; x.alt = 0; shots.splice(i + 1, 0, ...cuts.map((a, k) => ({ ...x, sfx: undefined, a, b: ends[k + 1], t0: x.a, alt: k + 1 }))); i += cuts.length; }
  return { id, script: s, lines: out, words, shots, clock, sfx, end, mod, model, used: budget - left };
}
export function clockAt(tl, T) { // seconds left on the survival clock, or null before it starts
  const K = tl.clock; let i = -1; while (K[i + 1] && K[i + 1].t <= T) i++; if (i < 0) return null; const a = K[i], b = K[i + 1];
  if (b && !b.hit && !b.gain) return a.v + (b.v - a.v) * (T - a.t) / (b.t - a.t);
  if (b?.before != null) return a.v + (b.before - a.v) * (T - a.t) / (b.t - a.t);
  return Math.max(0, a.v - (T - a.t) * (a.rate ?? (a.v > 0 && a.v < 7200 ? 1 : 0)));
}
