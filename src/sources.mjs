// Opens a source page and checks that the words we rely on are really there.
// node src/sources.mjs grab <url> <word|word>   shows matching sentences
// node src/sources.mjs verify <video-id>        checks every quote and writes the result into sources-check.json
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
const ROOT = fileURLToPath(new URL("../", import.meta.url)), DIR = ROOT + "tmp/pages/";
const ENT = { nbsp: " ", amp: "&", quot: '"', apos: "'", lt: "<", gt: ">", rsquo: "'", lsquo: "'", ldquo: '"', rdquo: '"', ndash: "-", mdash: "-", deg: "°", times: "x", frac12: "1/2" };
export const norm = s => s.normalize("NFKC").replace(/[‘’ʼ]/g, "'").replace(/[“”]/g, '"').replace(/[‐-―−]/g, "-").replace(/\s+/g, " ").trim();
export async function page(url) {
  mkdirSync(DIR, { recursive: true }); const f = DIR + createHash("sha1").update(url).digest("hex") + ".txt"; if (existsSync(f)) return readFileSync(f, "utf8");
  const r = await fetch(url, { headers: { "user-agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/143 Safari/537.36", "accept-language": "en" }, signal: AbortSignal.timeout(40000) });
  if (!r.ok) throw new Error("HTTP " + r.status); const type = r.headers.get("content-type") ?? "", buf = Buffer.from(await r.arrayBuffer()); let t;
  if (/pdf/.test(type)) { try { writeFileSync(f + ".pdf", buf); t = execFileSync("pdftotext", ["-layout", f + ".pdf", "-"], { maxBuffer: 1 << 28 }).toString(); } catch { throw new Error("PDF that cannot be read here"); } finally { rmSync(f + ".pdf", { force: true }); } }
  else t = buf.toString("utf8").replace(/<(script|style|noscript|svg)[\s\S]*?<\/\1>/gi, " ").replace(/<sup[\s\S]*?<\/sup>/gi, "").replace(/<\/(p|div|li|h\d|tr|td|section)>|<br[^>]*>/gi, " \n ").replace(/<[^>]+>/g, "").replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16))).replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&(\w+);/g, (m, n) => ENT[n] ?? m);
  t = t.split("\n").map(norm).filter(Boolean).join("\n"); if (t.length < 400) throw new Error("page has almost no readable text"); writeFileSync(f, t); return t;
}
export const has = (text, quote) => norm(text).toLowerCase().includes(norm(quote).toLowerCase());
export async function verify(id) {
  const src = JSON.parse(readFileSync(ROOT + `videos/${id}/sources.json`, "utf8")), out = {};
  for (const s of src) { try { out[s.id] = has(await page(s.url), s.quote) ? "found" : "NOT FOUND on page"; } catch (e) { out[s.id] = "could not open: " + e.message; } }
  writeFileSync(ROOT + `videos/${id}/sources-check.json`, JSON.stringify({ checked: new Date().toISOString().slice(0, 10), sources: createHash("sha256").update(JSON.stringify(src)).digest("hex").slice(0, 16), results: out }, null, 1) + "\n"); return out;
}
if (process.argv[1]?.endsWith("sources.mjs")) {
  const [cmd, a, b] = process.argv.slice(2);
  if (cmd === "grab") { try { const t = await page(a), re = new RegExp(b, "i"); const hits = t.split("\n").flatMap(p => p.split(/(?<=[.!?])\s+(?=[A-Z0-9"])/)).filter(x => re.test(x)); console.log(`## ${a} (${t.length})\n` + [...new Set(hits)].slice(0, +(process.argv[5] ?? 7)).map(x => "- " + x.slice(0, 260)).join("\n")); } catch (e) { console.log(`## ${a}: ${e.message}`); } }
  if (cmd === "verify") { const r = await verify(a); for (const [k, v] of Object.entries(r)) console.log(k, v); if (Object.values(r).some(v => v !== "found")) process.exitCode = 1; }
}
