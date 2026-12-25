// Run before each commit: node src/check-staged.mjs
// Looks for private files and for text shaped like a key or token in the staged files. It never opens .env or secrets/. Prints file names only.
import { execFileSync } from "node:child_process";
const git = (...a) => execFileSync("git", a, { maxBuffer: 1 << 30 });
const SHAPES = [/\bsk_[0-9a-f]{32,}/, /\b\d{8,12}:[\w-]{33,}/, /\bEAA[A-Za-z0-9]{40,}/, /\bGOCSPX-[\w-]{20,}/, /\b1\/\/0[\w-]{30,}/, /\bya29\.[\w-]{20,}/, /\bAIza[\w-]{35}/, /-----BEGIN [A-Z ]*PRIVATE KEY/,
  /(api_?key|secret|token|password)["']?\s*[:=]\s*["']?[A-Za-z0-9_\-\/+.]{24,}["']?\s*$/im];
const files = git("diff", "--cached", "--name-only", "--diff-filter=ACMR", "-z").toString().split("\0").filter(Boolean);
let bad = 0;
for (const f of files) {
  if ((/(^|\/)\.env/.test(f) && f !== ".env.example") || /^(secrets|output|tmp)\//.test(f) || /client_secret|_token\.json/.test(f)) { console.log("BLOCKED private file: " + f); bad++; continue; }
  const body = git("show", ":" + f).toString("latin1");
  if (SHAPES.some(r => r.test(body))) { console.log("BLOCKED looks like a key inside: " + f); bad++; }
}
console.log(bad ? "Staged check: FAILED" : `Staged check: OK (${files.length} files)`);
process.exitCode = bad ? 1 : 0;
