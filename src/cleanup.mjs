// Deletes the large files of one video, only after every app confirmed that it is public. Only touches Doomed Dave files inside output/.
import { existsSync, lstatSync, readdirSync, realpathSync, rmSync } from "node:fs";
import { resolve, sep } from "node:path";
import { at, posts, read, note } from "./state.mjs";
export function cleanUp(id, { dry = false } = {}) {
  if (!/^[a-z0-9-]+$/.test(id)) return { kept: "strange name" }; const s = read(`videos/${id}/script.json`); if (!s) return { kept: "not a Doomed Dave video" };
  const need = { short: ["youtube", "instagram", "tiktok", "facebook"], long: ["youtube"], clip: ["facebook"], cut: ["youtube", "instagram", "tiktok", "facebook"] }[s.format], p = posts()[id] ?? {}, missing = need.filter(a => p[a]?.state !== "public"); if (missing.length) return { kept: "not confirmed on " + missing.join(", ") };
  const base = at("output"); if (!existsSync(base)) return { deleted: [] }; const root = realpathSync(base) + sep, names = [`${id}.mp4`, `${id}.timeline.json`, `${id}-thumbnail.jpg`, `work/${id}.wav`], out = [];
  for (const n of names) { const f = resolve(base, n); if (!existsSync(f) || lstatSync(f).isSymbolicLink() || !lstatSync(f).isFile() || !realpathSync(f).startsWith(root)) continue; if (!dry) rmSync(f); out.push(n); }
  return { deleted: out };
}
if (process.argv[1]?.endsWith("cleanup.mjs")) for (const id of Object.keys(posts())) console.log(id, JSON.stringify(cleanUp(id, { dry: !process.argv.includes("--really") })));
