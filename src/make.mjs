// Makes and checks videos from finished scripts: node src/make.mjs <id> [<id>...] [--budget credits-per-video]
// Order: stranger test (Shorts) -> open sources -> separate fact check -> voice and pictures -> quality gate. Steps that are still valid are skipped.
import { existsSync, readFileSync } from "node:fs";
import { read, save, isLive } from "./state.mjs";
import { alert } from "./alert.mjs";
import { ROOT, readJson, loadScript, voiceCost } from "./timeline.mjs";
import { verify } from "./sources.mjs";
import { factcheck, stranger } from "./brain.mjs";
import { gate, scriptHash, wordsHash, sha } from "./gate.mjs";
import { render } from "./render.mjs";
import { thumbnail } from "./thumbnail.mjs";
export async function make(id, { budget = 400, log = console.log } = {}) {
  const s0 = loadScript(id); if (s0.format === "short") { const sf = `videos/${id}/stranger.json`; if (!s0.clear) return { id, pass: false, step: "stranger", problems: ["script.json has no clear.idea and clear.answer"] }; let t = existsSync(ROOT + sf) ? readJson(sf) : null; if (t?.words !== wordsHash(s0)) t = stranger(id); if (!t.pass) { log(`${id}: stranger test FAIL`); for (const p of t.problems) log("  - " + p); return { id, pass: false, step: "stranger", problems: t.problems }; } }
  const src = readJson(`videos/${id}/sources.json`), sc = `videos/${id}/sources-check.json`, fc = `videos/${id}/factcheck.json`, old = existsSync(ROOT + sc) ? readJson(sc) : null;
  if (!old || old.sources !== sha(JSON.stringify(src)) || Object.values(old.results).some(v => v !== "found")) { const bad = Object.entries(await verify(id)).filter(([, v]) => v !== "found"); if (bad.length) { log(`${id}: sources FAIL ${JSON.stringify(bad)}`); return { id, pass: false, step: "sources", problems: bad }; } }
  let f = existsSync(ROOT + fc) ? readJson(fc) : null; if (f?.script !== scriptHash(id)) f = await factcheck(id);
  if (!f.pass) { log(`${id}: fact check FAIL`); for (const p of f.problems) log(`  - ${p.line}: ${p.problem}\n    fix: ${p.fix}`); return { id, pass: false, step: "factcheck", problems: f.problems }; }
  const need = voiceCost(loadScript(id)); if (need > budget) return { id, pass: false, step: "budget", problems: [`voice needs ${need} credits, allowed ${budget}`] };
  await render(id, { budget }); if (loadScript(id).format === "long") await thumbnail(id); const g = await gate(id); log(`${id}: ${g.pass ? "PASS" : "FAIL"}, new voice about ${need} credits, ${JSON.stringify(g.info)}`); for (const b of g.problems) log("  - " + b); return { ...g, step: "gate" };
}
// After 3 failed versions of the text or video, the topic is skipped. A pass puts the video in the queue (records/ready.json).
export async function makeAndCount(id, o = {}) {
  const log = o.log ?? console.log, tries = read("records/tries.json", {}), t = tries[id] ??= { failed: 0 }; if (t.failed >= 3 && !o.again) { log(`${id}: SKIPPED, it already failed 3 times`); return { id, pass: false, step: "skipped" }; }
  const v = sha(["script.json", "shots.mjs", "sources.json", "post.json"].map(f => readFileSync(ROOT + `videos/${id}/${f}`, "utf8")).join()); const r = await make(id, o);
  if (r.pass) { delete tries[id]; const q = read("records/ready.json", []); if (!q.includes(id)) save("records/ready.json", [...q, id]); }
  else if (r.step !== "budget" && t.version !== v) { t.failed++; t.version = v; t.why = `${r.step}: ${JSON.stringify(r.problems).slice(0, 300)}`; if (t.failed >= 3) { log(`${id}: failed 3 times, SKIPPED`); await alert(`"${id}" failed the quality checks 3 times and is skipped (${r.step})`, { live: isLive() }); } }
  save("records/tries.json", tries); return r;
}
if (process.argv[1]?.endsWith("make.mjs")) { const a = process.argv.slice(2), i = a.indexOf("--budget"), budget = i < 0 ? 400 : +a.splice(i, 2)[1]; for (const id of a) if (!(await makeAndCount(id, { budget })).pass) process.exitCode = 1; }
