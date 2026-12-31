// Posts finished videos at the agreed UK times. Without --live it only shows what it would do.
//   node src/publish.mjs plan [days]    which video goes where and when
//   node src/publish.mjs tick [--live]  sends what is due within the next 45 minutes, checks earlier posts, cleans up
//   node src/publish.mjs dry <id>       shows the exact text and settings for one video
import { closeSync, existsSync, openSync, rmSync, statSync } from "node:fs";
import { at, read, save, posts, note, stopped, isLive, london, londonDate, weekday } from "./state.mjs";
import { describe, send, status, link } from "./apps.mjs";
import { Blocked } from "./net.mjs";
import { alert } from "./alert.mjs";
import { cleanUp } from "./cleanup.mjs";
import { fileHash, scriptHash, youtubeText, fullCaption } from "./gate.mjs";
import { loadScript, readJson } from "./timeline.mjs";
export const LEAD = 45 * 60e3, LATE = 3 * 3600e3; // sent at most 45 minutes early, so the stop switch still means something
export const APPS = { short: ["youtube", "instagram", "tiktok", "facebook"], long: ["youtube"], clip: ["facebook"], cut: ["youtube", "instagram", "tiktok", "facebook"] };
// Shorts cut from a long video (owner, 29 Dec 2026): 5 from each, one a day from the day after it. Two long videos overlap on Monday, Tuesday and Friday.
const CUTS = [{ youtube: "13:00", tiktok: "13:00", instagram: "16:00", facebook: "21:00" }, { youtube: "11:00", tiktok: "10:00", instagram: "14:00", facebook: "15:30" }], CUTS_FROM = "2026-12-29", CUTS_PER_LONG = 5;
const longDate = (id, plan) => Object.keys(plan).find(d => plan[d].long1 === id);
const cutsLast = l => [...l.filter(s => s.kind !== "cut"), ...l.filter(s => s.kind === "cut").sort((a, b) => a.n - b.n)]; // a single cut takes the first, better time
function nextCut(date, day, plan, order, used, ready) { return order.find(id => { if (used.has(id) || loadScript(id).format !== "cut" || !passed(id)) return false; const from = loadScript(id).from, d = longDate(from, plan), same = x => loadScript(x).from === from; if (!d || d >= date || !ready(from)) return false; const all = Object.entries(plan).flatMap(([, v]) => Object.entries(v)).filter(([k, x]) => k.startsWith("cut") && same(x)); return all.length < CUTS_PER_LONG && !["cut1", "cut2"].some(k => day[k] && same(day[k])); }); }
export function slots(date) { // agreed times, section 10 of DECISIONS.md. A records/times.json may move one time later on.
  const day = weekday(date), third = date >= "2026-12-27"; // the third Short started on 27 Dec 2026
  const t = { instagram: ["12:00", "19:00", "21:30"], facebook: ["13:00", day === 4 ? "20:00" : "18:00", day === 0 ? "08:00" : "09:00"], youtube: ["16:00", "19:00", "21:00"], tiktok: ["16:00", "19:00", "22:00"], ...read("records/times.json", {}) }, out = [];
  for (const app of APPS.short) t[app].slice(0, third ? 3 : 2).forEach((time, n) => out.push({ kind: "short", n: n + 1, app, date, when: london(date, time) }));
  if (date >= CUTS_FROM) CUTS.slice(0, [1, 2, 5].includes(day) ? 2 : 1).forEach((c, n) => { for (const app of APPS.cut) out.push({ kind: "cut", n: n + 1, app, date, when: london(date, app === "facebook" && day === 4 ? "22:00" : c[app]) }); });
  const long = { 0: "10:00", 4: "18:00" }[day]; if (long) out.push({ kind: "long", n: 1, app: "youtube", date, when: london(date, long) }, { kind: "clip", n: 1, app: "facebook", date, when: london(date, long) });
  return out.sort((a, b) => a.when - b.when);
}
// Owner, 31 Dec 2026: never part 2 before part 1, on any app. A part waits until every earlier waiting part has a slot, and two parts share a day only when the order is right on all apps.
export function inOrder(id, slot, date, day, order, used, topics = read("records/topics.json", [])) {
  const about = x => topics.find(t => t.id === x), me = about(id); if (!me?.series) return true;
  if (order.some(x => { const t = about(x); return !used.has(x) && t?.series === me.series && t.part < me.part && passed(x); })) return false;
  const all = slots(date), time = (key, app) => all.find(s => s.kind + s.n === key && s.app === app)?.when;
  return Object.entries(day).every(([key, x]) => { const t = about(x); return t?.series !== me.series || APPS.short.every(app => (time(key, app) < time(slot, app)) === (t.part < me.part)); });
}
export function passed(id) { const g = read(`records/gate/${id}.json`), f = at(`output/${id}.mp4`); return !!g?.pass && existsSync(f) && g.video === fileHash(f) && g.text === scriptHash(id); }
export function assign(date) { // gives each slot of the day a video once, and remembers it
  const plan = read("records/plan.json", {}), used = new Set(Object.values(plan).flatMap(d => Object.values(d))), day = plan[date] ??= {}, order = read("records/ready.json", []), free = (kind, k) => order.find(id => !used.has(id) && loadScript(id).format === kind && passed(id) && inOrder(id, k, date, day, order, used));
  for (const s of cutsLast(slots(date))) { const k = s.kind + s.n; if (day[k]) continue; const id = s.kind === "clip" ? order.find(x => loadScript(x).from === day.long1 && day.long1 && !used.has(x) && passed(x)) : s.kind === "cut" ? nextCut(date, day, plan, order, used, l => posts()[l]?.youtube?.state === "public") : free(s.kind, k); if (id) { day[k] = id; used.add(id); } } return { plan, day };
}
export function content(id, app) {
  const p = readJson(`videos/${id}/post.json`), s = loadScript(id); let text = app === "youtube" ? youtubeText(id) : fullCaption(id, app);
  if (text.includes("{full video}")) { const y = posts()[s.from]?.youtube?.id; text = text.replaceAll("{full video}", y ? "https://youtu.be/" + y : "[link of the long video, filled in after its upload]"); }
  return { id, file: at(`output/${id}.mp4`), thumbnail: s.format === "long" ? at(`output/${id}-thumbnail.jpg`) : null, title: app === "youtube" ? p.youtube.title : p.facebook?.title ?? s.title, tags: p.youtube?.tags, text, noLink: text.includes("[link of the long video") };
}
export const MAX_TRIES = 3;
export async function tick({ live = false, now = new Date() } = {}) {
  const say = m => { log.push(m); console.log(m); }, log = [], cfg = read("config.json", {});
  if (live && !isLive()) { say("Live mode is off in config.json, so nothing is sent"); live = false; }
  if (live && !cfg.start) { say('config.json needs a "start" time, for example "2026-12-27T00:00:00Z". Nothing is sent'); return log; }
  if (!live) return run({ live, now, say, log, cfg });
  const lock = at("records/tick.lock"); if (existsSync(lock) && Date.now() - statSync(lock).mtimeMs > 2 * 3600e3) rmSync(lock);
  try { closeSync(openSync(lock, "wx")); } catch { say("Another posting run is still busy"); return log; }
  try { return await run({ live, now, say, log, cfg }); } finally { rmSync(lock, { force: true }); }
}
async function run({ live, now, say, log, cfg }) {
  const today = londonDate(now), saved = read("records/plan.json", {}), a = assign(today); if (live) save("records/plan.json", a.plan);
  for (const [date, day] of [[londonDate(new Date(+now - 864e5)), null], [today, a.day]]) for (const s of slots(date)) {
    const slotDay = day ?? saved[date] ?? {}, id = slotDay[s.kind + s.n], wait = s.when - now; if (cfg.start && s.when < Date.parse(cfg.start)) continue;
    if (wait > LEAD) continue; const st = id && posts()[id]?.[s.app];
    if (wait < -LATE) { if (live && id && (!st || ["failed", "blocked"].includes(st.state))) { note(id, s.app, { state: "missed" }); await alert(`${s.app} missed its time for "${id}". I skipped it there.`, { live }); } continue; }
    if (!id) { if (day) say(`${s.app} ${s.kind} ${s.n}: no finished video ready, slot stays empty`); continue; }
    if (st?.state === "sending" && live) { note(id, s.app, { state: "unclear" }); await alert(`${s.app}: the upload of "${id}" was cut off. I did not try again, to avoid a double post. Please look at the app.`, { live }); continue; }
    if (st && !["failed", "blocked"].includes(st.state)) continue; const tries = st?.tries ?? 0; if (tries >= MAX_TRIES) continue;
    if (stopped()) { say(`STOPPED: ${s.app} "${id}" not sent`); continue; }
    if (!passed(id)) { say(`${id}: no valid quality pass, not sent`); if (live && !st) { note(id, s.app, { state: "blocked", error: "quality pass not valid" }); await alert(`"${id}" was not sent to ${s.app}: its quality pass is not valid`, { live }); } continue; }
    const v = content(id, s.app), when = new Date(Math.max(+s.when, +now + (s.app === "facebook" ? 15 : 5) * 60e3)); if (v.noLink && live) { say(`${id}: waiting for the YouTube link`); continue; }
    if (!live) { say(`[dry run] ${s.app}: "${id}" would be sent for ${when.toISOString()}`); continue; }
    let risky = false; note(id, s.app, { state: "sending", when: when.toISOString(), tries: tries + 1, error: undefined });
    try { const pid = await send[s.app](v, when, { live, risky: () => { risky = true; }, onId: x => note(id, s.app, { id: x }), warn: m => alert(`"${id}": ${m}`, { live }) }); note(id, s.app, { state: "scheduled", id: pid }); say(`${s.app}: "${id}" is scheduled for ${when.toISOString()}`); }
    catch (e) { const stop = e instanceof Blocked, state = stop ? "blocked" : risky && !e.sure ? "unclear" : "failed"; note(id, s.app, { state, error: String(e.message).slice(0, 200), ...(stop && { tries }) }); say(`${s.app}: "${id}" ${state}: ${e.message}`);
      if (state === "unclear") await alert(`${s.app}: something went wrong at the end of sending "${id}" (${e.message}). It may or may not be posted. I will not try again. Please look at the app.`, { live }); else if (!stop && tries + 1 >= MAX_TRIES) await alert(`${s.app}: "${id}" failed ${MAX_TRIES} times and is skipped there (${e.message})`, { live }); }
  }
  if (live) for (const [id, all] of Object.entries(posts())) {
    for (const [app, p] of Object.entries(all)) if (p.state === "scheduled" && Date.parse(p.when) < +now) try {
      const r = await status[app](p.id); if (r === "public") { note(id, app, { state: "public" }); say(`${app}: "${id}" is public`); } if (r === "failed") { note(id, app, { state: "rejected" }); await alert(`${app}: "${id}" was not published by the app`, { live }); }
      if (r === "waiting" && now - Date.parse(p.when) > 2 * 3600e3 && !p.warned) { note(id, app, { warned: true }); await alert(`${app}: "${id}" is still not public after 2 hours`, { live }); }
    } catch (e) { say(`${app}: status not available (${e.message})`); }
    await tell(id, live);
    const c = cleanUp(id); if (c.deleted?.length) say(`"${id}" is public everywhere, ${c.deleted.length} large files deleted`);
  }
  return log;
}
// One Telegram message per video when every app is finished: the links, then the sources, which never go into the posts.
export async function tell(id, live) {
  const told = read("records/told.json", []), p = posts()[id], need = APPS[loadScript(id).format]; if (told.includes(id)) return;
  const over = a => ["public", "rejected", "unclear", "missed", "taken back"].includes(p[a]?.state) || (p[a]?.state === "failed" && p[a].tries >= MAX_TRIES), up = need.filter(a => p[a]?.state === "public"); if (!need.every(over) || !up.length) return;
  const links = []; for (const a of up) links.push(`${a}: ${p[a].link ?? await link(a, p[a].id).catch(() => null) ?? "public, link not available"}`);
  const urls = [...new Set(readJson(`videos/${id}/sources.json`).map(s => s.url))], lines = [`"${loadScript(id).title}" is live!`, "", ...links, ...(urls.length ? ["", "Sources (only for you):", ...urls.map(u => "- " + u)] : [])], parts = [""];
  for (const l of lines) { if ((parts.at(-1) + l).length > 3500) parts.push(""); parts[parts.length - 1] += l + "\n"; } // Telegram allows 4096 characters
  let ok = true; for (const t of parts) ok = await alert(t.trim(), { live }) && ok; if (ok) save("records/told.json", [...told, id]);
}
if (process.argv[1]?.endsWith("publish.mjs")) { const [cmd, x] = process.argv.slice(2), live = process.argv.includes("--live"), uk = d => new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/London", weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }).format(d);
  if (cmd === "plan") { const n = +(x ?? 3), plans = {}; const real = read("records/plan.json", {}); console.log(stopped() ? "Stop switch: ON, nothing will be posted" : "Stop switch: off", isLive() ? "| Live mode: ON" : "| Live mode: off"); const used = new Set(), future = { ...real }; for (let i = 0; i < n; i++) { const date = londonDate(new Date(Date.now() + i * 864e5)); const day = future[date] = { ...real[date] }; previewDay(date, used, day, future); for (const s of slots(date)) console.log(`${uk(s.when)}  ${s.app.padEnd(9)} ${s.kind} ${s.n}: ${day[s.kind + s.n] ?? "(no video ready)"}`); } }
  else if (cmd === "tick") await tick({ live });
  else if (cmd === "dry") { console.log(`Quality pass valid: ${passed(x)}`); for (const app of APPS[loadScript(x).format]) { const v = content(x, app); console.log(`\n=== ${app} (dry run, nothing sent)`); console.log(JSON.stringify(describe(app, v, new Date(Date.now() + 36e5)), null, 1)); } }
  else console.log("Use: plan [days] | tick [--live] | dry <id>"); }
function previewDay(date, used, day, future) { const order = read("records/ready.json", []), done = new Set([...Object.values(read("records/plan.json", {})).flatMap(d => Object.values(d)), ...used]); for (const s of cutsLast(slots(date))) { const k = s.kind + s.n; if (day[k]) continue; const id = s.kind === "cut" ? nextCut(date, day, future, order, done, () => true) : order.find(x => !done.has(x) && loadScript(x).format === s.kind && passed(x) && inOrder(x, k, date, day, order, done) && (s.kind !== "clip" || loadScript(x).from === day.long1)); if (id) { day[k] = id; done.add(id); used.add(id); } } return day; }
