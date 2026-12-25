// Read-only check: lists voices and credit use. Makes no audio. Never prints the key.
import { fileURLToPath } from "node:url";
try { process.loadEnvFile(fileURLToPath(new URL("../.env", import.meta.url))); }
catch { console.log("failed: could not load .env"); process.exit(1); }
const key = (process.env.ELEVENLABS_API_KEY ?? "").trim();
if (!key) { console.log("failed: the key is empty in .env"); process.exit(1); }
if (!/^[\x21-\x7e]+$/.test(key)) { console.log("failed: the key contains spaces or odd characters"); process.exit(1); }
async function get(name, path) {
  try {
    const r = await fetch("https://api.elevenlabs.io" + path, { headers: { "xi-api-key": key } });
    const b = await r.json().catch(() => ({}));
    if (r.ok) return b;
    console.log(`${name}: failed (HTTP ${r.status}, ${b?.detail?.status ?? b?.detail?.code ?? "no reason given"})`);
  } catch (e) { console.log(`${name}: failed (${e.cause?.code ?? e.name})`); }
  process.exitCode = 1;
}
const v = await get("Voices", "/v2/voices?page_size=100");
if (v) { console.log(`Voices: works (${v.total_count ?? v.voices.length} available)`); for (const x of v.voices.slice(0, 10)) console.log("  - " + x.name); }
const s = await get("Credits", "/v1/user/subscription");
if (s) console.log(`Credits: works (plan ${s.tier}, status ${s.status}, used ${s.character_count} of ${s.character_limit}, next reset ${new Date(s.next_character_count_reset_unix * 1000).toISOString().slice(0, 10)}, next invoice ${s.next_invoice ? "$" + (s.next_invoice.amount_due_cents / 100).toFixed(2) : "not shown"})`);
