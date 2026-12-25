// Shared records, the stop switch, the live switch and the diary of posts. DAVE_ROOT lets the tests use a separate temporary folder.
import { existsSync, mkdirSync, readFileSync, writeFileSync, renameSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
export const HOME = process.env.DAVE_ROOT ? process.env.DAVE_ROOT.replace(/\/?$/, "/") : fileURLToPath(new URL("../", import.meta.url));
export const at = p => join(HOME, p);
export const read = (p, or) => existsSync(at(p)) ? JSON.parse(readFileSync(at(p), "utf8")) : or;
export function save(p, o) { mkdirSync(dirname(at(p)), { recursive: true }); writeFileSync(at(p) + ".new", JSON.stringify(o, null, 1) + "\n"); renameSync(at(p) + ".new", at(p)); }
export const stopped = () => existsSync(at("STOP"));
export const setStop = on => on ? writeFileSync(at("STOP"), `Posting is stopped since ${new Date().toISOString()}. To start again: node src/stop.mjs off\n`) : rmSync(at("STOP"), { force: true });
export const isLive = () => read("config.json", {}).live === true;
export const posts = () => read("records/posts.json", {});
export function note(id, app, change) { const p = posts(); p[id] ??= {}; p[id][app] = { ...p[id][app], ...change, updated: new Date().toISOString() }; save("records/posts.json", p); return p[id][app]; }
// UK clock time -> exact moment, correct in summer and winter
export function london(date, time) { const guess = Date.parse(`${date}T${time}:00Z`), f = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/London", dateStyle: "short", timeStyle: "medium" }); return new Date(guess - (Date.parse(f.format(guess).replace(" ", "T") + "Z") - guess)); }
export const londonDate = (d = new Date()) => new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/London" }).format(d);
export const weekday = date => new Date(date + "T12:00:00Z").getUTCDay(); // 0 = Sunday
