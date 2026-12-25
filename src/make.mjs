// Makes and checks videos from finished scripts: node src/make.mjs <id> [<id>...] [--budget credits-per-video]
// Order: open sources -> separate fact check -> voice and pictures -> quality gate. Steps that are still valid are skipped.
import { existsSync } from "node:fs";
import { ROOT, readJson, loadScript, voiceCost } from "./timeline.mjs";
import { verify } from "./sources.mjs";
import { factcheck } from "./brain.mjs";
import { gate, scriptHash, sha } from "./gate.mjs";
import { render } from "./render.mjs";
export async function make(id, { budget = 400, log = console.log } = {}) {
  const src = readJson(`videos/${id}/sources.json`), sc = `videos/${id}/sources-check.json`, fc = `videos/${id}/factcheck.json`, old = existsSync(ROOT + sc) ? readJson(sc) : null;
  if (!old || old.sources !== sha(JSON.stringify(src)) || Object.values(old.results).some(v => v !== "found")) { const bad = Object.entries(await verify(id)).filter(([, v]) => v !== "found"); if (bad.length) { log(`${id}: sources FAIL ${JSON.stringify(bad)}`); return { id, pass: false, step: "sources", problems: bad }; } }
  let f = existsSync(ROOT + fc) ? readJson(fc) : null; if (f?.script !== scriptHash(id)) f = await factcheck(id);
  if (!f.pass) { log(`${id}: fact check FAIL`); for (const p of f.problems) log(`  - ${p.line}: ${p.problem}\n    fix: ${p.fix}`); return { id, pass: false, step: "factcheck", problems: f.problems }; }
  const need = voiceCost(loadScript(id)); if (need > budget) return { id, pass: false, step: "budget", problems: [`voice needs ${need} credits, allowed ${budget}`] };
  await render(id, { budget }); const g = await gate(id); log(`${id}: ${g.pass ? "PASS" : "FAIL"}, new voice about ${need} credits, ${JSON.stringify(g.info)}`); for (const b of g.problems) log("  - " + b); return { ...g, step: "gate" };
}
if (process.argv[1]?.endsWith("make.mjs")) { const a = process.argv.slice(2), i = a.indexOf("--budget"), budget = i < 0 ? 400 : +a.splice(i, 2)[1]; for (const id of a) if (!(await make(id, { budget })).pass) process.exitCode = 1; }
