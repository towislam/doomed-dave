// Posts ONE finished video to its apps soon, outside the daily times. Used for the first real test.
//   node src/post-now.mjs <id>          dry run
//   node src/post-now.mjs <id> --live   really posts, about 16 minutes from now (Facebook needs at least 10)
// It turns live mode on only while sending, and never sends a video twice to the same app.
import { existsSync, rmSync, closeSync, openSync } from "node:fs";
import { at, read, save, posts, note, stopped, londonDate } from "./state.mjs";
import { send, describe } from "./apps.mjs";
import { APPS, content, passed } from "./publish.mjs";
import { loadScript } from "./timeline.mjs";
const id = process.argv[2], live = process.argv.includes("--live"), only = process.argv.find(a => a.startsWith("--only="))?.slice(7).split(",");
if (!/^[a-z0-9-]+$/.test(id ?? "")) throw new Error("Give a video name");
if (stopped()) throw new Error("The stop switch is on"); if (!passed(id)) throw new Error("No valid quality pass");
const when = new Date(Date.now() + 16 * 60e3), apps = APPS[loadScript(id).format].filter(a => !only || only.includes(a));
if (!live) { for (const a of apps) console.log(a, JSON.stringify(describe(a, content(id, a), when), null, 1)); process.exit(0); }
const lock = at("records/tick.lock"), before = read("config.json", {}); closeSync(openSync(lock, "wx"));
try {
  save("config.json", { ...before, live: true });
  const plan = read("records/plan.json", {}), day = plan[londonDate()] ??= {}; if (!Object.values(plan).some(d => Object.values(d).includes(id))) { day[loadScript(id).format + 1] = id; save("records/plan.json", plan); }
  for (const app of apps) {
    const st = posts()[id]?.[app]; if (st) { console.log(`${app}: already has a record (${st.state}), not sent again`); continue; }
    const v = content(id, app); if (v.noLink) { console.log(`${app}: needs the YouTube link first`); continue; }
    let risky = false; note(id, app, { state: "sending", when: when.toISOString(), tries: 1 });
    try { const pid = await send[app](v, when, { live, risky: () => { risky = true; }, onId: x => note(id, app, { id: x }), warn: m => console.log(`${app}: ${m}`) }); note(id, app, { state: "scheduled", id: pid }); console.log(`${app}: accepted, goes public at ${when.toISOString()} (${pid})`); }
    catch (e) { const state = risky && !e.sure ? "unclear" : "failed"; note(id, app, { state, error: String(e.message).slice(0, 200) }); console.log(`${app}: ${state}: ${e.message}`); }
  }
} finally { save("config.json", before); rmSync(lock, { force: true }); }
