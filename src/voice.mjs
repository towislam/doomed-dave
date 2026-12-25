// Callum's voice through ElevenLabs. Every line is saved by its exact text, voice, model and settings, so it is never paid for twice.
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync, appendFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
const root = fileURLToPath(new URL("../", import.meta.url)), CACHE = root + "output/voice/", LEDGER = root + "records/credits.csv";
const VOICE_NAME = "Callum", SETTINGS = { stability: 0.5, similarity_boost: 0.75 };
export const MODELS = { short: "eleven_v4_turbo", long: "eleven_v4" };
export const RATE = { eleven_v4_turbo: 0.5, eleven_v4: 1 };
const API = "https://api.elevenlabs.io";
let key;
const headers = () => { if (!key) { try { process.loadEnvFile(root + ".env"); } catch {} key = (process.env.ELEVENLABS_API_KEY ?? "").trim(); if (!key) throw new Error("ElevenLabs key missing in .env"); } return { "xi-api-key": key, "content-type": "application/json" }; };
const call = async (path, body) => { const r = await fetch(API + path, { method: body ? "POST" : "GET", headers: headers(), body: body && JSON.stringify(body), signal: AbortSignal.timeout(180000) }); const b = await r.json().catch(() => ({})); if (!r.ok) throw new Error(`ElevenLabs HTTP ${r.status}: ${b?.detail?.message ?? b?.detail?.status ?? "no reason"}`); return b; };
export async function credits() { const s = await call("/v1/user/subscription"); return { used: s.character_count, limit: s.character_limit, resets: new Date(s.next_character_count_reset_unix * 1000).toISOString().slice(0, 10), tier: s.tier }; }
let voiceId;
async function voice() { if (voiceId) return voiceId; const v = (await call("/v2/voices?page_size=100")).voices.find(v => v.name.split(/[ -]/)[0] === VOICE_NAME); if (!v) throw new Error("Callum not found"); return voiceId = v.voice_id; }
const id = (text, model) => createHash("sha256").update(JSON.stringify([VOICE_NAME, model, SETTINGS, text])).digest("hex").slice(0, 20);
export const cost = (text, model) => Math.ceil(text.length * RATE[model]);
export const cached = (text, model) => existsSync(CACHE + id(text, model) + ".json");
// Returns { file, words:[{w,a,b}], duration } for one passage. budget = most credits this call may use.
export async function speak(text, model, { budget = 0, video = "" } = {}) {
  mkdirSync(CACHE, { recursive: true });
  const base = CACHE + id(text, model), meta = base + ".json";
  if (existsSync(meta)) return { file: base + ".mp3", fresh: false, ...JSON.parse(readFileSync(meta, "utf8")) };
  const price = cost(text, model); if (price > budget) throw new Error(`Voice budget: needs about ${price} credits, only ${budget} allowed`);
  const before = (await credits()).used;
  const r = await call(`/v1/text-to-speech/${await voice()}/with-timestamps?output_format=mp3_44100_192`, { text, model_id: model, voice_settings: SETTINGS });
  writeFileSync(base + ".mp3", Buffer.from(r.audio_base64, "base64"));
  const a = r.alignment ?? r.normalized_alignment ?? null;
  writeFileSync(meta, JSON.stringify({ text, model, timings: !!a, words: a ? words(a) : null }));
  const spent = Math.max((await credits()).used - before, 0);
  if (!existsSync(LEDGER)) { mkdirSync(root + "records", { recursive: true }); writeFileSync(LEDGER, "date,video,model,characters,estimated,measured\n"); }
  appendFileSync(LEDGER, `${new Date().toISOString()},${video},${model},${text.length},${price},${spent}\n`);
  return { file: base + ".mp3", fresh: true, text, model, timings: !!a, words: a ? words(a) : null, spent };
}
function words(a) { // letters with times -> words with times; [stage directions] are not spoken
  const out = []; let w = null, tag = false;
  a.characters.forEach((ch, i) => { if (ch === "[") tag = true; if (tag) { if (ch === "]") tag = false; return; }
    if (/\s/.test(ch)) { w = null; return; } if (!w) out.push(w = { w: "", a: a.character_start_times_seconds[i], b: 0 }); w.w += ch; w.b = a.character_end_times_seconds[i]; });
  return out;
}
