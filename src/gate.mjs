// The quality gate. Nobody reviews the videos, so anything doubtful fails. Use: node src/gate.mjs <id> [<id>...]
import { createHash } from "node:crypto";
import { execFileSync, spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync, statSync } from "node:fs";
import { ROOT, SIZE, readJson, loadScript, spoken } from "./timeline.mjs";
import { listen } from "./listen.mjs";
export const sha = s => createHash("sha256").update(s).digest("hex").slice(0, 16);
export const scriptHash = id => { const s = readJson(`videos/${id}/script.json`); return sha(JSON.stringify([s.title, s.lines]) + readFileSync(ROOT + `videos/${id}/sources.json`, "utf8") + readFileSync(ROOT + `videos/${id}/post.json`, "utf8")); };
export const wordsHash = s => sha(JSON.stringify([s.clear ?? null, s.lines.map(l => l.say)]));
export const fileHash = f => createHash("sha256").update(readFileSync(f)).digest("hex").slice(0, 24);
const LIMIT = { short: [25, 46], clip: [20, 88], long: [470, 640], cut: [20, 60] };
const NUM = /\d|\b(two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|fourteen|fifteen|eighteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand|million|percent|half|twice|double)\b/i;
const BANNED = /\b(suicide|self-harm|overdose|cocaine|heroin|vape|bulimi|anorexi|gore|corpse|behead|smash that like|like and subscribe|follow for more)\b/i;
const toks = s => s.toLowerCase().replace(/’/g, "'").replace(/[^a-z0-9' ]/g, " ").split(/\s+/).filter(Boolean);
const grams = (w, n) => new Set(w.slice(n - 1).map((_, i) => w.slice(i, i + n).join(" ")));
const overlap = (a, b) => { let k = 0; for (const x of a) if (b.has(x)) k++; return k / Math.max(1, Math.min(a.size, b.size)); };
const W2D = { zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19, twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90 };
// make "sixty" and "60", "kilometres" and "kilometers" look the same before comparing
const heard = list => list.flatMap(x => toks(x.w.replace(/(\d),(\d)/g, "$1$2").replace(/%/g, " percent").replace(/°C?/g, " degrees")).map(w => ({ w, a: x.a }))).flatMap(x => { const n = +x.w; if (!Number.isInteger(n) || x.w === "") return [x]; const o = []; let r = n; if (r >= 1000) { o.push(...String(Math.floor(r / 1000)).split(" "), "thousand"); r %= 1000; } if (r >= 100) { o.push(String(Math.floor(r / 100)), "hundred"); r %= 100; } if (r >= 20) { o.push(String(r - r % 10)); if (r % 10) o.push(String(r % 10)); } else if (r || !n) o.push(String(r)); return o.map(w => ({ w, a: x.a })); }).map(x => ({ ...x, w: String(W2D[x.w] ?? x.w).replace(/'(re|s|ll|ve|d|t)$/, "").replace(/metres?$/, "meter").replace(/meters$/, "meter").replace(/our$/, "or").replace(/s$/, "") }));
function align(A, B) { // longest matching sequence, returns pairs
  const n = A.length, m = B.length, d = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1)); for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) d[i][j] = A[i].w === B[j].w ? d[i + 1][j + 1] + 1 : Math.max(d[i + 1][j], d[i][j + 1]);
  const p = []; let i = 0, j = 0; while (i < n && j < m) A[i].w === B[j].w ? p.push([A[i++], B[j++]]) : d[i + 1][j] >= d[i][j + 1] ? i++ : j++; return p;
}
// A video must never sound cut off: the last sentence is complete, really spoken, and followed by a short moment of picture
const HANGING = /\b(because|and|but|or|so|if|when|while|until|unless|although|before|after|than|the|a|an|to|of|with|for|from|by|his|her|its|their|your|my)[.!?]+$/i;
export const ending = say => { const t = spoken(say).trim(), bad = []; if (!/[^.\s][.!?]$/.test(t)) bad.push("the last line is not a finished sentence"); else if (HANGING.test(t)) bad.push("the last sentence stops on a joining word"); return bad; };
export function endSound(A, B, words, dur) { const bad = [], last = A.at(-1).w; if (!B.slice(-4).some(x => x.w === last || x.w.startsWith(last) || last.startsWith(x.w) && x.w.length > 2)) bad.push(`the last word "${last}" is not heard at the end`); if (dur - words.at(-1).b < .5) bad.push("the video stops too soon after the last word"); return bad; }
// Clear Shorts (owner, 2 Jan 2027: viewers did not understand the videos). One question, one answer, calm speech, and a stranger who can retell it.
export const CLEAR = { words: [65, 110], perMinute: 165, clock: 3, easy: 7, confusing: 4, places: 5 };
export function checkClear(id) {
  const s = loadScript(id), bad = [], say = s.lines.map(l => spoken(l.say).replace(/\[[^\]]*\]/g, " ")).join(" ").split(/\s+/).filter(Boolean).length; if (s.format !== "short") return bad;
  if (!s.clear?.idea || !s.clear?.answer) return ["no clear.idea and clear.answer: write the one thing the viewer should understand"];
  if (say < CLEAR.words[0] || say > CLEAR.words[1]) bad.push(`${say} words: a clear Short has ${CLEAR.words.join(" to ")}`); if ((s.tempo ?? 9) > 1.2) bad.push("the voice is sped up too much (tempo at most 1.2)");
  if ((s.clock ?? []).length > CLEAR.clock || s.clock?.some(k => k.gain)) bad.push("the clock only counts down, with at most 3 changes");
  const f = `videos/${id}/stranger.json`; if (!existsSync(ROOT + f)) bad.push("no stranger test"); else { const t = readJson(f); if (t.words !== wordsHash(s)) bad.push("words changed after the stranger test"); else if (t.pass !== true) bad.push("stranger test failed: " + t.problems.join("; ")); }
  return bad;
}
export function checkText(id) {
  const bad = [], s = loadScript(id), src = existsSync(ROOT + `videos/${id}/sources.json`) ? readJson(`videos/${id}/sources.json`) : [], ids = new Set(src.map(x => x.id));
  for (const l of s.lines) { for (const c of l.claims ?? []) if (!ids.has(c)) bad.push(`claim without a source: ${c} (${l.id})`); if (NUM.test(spoken(l.say)) && !l.claims?.length && !l.estimate && !l.joke) bad.push(`number without a source or estimate mark: "${spoken(l.say)}"`); if (BANNED.test(l.say)) bad.push("banned words: " + l.id); if (l.estimate && !/\b(guess|estimate|about|call it|give|maybe|probably|roughly)\b/i.test(l.say)) bad.push(`estimate not said as an estimate: ${l.id}`); }
  const f = `videos/${id}/sources-check.json`; if (!existsSync(ROOT + f)) bad.push("sources were never opened and checked"); else { const c = readJson(f); if (c.sources !== sha(JSON.stringify(src))) bad.push("sources changed after they were checked"); for (const [k, v] of Object.entries(c.results)) if (v !== "found") bad.push(`source ${k}: ${v}`); }
  const fc = `videos/${id}/factcheck.json`; if (!existsSync(ROOT + fc)) bad.push("no separate fact check"); else { const c = readJson(fc); if (c.script !== scriptHash(id)) bad.push("text changed after the fact check"); if (c.pass !== true) bad.push("fact check failed: " + (c.problems ?? []).map(p => p.problem ?? p).join("; ")); }
  if (!/\b(you|your|you're)\b/i.test(s.lines[0].say)) bad.push('first line does not say "you"'); if (toks(s.lines[0].say).length > 22) bad.push("first line is too long");
  bad.push(...ending(s.lines.at(-1).say)); if (s.lines.length < 6) bad.push("script too short"); if (!s.clock?.length && !s.clear) bad.push("no survival clock"); /* clear Shorts show it only when the story gives a time, see DECISIONS.md */ if (!/dave/i.test(s.lines.map(l => l.say).join(" "))) bad.push("Dave is missing");
  bad.push(...checkClear(id));
  // too close to an earlier video?
  const mine = toks(s.lines.map(l => spoken(l.say)).join(" ").replace(/dave has a plan/gi, "")), g = grams(mine, 4);
  for (const o of readdirSync(ROOT + "videos")) { if (o === id || o === s.from || !existsSync(ROOT + `videos/${o}/script.json`)) continue; const q = loadScript(o); if (q.from === id || (s.from && q.from === s.from && q.title !== s.title)) continue; const k = overlap(g, grams(toks(q.lines.map(l => spoken(l.say)).join(" ").replace(/dave has a plan/gi, "")), 4)); if (k > .12) bad.push(`script too close to "${o}" (${Math.round(k * 100)}%)`); if (overlap(new Set(toks(s.topic)), new Set(toks(q.topic))) > .7) bad.push(`same topic as "${o}"`); if (q.title === s.title) bad.push(`same title as "${o}"`); if (q.accent === s.accent && q.music?.seed === s.music?.seed) bad.push(`same look and music as "${o}"`); }
  return bad;
}
export function checkPost(id) {
  const bad = [], s = loadScript(id), f = `videos/${id}/post.json`; if (!existsSync(ROOT + f)) return ["no titles and captions"]; const p = readJson(f), need = s.format === "long" ? ["youtube"] : s.format === "clip" ? ["facebook"] : ["youtube", "instagram", "tiktok", "facebook"], text = {};
  for (const a of need) { const x = p[a]; if (!x) { bad.push(`${a}: text missing`); continue; } const cap = (x.caption ?? x.description ?? "").trim(), tags = x.hashtags ?? []; text[a] = cap; if (!cap) bad.push(`${a}: empty text`); if (BANNED.test(cap + (x.title ?? ""))) bad.push(`${a}: banned words`); if (tags.some(t => !/^#[A-Za-z0-9]+$/.test(t)) || new Set(tags.map(t => t.toLowerCase())).size !== tags.length) bad.push(`${a}: broken or repeated hashtag`);
    if (a === "youtube") { if (!x.title || x.title.length > 100 || x.title.length < 10) bad.push("youtube: title length"); if (/[<>]/.test(x.title + cap)) bad.push("youtube: < or > is not allowed"); if (youtubeText(id).length > 4900) bad.push("youtube: description too long"); if (x.chapters && !chapters(id).length) bad.push("youtube: chapters are wrong (at least 3, each 10 seconds or longer, real line ids)"); if (/[<>]/.test((x.chapters ?? []).map(c => c.title).join())) bad.push("youtube: < or > in a chapter"); if (/https?:|\bsources?\b|\bestimates?\b/i.test(cap)) bad.push("youtube: no sources, links or estimate notes in the description"); if ((x.tags ?? []).join(",").length > 480) bad.push("youtube: too many tags"); if (tags.length > 5) bad.push("youtube: too many hashtags"); }
    else { if (tags.length < 3 || tags.length > 5) bad.push(`${a}: needs 3 to 5 hashtags`); if (!cap.includes("?")) bad.push(`${a}: no question for comments`); if (cap.length + tags.join(" ").length > 2000) bad.push(`${a}: too long`); } }
  const v = Object.entries(text); for (let i = 0; i < v.length; i++) for (let j = i + 1; j < v.length; j++) if (overlap(grams(toks(v[i][1]), 3), grams(toks(v[j][1]), 3)) > .35) bad.push(`${v[i][0]} and ${v[j][0]} text is nearly the same`);
  for (const o of readdirSync(ROOT + "videos")) if (o !== id && existsSync(ROOT + `videos/${o}/post.json`)) { const q = readJson(`videos/${o}/post.json`); for (const a of need) if (p[a]?.hashtags && a !== "youtube" && q[a]?.hashtags && [...q[a].hashtags].sort().join() === [...p[a].hashtags].sort().join()) bad.push(`${a}: same hashtag block as "${o}"`); }
  return bad;
}
// Sources go to the owner on Telegram, never into the post
// Chapters of a long video: post.json names the first line of each part, the finished video gives the time. YouTube wants 0:00 first, at least 3, each 10 seconds or longer.
export function chapters(id) {
  const c = readJson(`videos/${id}/post.json`).youtube?.chapters, f = ROOT + `output/${id}.timeline.json`; if (!c?.length || !existsSync(f)) return [];
  const t = JSON.parse(readFileSync(f, "utf8")), list = c.map(x => ({ title: x.title.trim(), t: t.words.find(w => w.line === x.line)?.a })); if (list[0].t != null) list[0].t = 0;
  const ends = [...list.slice(1).map(x => x.t), t.end]; if (list.length < 3 || list.some((x, i) => x.t == null || !(Math.floor(ends[i]) - Math.floor(x.t) >= 10))) return [];
  return list.map(x => `${Math.floor(x.t / 60)}:${String(Math.floor(x.t % 60)).padStart(2, "0")} ${x.title}`);
}
export const youtubeText = id => { const p = readJson(`videos/${id}/post.json`).youtube, c = chapters(id); return [p.description.trim(), ...(c.length ? [c.join("\n")] : []), p.hashtags.join(" ")].join("\n\n"); };
export const fullCaption = (id, app) => { const x = readJson(`videos/${id}/post.json`)[app]; return `${x.caption.trim()}\n\n${x.hashtags.join(" ")}`; };
export function checkPicture(id, file) {
  const bad = [], info = {}, s = loadScript(id), [W, H] = SIZE[s.format], tl = JSON.parse(readFileSync(file.replace(/\.mp4$/, ".timeline.json"), "utf8"));
  const pr = JSON.parse(execFileSync("ffprobe", ["-v", "error", "-show_streams", "-show_format", "-of", "json", file])), v = pr.streams.find(x => x.codec_type === "video"), a = pr.streams.find(x => x.codec_type === "audio"), dur = +pr.format.duration; info.seconds = +dur.toFixed(1); info.mb = +(statSync(file).size / 1e6).toFixed(1);
  if (!v || v.width !== W || v.height !== H) bad.push(`wrong size ${v?.width}x${v?.height}`); if (v?.codec_name !== "h264" || v?.pix_fmt !== "yuv420p") bad.push("wrong video type"); if (v?.r_frame_rate !== "30/1") bad.push("wrong frame rate"); if (a?.codec_name !== "aac") bad.push("no usable sound"); if (Math.abs(+v.duration - +a.duration) > .15) bad.push("sound and picture lengths differ");
  if (dur < LIMIT[s.format][0] || dur > LIMIT[s.format][1]) bad.push(`length ${dur.toFixed(1)}s is outside ${LIMIT[s.format].join("-")}s`);
  const L = tl.shots.map(x => x.b - x.a); info.longestShot = +Math.max(...L).toFixed(1); info.averageShot = +(L.reduce((x, y) => x + y) / L.length).toFixed(1); if (info.longestShot > 5.2) bad.push(`one picture stays ${info.longestShot}s`); if (s.clear) { info.wordsPerMinute = Math.round(tl.words.length / tl.end * 60); if (info.wordsPerMinute > CLEAR.perMinute) bad.push(`Callum talks too fast (${info.wordsPerMinute} words a minute, at most ${CLEAR.perMinute})`); if (new Set(tl.shots.map(x => x.set)).size > CLEAR.places) bad.push("too many different places"); }
  if (info.averageShot > (s.clear ? 4 : 3.2)) bad.push(`pictures change too slowly (${info.averageShot}s)`);
  if (tl.words[0].a > .5) bad.push("voice starts late"); if (new Set(tl.shots.map(x => x.set)).size < (s.clear ? 2 : 3)) bad.push("too few different scenes");
  // look at 5 small frames a second: blank, black strips, frozen
  const w = W > H ? 192 : 108, h = Math.round(w * H / W), n = w * h * 3, raw = execFileSync("ffmpeg", ["-v", "error", "-i", file, "-vf", `fps=5,scale=${w}:${h}`, "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], { maxBuffer: 1 << 30 }), N = Math.floor(raw.length / n); let still = 0, worst = 0, first = 0;
  for (let f = 0; f < N; f++) { const o = f * n; let sum = 0, sq = 0, diff = 0; for (let i = 0; i < n; i += 3) { const y = raw[o + i] * .3 + raw[o + i + 1] * .59 + raw[o + i + 2] * .11; sum += y; sq += y * y; if (f) diff += Math.abs(raw[o + i + 1] - raw[o - n + i + 1]); } const px = n / 3, sd = Math.sqrt(Math.max(0, sq / px - (sum / px) ** 2)); if (sd < 9) bad.push(`blank picture at ${(f / 5).toFixed(1)}s`);
    if (f) { diff /= px; if (f <= 5) first += diff; still = diff < .12 ? still + 1 : 0; worst = Math.max(worst, still); }
    const row = y => { let m = 0; for (let x = 0; x < w * 3; x++) m = Math.max(m, raw[o + y * w * 3 + x]); return m; }, col = x => { let m = 0; for (let y = 0; y < h; y++) for (let k = 0; k < 3; k++) m = Math.max(m, raw[o + (y * w + x) * 3 + k]); return m; }; if ([row(0), row(h - 1), col(0), col(w - 1)].some(m => m <= 2)) bad.push(`black strip at the edge at ${(f / 5).toFixed(1)}s`); }
  info.firstSecondMovement = +first.toFixed(1); if (first < 6) bad.push("almost nothing moves in the first second"); if (worst >= 10) bad.push("picture freezes for 2 seconds or more"); if (N < dur * 5 - 3) bad.push("frames missing");
  return { bad: [...new Set(bad)].slice(0, 12), info, tl };
}
export async function checkSound(file, tl) {
  const bad = [], info = {}, err = spawnSync("ffmpeg", ["-hide_banner", "-nostats", "-i", file, "-af", "ebur128=peak=true:framelog=quiet,silencedetect=n=-45dB:d=1.2", "-f", "null", "-"], { maxBuffer: 1 << 26 }).stderr.toString(); info.loudness = +/I:\s+(-?[\d.]+) LUFS/.exec(err.slice(err.lastIndexOf("Summary")))?.[1]; info.peak = +/Peak:\s+(-?[\d.]+)/.exec(err.slice(err.lastIndexOf("Summary")))?.[1];
  if (!(Math.abs(info.loudness + 14) <= 1.6)) bad.push(`loudness ${info.loudness}`); if (!(info.peak <= -.8)) bad.push(`sound peak ${info.peak}`); if (/silence_start/.test(err)) bad.push("silence longer than 1.2 s");
  const A = heard(tl.words), B = heard(await listen(file)), p = align(A, B); info.wordsHeard = +(p.length / A.length).toFixed(3); const off = p.map(([x, y]) => y.a - x.a).sort((x, y) => x - y), mid = off[off.length >> 1], spread = off.map(x => Math.abs(x)).sort((x, y) => x - y)[Math.floor(off.length * .95)]; info.captionOffset = +mid.toFixed(2); info.captionOffset95 = +spread.toFixed(2);
  bad.push(...endSound(A, B, tl.words, tl.end)); if (info.wordsHeard < .88) bad.push(`only ${Math.round(info.wordsHeard * 100)}% of the words were heard correctly: missing ${A.filter(x => !p.some(q => q[0] === x)).map(x => x.w).slice(0, 12).join(", ")}`); if (Math.abs(mid) > .3) bad.push(`captions are ${mid.toFixed(2)}s out of time`); if (spread > .8) bad.push(`some captions are ${spread.toFixed(2)}s out of time`);
  const cap = toks(tl.captions.map(c => c.text).join(" ")), say = toks(tl.words.map(w => w.w).join(" ")); if (cap.join(" ") !== say.join(" ")) bad.push("captions do not match the voice text"); for (let i = 1; i < tl.captions.length; i++) if (tl.captions[i].a < tl.captions[i - 1].b - .05) { bad.push("captions overlap"); break; }
  return { bad, info };
}
export function checkLicences() { const bad = [], l = readJson("records/licences.json"); for (const e of readdirSync(ROOT + "assets", { recursive: true, withFileTypes: true })) if (e.isFile() && e.name !== ".DS_Store") { const f = (e.parentPath + "/" + e.name).replace(ROOT, "").replace(/\/+/g, "/"); if (!l.files[f]?.licence) bad.push("no licence recorded for " + f); } return bad; }
export async function gate(id, file = ROOT + `output/${id}.mp4`) {
  const bad = [...checkText(id), ...checkPost(id), ...checkLicences()]; let info = {};
  if (!existsSync(file)) bad.push("video file missing"); else { const p = checkPicture(id, file), s = await checkSound(file, p.tl); bad.push(...p.bad, ...s.bad); info = { ...p.info, ...s.info };
    const said = p.tl.words.map(w => w.w).join(" "), want = loadScript(id).lines.map(l => spoken(l.say).split(/\s+/).join(" ")).join(" "); if (toks(said).join(" ") !== toks(want).join(" ")) bad.push("the video was made from an older script"); }
  const s = loadScript(id); if (s.format === "long") { const t = ROOT + `output/${id}-thumbnail.jpg`; if (!existsSync(t)) bad.push("thumbnail missing"); else if (statSync(t).size > 2e6) bad.push("thumbnail over 2 MB"); }
  const r = { id, pass: !bad.length, checked: new Date().toISOString(), problems: bad, info, video: existsSync(file) ? fileHash(file) : null, text: scriptHash(id) };
  mkdirSync(ROOT + "records/gate", { recursive: true }); writeFileSync(ROOT + `records/gate/${id}.json`, JSON.stringify(r, null, 1) + "\n"); return r;
}
if (process.argv[1]?.endsWith("gate.mjs")) for (const id of process.argv.slice(2)) { const r = await gate(id); console.log(`${id}: ${r.pass ? "PASS" : "FAIL"} ${JSON.stringify(r.info)}`); for (const b of r.problems) console.log("  - " + b); if (!r.pass) process.exitCode = 1; }
