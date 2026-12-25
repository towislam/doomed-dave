// Tests the results check with FAKE apps in a temporary folder. Sends nothing. Use: node tests/results.mjs
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from "node:fs"; import { tmpdir } from "node:os"; import { join } from "node:path"; import assert from "node:assert/strict";
const D = mkdtempSync(join(tmpdir(), "dave-results-")); process.env.DAVE_ROOT = D; for (const k of ["TELEGRAM_BOT_TOKEN", "BUFFER_API_KEY"]) process.env[k] = "fake";
const W = (p, o) => { mkdirSync(join(D, p, ".."), { recursive: true }); writeFileSync(join(D, p), JSON.stringify(o)); };
W("secrets/telegram_chat.json", { chat_id: 1 }); W("secrets/facebook_page.json", { page_id: "9", page_token: "fake" }); W("secrets/youtube_token.json", { refresh_token: "fake" }); W("secrets/client_secret.json", { installed: { client_id: "fake", client_secret: "fake" } });
const R = await import("../src/results.mjs"), S = await import("../src/state.mjs"), N = await import("../src/net.mjs");
const ok = b => new Response(JSON.stringify(b)), bad = () => new Response(JSON.stringify({ error: { message: "down" } }), { status: 500 });
let alerts = [], writes = 0, down = "", telegram = true, views = 100, stamp = null;
N.useFake(async (u, o = {}) => {
  u = String(u); if (u.includes("api.telegram.org")) { if (!telegram) return bad(); alerts.push(JSON.parse(o.body).text); return ok({ ok: true }); }
  if (down && u.includes(down)) return bad(); if (u.includes("oauth2")) return ok({ access_token: "fake" });
  if (u.includes("youtube/v3/videos")) return ok({ items: new URL(u).searchParams.get("id").split(",").map(id => ({ id, statistics: { viewCount: String(views), likeCount: "3" } })) });
  if (u.includes("youtubeanalytics")) return ok({ rows: [["y1", 71.6]] }); if (u.includes("youtube/v3/channels")) return ok({ items: [{ statistics: { subscriberCount: "4" } }] });
  if (u.includes("graph.facebook.com")) return u.includes("followers_count") ? ok({ followers_count: 2 }) : ok({ views, likes: { summary: { total_count: 1 } } });
  if (u === "https://api.buffer.com") { const b = JSON.parse(o.body); if (/mutation/.test(b.query)) writes++; return ok({ data: Object.fromEntries(Object.keys(b.variables).map(k => ["p" + k.slice(1), { metricsUpdatedAt: stamp, metrics: [{ type: "views", value: views }] }])) }); }
  throw new Error("unexpected " + u);
});
const log = console.log, T = async (name, f) => { console.log = () => {}; try { await f(); console.log = log; console.log("ok    " + name); } catch (e) { console.log = log; console.log("FAIL  " + name + "\n      " + e.message); process.exitCode = 1; } };
const at = (d, t) => S.london(d, t), WHEN = at("2026-12-25", "19:00").toISOString();
const fresh = () => { alerts = []; down = ""; telegram = true; views = 100; stamp = "2026-12-28T08:00:00Z"; rmSync(join(D, "records"), { recursive: true, force: true }); W("videos/one/script.json", { title: "One", format: "short", lines: [] }); W("records/posts.json", { one: { youtube: { state: "public", id: "y1", when: WHEN }, facebook: { state: "public", id: "f1", when: WHEN }, instagram: { state: "public", id: "i1", when: WHEN }, tiktok: { state: "scheduled", id: "t1", when: WHEN } } }); };
const MON = at("2026-12-28", "09:05");

await T("one report on Monday, not on Sunday and not twice", async () => { fresh(); await R.daily({ live: true, now: at("2026-12-27", "09:05") }); assert.equal(alerts.length, 0); await R.daily({ live: true, now: MON }); await R.daily({ live: true, now: at("2026-12-29", "09:05") }); assert.equal(alerts.length, 1); assert.match(alerts[0], /One/); await R.daily({ live: true, now: at("2027-01-04", "09:05") }); assert.equal(alerts.length, 2); });
await T("a Mac that was off on Monday reports on Tuesday", async () => { fresh(); await R.daily({ live: true, now: at("2026-12-29", "09:05") }); assert.equal(alerts.length, 1); fresh(); await R.daily({ live: true, now: at("2027-01-01", "09:05") }); assert.equal(alerts.length, 0); });
await T("a report that could not be sent is tried again the next day", async () => { fresh(); telegram = false; await R.daily({ live: true, now: MON }); telegram = true; await R.daily({ live: true, now: at("2026-12-29", "09:05") }); assert.equal(alerts.length, 1); });
await T("without --live nothing is sent", async () => { fresh(); await R.daily({ now: MON }); assert.equal(alerts.length, 0); });
await T("only new views count in the second week", async () => { fresh(); await R.daily({ live: true, now: MON }); views = 150; stamp = "2027-01-04T08:00:00Z"; await R.daily({ live: true, now: at("2027-01-04", "09:05") }); assert.match(alerts[0], /YouTube: 100\n/); assert.match(alerts[1], /YouTube: 50\n/); assert.match(alerts[1], /Total: 150\n/); });
await T("numbers Buffer has not refreshed since the post are unknown, not 0", async () => { fresh(); views = 0; stamp = "2026-12-25T18:26:00Z"; const d = await R.gather({}, MON); assert.ok(!d.posts["instagram:i1"]); assert.match(R.report(d, MON), /Instagram: no numbers yet/); });
await T("posts that are not public yet are left out", async () => { fresh(); assert.ok(!Object.keys((await R.gather({}, MON)).posts).some(k => k.startsWith("tiktok"))); });
await T("one app that is down does not stop the others, and the report says so", async () => { for (const [host, name] of [["graph.facebook.com", "Facebook"], ["youtube/v3/videos", "YouTube"], ["api.buffer.com", "Instagram"]]) { fresh(); down = host; await R.daily({ live: true, now: MON }); assert.equal(alerts.length, 1); assert.match(alerts[0], new RegExp("could not read new numbers from .*" + name)); } });
await T("missing watch time does not lose the views", async () => { fresh(); down = "youtubeanalytics"; const d = await R.gather({}, MON); assert.equal(d.posts["youtube:y1"].seen[0].views, 100); assert.equal(d.problems.length, 0); });
await T("videos are compared at about 2 days old", () => { const s = h => ({ t: Date.parse(WHEN) + h * 3600e3, views: h }); assert.equal(R.early({ when: WHEN, seen: [s(14), s(38), s(62), s(200)] }), 38); assert.equal(R.early({ when: WHEN, seen: [s(14), s(200)] }), null); });
const diary = (counts, apps = ["youtube"]) => { const d = { posts: {} }, topics = []; for (const [id, [theme, v]] of Object.entries(counts)) { W(`videos/${id}/script.json`, { title: id, format: "short", lines: [] }); topics.push({ id, theme }); for (const app of apps) d.posts[app + ":" + id] = { video: id, app, when: WHEN, seen: [{ t: Date.parse(WHEN) + 48 * 3600e3, views: app === "youtube" ? v * 1000 : v }] }; } W("records/topics.json", topics); return d; };
const four = (a, b) => Object.fromEntries([0, 1, 2, 3].flatMap(i => [["s" + i, ["space", a + i]], ["h" + i, ["history", b + i]]]));
await T("a theme is chosen only with enough videos and a clear lead", () => { fresh(); let l = R.lessons(diary(four(300, 100), ["youtube", "facebook"])); assert.equal(l.best, "space"); assert.equal(l.compared, 8); l = R.lessons(diary(four(105, 100))); assert.equal(l.best, null); assert.equal(l.ready, true); const few = four(300, 100); delete few.h3; l = R.lessons(diary(few)); assert.equal(l.best, null); assert.equal(l.ready, false); });
await T("nothing was changed in any app", () => assert.equal(writes, 0));
rmSync(D, { recursive: true, force: true });
