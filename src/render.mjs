// Makes a finished video from videos/<id>/. Use: node src/render.mjs <id> [--budget credits] [--frames 1.2,5] [--lines n] [--sheet]
import { spawn, execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync, rmSync, existsSync, readFileSync } from "node:fs";
import { once } from "node:events";
import { createCanvas, clamp, ease, at, rect, lerp } from "./art.mjs";
import { dave, headAt } from "./dave.mjs";
import { timeline, SIZE, ROOT } from "./timeline.mjs";
import { drawClock, drawCaption, captions, bubble } from "./hud.mjs";
import { SFX, AMBIENCE, music, wav, SR } from "./sound.mjs";
export const FPS = 30;
export function painter(tl) {
  const [W, H] = SIZE[tl.script.format]; tl.wide = W > H; const caps = captions(tl), cv = createCanvas(W, H), c = cv.getContext("2d"), sets = tl.mod.sets, accent = tl.script.accent ?? "#FFC81E", g = H > W ? 1235 : 880, S = H > W ? .64 : .5;
  return { W, H, cv, frame(T) {
    const sh = tl.shots.findLast(x => T >= x.a) ?? tl.shots[0], t0 = sh.t0 ?? sh.a, t = T - t0, d = sh.b - sh.a, tc = T - sh.a, u = clamp(tc / d), e = { W, H, cx: W / 2, g, t, T, u, d, tall: H > W, word: w => tl.lines.find(l => l.id === sh.line).words.find(q => q.w.toLowerCase().replace(/[^a-z0-9']/g, "") === w)?.a - t0 };
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; rect(c, 0, 0, W, H, "#000");
    const ds = [].concat((typeof sh.dave === "function" ? sh.dave(e) : sh.dave) ?? []), near = sh.alt % 2 === 1, spot = near ? sh.focus?.(e) ?? (ds[0] ? [ds[0].x ?? 0, (ds[0].y ?? 0) - (ds[0].s ?? S) * (ds[0].say ? 900 : 800)] : [0, H > W ? -640 : -480]) : null; let cam = sh.cam ?? {}; if (near) cam = { ...cam, z: sh.near ?? (!ds[0] && !sh.focus ? [1.08, 1.13] : ds[0]?.say ? [1.25, 1.32] : [1.4, 1.5]), x: spot[0], y: -spot[1], mid: false }; else if (sh.alt) cam = { ...cam, z: [1.12, 1.04] }; const [z0, z1] = [].concat(cam.z ?? [1, 1.06]), z = lerp(z0, z1 ?? z0, ease(u)) * (1 + .07 * (1 - clamp(tc / .16)) ** 2), sk = (cam.shake ?? 0) * (cam.fade ? 1 - clamp(tc / cam.fade) : 1), fx = W / 2 + (cam.x ?? 0), fy = cam.mid ? H / 2 : g - (cam.y ?? (H > W ? 640 : 480));
    c.save(); c.translate(W / 2 + Math.sin(T * 61) * sk, fy + Math.cos(T * 53) * sk); c.scale(z, z); if (cam.rot) c.rotate(cam.rot * Math.sin(T * 2)); c.translate(-fx, -fy);
    const set = sets[sh.set]; if (!set) throw new Error("Unknown set " + sh.set); set(c, e); c.globalAlpha = 1; sh.back?.(c, e); c.globalAlpha = 1;
    const bub = [];
    for (const o of ds) { const q = { t: T, s: S, ...o, x: W / 2 + (o.x ?? 0), y: g + (o.y ?? 0) }; dave(c, q); if (o.say) bub.push([o, q]); }
    sh.front?.(c, e); c.globalAlpha = 1;
    for (const [o, q] of bub) { const [hx, hy] = headAt(q), side = o.side ?? (hx > W * .55 ? -1 : 1); if (t >= (o.sayAt ?? .15)) bubble(c, o.say, hx + side * 150 * q.s, hy - 215 * q.s, t - (o.sayAt ?? .15), { size: o.saySize ?? (H > W ? 62 : 54), side, W }); }
    c.restore(); sh.over?.(c, e); c.globalAlpha = 1;
    drawClock(c, tl, T, W, H); drawCaption(c, caps, T, W, H, accent); return cv;
  } };
}
export function soundtrack(tl, file) {
  const n = Math.ceil(tl.end * SR), voice = new Float32Array(n), L = new Float32Array(n), R = new Float32Array(n);
  for (const l of tl.lines) { const raw = execFileSync("ffmpeg", ["-v", "error", "-i", l.file, "-af", `atempo=${l.tempo}`, "-ac", "1", "-ar", String(SR), "-f", "f32le", "-"], { maxBuffer: 1 << 29 }), a = new Float32Array(raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.byteLength)), from = Math.round(l.from * SR), len = Math.min(a.length - from, Math.round((l.to - l.from + .1) * SR)), o = Math.round(l.a * SR); for (let i = 0; i < len && o + i < n; i++) voice[o + i] += a[from + i] * Math.min(1, i / 300, (len - i) / 1500); }
  let e = 0; const duck = new Float32Array(n); for (let i = 0; i < n; i++) { const v = Math.abs(voice[i]); e = v > e ? v : e * .99992; duck[i] = 1 - .55 * Math.min(1, e * 6); }
  const add = (a, t, v, pan = 0) => { const o = Math.round(Math.max(0, t) * SR); for (let i = 0; i < a.length && o + i < n; i++) { L[o + i] += a[i] * v * (1 - pan * .4); R[o + i] += a[i] * v * (1 + pan * .4); } };
  const bed = music(tl.end, tl.script.music); for (let i = 0; i < n; i++) { const f = Math.min(1, (n - i) / (SR * .25)), m = bed[i] * .26 * duck[i] * f; L[i] += m; R[i] += m; }
  const amb = tl.mod.ambience ?? {}; for (const s of tl.shots) { const f = AMBIENCE[amb[s.set] ?? "none"]; if (!f) continue; const a = f(s.b - s.a + .1); for (let i = 0; i < a.length; i++) a[i] *= Math.min(1, i / 2400, (a.length - i) / 2400) * .5; add(a, s.a, .55); }
  tl.sfx.forEach((s, i) => { if (!SFX[s.n]) throw new Error("Unknown sound " + s.n); add(SFX[s.n](), s.t, s.v * .42, i % 2 ? .3 : -.3); });
  for (let i = 0; i < n; i++) { L[i] = Math.tanh((L[i] + voice[i]) * .9); R[i] = Math.tanh((R[i] + voice[i]) * .9); }
  writeFileSync(file, wav(L, R));
}
const LOCK = ROOT + "output/render.lock";
export async function render(id, { budget = 0, only, name = id } = {}) {
  mkdirSync(ROOT + "output/work", { recursive: true });
  if (existsSync(LOCK)) { const pid = +readFileSync(LOCK, "utf8"); let alive = true; try { process.kill(pid, 0); } catch { alive = false; } if (alive) throw new Error("Another render is running"); }
  writeFileSync(LOCK, String(process.pid));
  try {
    const tl = await timeline(id, { budget, only }), p = painter(tl), work = ROOT + "output/work/" + name, out = ROOT + `output/${name}.mp4`, N = Math.round(tl.end * FPS); soundtrack(tl, work + ".wav");
    const ff = spawn("nice", ["-n", "10", "ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgba", "-s", `${p.W}x${p.H}`, "-r", String(FPS), "-i", "-", "-i", work + ".wav", "-map", "0:v", "-map", "1:a", "-vf", "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p", "-c:v", "libx264", "-preset", "medium", "-crf", "19", "-threads", "5", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-g", "60", "-af", "loudnorm=I=-14:TP=-2.5:LRA=11", "-ar", "48000", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", "-t", String(N / FPS), out], { stdio: ["pipe", "inherit", "inherit"] });
    const done = once(ff, "close");
    for (let i = 0; i < N; i++) { const buf = p.frame(i / FPS).data(); if (!ff.stdin.write(Buffer.from(buf))) await once(ff.stdin, "drain"); }
    ff.stdin.end(); const [code] = await done; if (code) throw new Error("FFmpeg failed"); rmSync(work + ".wav");
    writeFileSync(ROOT + `output/${name}.timeline.json`, JSON.stringify({ id, end: tl.end, fps: FPS, format: tl.script.format, words: tl.words, shots: tl.shots.map(s => ({ a: s.a, b: s.b, line: s.line, set: s.set, dave: !!s.dave })), clock: tl.clock, captions: captions(tl).map(g => ({ a: g.a, b: g.end, text: g.words.map(w => w.w).join(" ") })) }));
    return { out, seconds: tl.end, tl };
  } finally { rmSync(LOCK, { force: true }); }
}
if (process.argv[1]?.endsWith("render.mjs")) {
  const [id, ...a] = process.argv.slice(2), opt = k => { const i = a.indexOf("--" + k); return i < 0 ? undefined : a[i + 1] ?? true; }, budget = +(opt("budget") ?? 0), only = opt("lines") ? +opt("lines") : undefined;
  if (opt("frames") || a.includes("--sheet")) {
    const tl = await timeline(id, { budget, only }), p = painter(tl), from = +(opt("from") ?? 0), n = +(opt("count") ?? 24), times = opt("frames") ? opt("frames").split(",").map(Number) : tl.shots.slice(from, from + n).map(s => s.a + Math.min(.75 * (s.b - s.a), 1.4));
    const cols = p.H > p.W ? 6 : 4, w = p.H > p.W ? 330 : 480, h = Math.round(w * p.H / p.W), cv = createCanvas(cols * w, Math.ceil(times.length / cols) * h), c = cv.getContext("2d");
    times.forEach((T, i) => c.drawImage(p.frame(T), i % cols * w, Math.floor(i / cols) * h, w, h)); writeFileSync(ROOT + `tmp/sheet-${id}.png`, cv.toBuffer("image/png")); console.log(`${tl.end.toFixed(1)}s, ${tl.shots.length} shots, longest ${Math.max(...tl.shots.map(s => s.b - s.a)).toFixed(1)}s, credits about ${tl.used}`);
  } else { const t0 = Date.now(), r = await render(id, { budget, only, name: opt("name") ?? id }); console.log(`${r.out.replace(ROOT, "")}: ${r.seconds.toFixed(1)}s video, made in ${((Date.now() - t0) / 1000).toFixed(0)}s, credits about ${r.tl.used}`); }
}
