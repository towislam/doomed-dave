// Collects the results of every public post once a day and sends one Telegram report a week. Only reads from the apps. No Claude, no voice credits.
//   node src/results.mjs show           collects the numbers now and prints the report, saves and sends nothing
//   node src/results.mjs daily [--live] saves today's numbers; from Monday 9:00 (Thursday at the latest) it also sends the weekly report, once
import { read, save, posts, londonDate, london, weekday } from "./state.mjs";
import { google, gql, FB, forgetBuffer } from "./apps.mjs";
import { get, okJson, secret } from "./net.mjs";
import { alert } from "./alert.mjs";
import { loadScript } from "./timeline.mjs";
import { collectRetention, retentionReport } from "./retention.mjs";

const HOUR = 3600e3, DAY = 24 * HOUR, NAMES = { youtube: "YouTube", instagram: "Instagram", tiktok: "TikTok", facebook: "Facebook" };
const FOLLOW_DAYS = 35; // older posts keep their last numbers
export const MIN_SHORTS = 8, MIN_THEME = 3; // fewer videos than this say nothing reliable
const chunks = (a, n) => Array.from({ length: Math.ceil(a.length / n) }, (_, i) => a.slice(i * n, i * n + n));
const num = x => x == null || x === "" || !Number.isFinite(+x) ? null : +x;

// Every collector gives { numbers: { postId: {...} }, followers }. A post without real numbers is left out, never counted as 0.
export const collect = {
  async youtube(list, now) {
    const headers = await google(), numbers = {};
    for (const part of chunks(list, 50)) {
      const ids = part.map(p => p.id).join(",");
      for (const v of (await okJson(await get("https://www.googleapis.com/youtube/v3/videos?part=statistics&id=" + ids, { headers }), "YouTube numbers")).items ?? []) if (num(v.statistics?.viewCount) !== null) numbers[v.id] = { t: +now, views: +v.statistics.viewCount, likes: num(v.statistics.likeCount), comments: num(v.statistics.commentCount) };
      try { // watch time arrives 2 to 3 days late, so a gap here is normal
        const q = new URLSearchParams({ ids: "channel==MINE", startDate: "2026-12-24", endDate: londonDate(now), metrics: "averageViewPercentage", dimensions: "video", filters: "video==" + ids });
        for (const [id, pct] of (await okJson(await get("https://youtubeanalytics.googleapis.com/v2/reports?" + q, { headers }), "YouTube watch time")).rows ?? []) if (numbers[id] && num(pct) !== null) numbers[id].watched = Math.round(pct);
      } catch (e) { console.log(e.message); }
    }
    const c = (await okJson(await get("https://www.googleapis.com/youtube/v3/channels?part=statistics&mine=true", { headers }), "YouTube channel")).items?.[0]?.statistics;
    return { numbers, followers: num(c?.subscriberCount) };
  },
  async facebook(list, now) {
    const f = secret("facebook_page.json"), headers = { authorization: "Bearer " + f.page_token }, numbers = {}; let failed = 0;
    for (const part of chunks(list, 10)) await Promise.all(part.map(async p => {
      try { const v = await okJson(await get(`${FB}${p.id}?fields=views,likes.summary(true).limit(0),comments.summary(true).limit(0)`, { headers }), "Facebook numbers"); if (num(v.views) !== null) numbers[p.id] = { t: +now, views: +v.views, likes: num(v.likes?.summary?.total_count), comments: num(v.comments?.summary?.total_count) }; }
      catch (e) { failed++; console.log(e.message); }
    }));
    if (list.length && failed === list.length) throw new Error("Facebook gave no numbers");
    return { numbers, followers: num((await okJson(await get(`${FB}${f.page_id}?fields=followers_count`, { headers }), "Facebook Page")).followers_count) };
  },
  instagram: list => buffer(list), tiktok: list => buffer(list),
};
async function buffer(list) { // Buffer refreshes on its own clock. Until it has looked after the post went out, its zeros mean "not known yet".
  const numbers = {};
  for (const part of chunks(list, 10)) {
    const vars = Object.fromEntries(part.map((p, i) => ["i" + i, p.id])), d = await gql(get, `query(${part.map((_, i) => `$i${i}: PostId!`).join(", ")}) { ${part.map((_, i) => `p${i}: post(input: { id: $i${i} }) { metricsUpdatedAt metrics { type value } }`).join(" ")} }`, vars);
    part.forEach((p, i) => { const r = d["p" + i], t = Date.parse(r?.metricsUpdatedAt), m = Object.fromEntries((r?.metrics ?? []).map(x => [x.type, x.value])); if (!(t > Date.parse(p.when)) || num(m.views) === null) return; numbers[p.id] = { t, views: m.views, likes: num(m.reactions ?? m.likes), comments: num(m.comments), shares: num(m.shares) }; });
  }
  return { numbers, followers: null };
}

const publicPosts = () => Object.entries(posts()).flatMap(([video, apps]) => Object.entries(apps).filter(([, p]) => p.state === "public" && p.id).map(([app, p]) => ({ video, app, id: p.id, when: p.when })));

// Adds today's numbers to the diary: { posts: { "app:postId": { video, app, when, seen: [...] } }, followers: { app: { date: n } }, problems: [...] }
export async function gather(diary, now = new Date()) {
  const d = structuredClone(diary); d.posts ??= {}; d.followers ??= {}; d.problems = []; forgetBuffer();
  const all = publicPosts(), today = londonDate(now);
  await Promise.all(Object.keys(NAMES).map(async app => {
    const list = all.filter(p => p.app === app && now - Date.parse(p.when) < FOLLOW_DAYS * DAY);
    try {
      const r = await collect[app](list, now);
      for (const p of list) { const n = r.numbers[p.id]; if (!n) continue; const e = d.posts[app + ":" + p.id] ??= { video: p.video, app, when: p.when, seen: [] }; if (e.seen.at(-1)?.t === n.t) continue; e.seen.push(n); }
      if (r.followers !== null) (d.followers[app] ??= {})[today] = r.followers;
    } catch (e) { console.log(`${NAMES[app]}: ${e.message}`); d.problems.push(app); }
  }));
  return d;
}

const latest = e => e.seen.at(-1), before = (e, t) => e.seen.findLast(s => s.t <= t);
const median = a => { const s = [...a].sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
// The views a post had when it was about 2 days old, so a new video is not compared with an old one
export const early = e => { const age = s => s.t - Date.parse(e.when), ok = e.seen.filter(s => age(s) >= 30 * HOUR && age(s) <= 72 * HOUR); return ok.length ? ok.reduce((a, b) => Math.abs(age(a) - 48 * HOUR) <= Math.abs(age(b) - 48 * HOUR) ? a : b).views : null; };

// Score 1 = a normal video of ours. Each app is measured against its own middle value, so one big app does not decide everything.
export function scores(d) {
  const by = {}; for (const e of Object.values(d.posts)) { if (loadScript(e.video).format !== "short") continue; const v = early(e); if (v !== null) (by[e.app] ??= []).push([e.video, v]); }
  const s = {}; for (const list of Object.values(by)) { const m = median(list.map(x => x[1])); if (list.length < 3 || m <= 0) continue; for (const [video, v] of list) (s[video] ??= []).push(v / m); }
  return Object.entries(s).map(([video, a]) => ({ video, score: a.reduce((x, y) => x + y) / a.length })).sort((a, b) => b.score - a.score);
}
export function lessons(d) {
  const list = scores(d), theme = Object.fromEntries(read("records/topics.json", []).filter(t => t.id).map(t => [t.id, t.theme])), g = {};
  for (const x of list) if (theme[x.video]) (g[theme[x.video]] ??= []).push(x.score);
  const themes = Object.entries(g).filter(([, a]) => a.length >= MIN_THEME).map(([name, a]) => ({ name, videos: a.length, score: +median(a).toFixed(2) })).sort((a, b) => b.score - a.score);
  const ready = list.length >= MIN_SHORTS && themes.length >= 2, best = ready && themes[0].score >= 1.2 * themes[1].score ? themes[0].name : null; // a small lead is only luck
  return { compared: list.length, ready, best, themes, videos: list.map(x => ({ ...x, score: +x.score.toFixed(2) })) };
}

// Owner, 29 Dec 2026: after two weeks, are the Shorts cut from long videos worth it? Compares views at about 2 days old, app by app.
export const CUTS_START = "2026-12-29", CUTS_CHECK = "2027-01-12";
export function cutsVerdict(d) {
  const start = +london(CUTS_START, "00:00"), apps = {};
  for (const e of Object.values(d.posts)) { const f = loadScript(e.video).format, v = early(e); if (v === null || !["short", "cut"].includes(f)) continue; const g = f === "cut" ? "cuts" : Date.parse(e.when) < start ? "before" : "after"; ((apps[e.app] ??= { cuts: [], before: [], after: [] })[g]).push(v); }
  const rows = Object.entries(apps).map(([app, g]) => ({ app, ...Object.fromEntries(Object.entries(g).map(([k, a]) => [k, a.length >= 4 ? median(a) : null])) }));
  const cut = rows.filter(r => r.cuts !== null && r.after > 0).map(r => r.cuts / r.after), old = rows.filter(r => r.before > 0 && r.after !== null).map(r => r.after / r.before);
  return { rows, cut: cut.length ? median(cut) : null, normal: old.length ? median(old) : null };
}
export function cutsReport(d) {
  const r = cutsVerdict(d), x = v => v === null ? "too few" : n(v), L = ["Two-week check: Shorts cut from the long videos", "", "Typical views after about 2 days:", ...r.rows.map(q => `- ${NAMES[q.app]}: cuts ${x(q.cuts)}, new Shorts ${x(q.after)}, new Shorts before the change ${x(q.before)}`), ""];
  if (r.cut === null) L.push("Too early to say: not enough posts to compare fairly. I keep going and look again next week."); else {
    L.push(r.cut >= .8 ? "The cuts do about as well as the new Shorts, or better." : r.cut >= .4 ? "The cuts get clearly fewer views than the new Shorts, but still add some." : "The cuts do badly.");
    if (r.normal !== null) L.push(r.normal >= .8 ? "The new Shorts did not get worse since the cuts started." : "The new Shorts get fewer views since the cuts started. The cuts may be the reason, but it can also be the topics or the holidays.");
    L.push("", r.cut >= .4 && (r.normal === null || r.normal >= .8) ? "My advice: keep the cuts." : "My advice: go down to one cut a day, or stop them. Tell Claude what you want. I change nothing by myself."); }
  return L.join("\n");
}

const n = x => Math.round(x).toLocaleString("en-GB"), title = id => loadScript(id).title;
const day = t => new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/London", day: "numeric", month: "short" }).format(t);
export function report(d, now = new Date()) {
  const start = +now - 7 * DAY, all = Object.values(d.posts), L = [`Weekly results, ${day(start)} to ${day(now)}`, ""];
  const gained = e => Math.max(0, latest(e).views - (before(e, start)?.views ?? 0)), unknown = [];
  L.push("New views this week:"); let sum = 0;
  for (const app of Object.keys(NAMES)) { const list = all.filter(e => e.app === app); if (d.problems?.includes(app)) unknown.push(app); if (!list.length) { L.push(`- ${NAMES[app]}: no numbers yet`); continue; } const g = list.reduce((a, e) => a + gained(e), 0); sum += g; L.push(`- ${NAMES[app]}: ${n(g)}${d.problems?.includes(app) ? " (older numbers)" : ""}`); }
  L.push(`Total: ${n(sum)}`, "");
  const fol = Object.entries(d.followers ?? {}).map(([app, days]) => { const k = Object.keys(days).sort(), old = k.filter(x => x <= londonDate(new Date(start))).at(-1), x = days[k.at(-1)], diff = old ? x - days[old] : null; return `- ${NAMES[app]}: ${n(x)}${diff ? ` (${diff > 0 ? "+" : ""}${n(diff)} this week)` : ""}`; });
  if (fol.length) L.push("Followers:", ...fol, "Instagram and TikTok do not share this with me.", "");
  const per = {}; for (const e of all) { const x = per[e.video] ??= { views: 0, watched: null }; x.views += gained(e); if (latest(e).watched != null) x.watched = latest(e).watched; }
  const rank = Object.entries(per).sort((a, b) => b[1].views - a[1].views), line = ([id, x]) => `"${title(id)}": ${n(x.views)} views${x.watched != null ? `, YouTube viewers watched ${x.watched}% on average` : ""}`;
  if (rank.length) L.push("Most watched this week:", ...rank.slice(0, 3).map((x, i) => `${i + 1}. ${line(x)}`), "");
  try { L.push(...retentionReport(read("records/retention.json", {}))); } catch (e) { console.log(e.message); }
  const bad = Object.entries(posts()).flatMap(([id, apps]) => Object.entries(apps).filter(([, p]) => ["missed", "failed", "rejected", "unclear", "blocked"].includes(p.state) && Date.parse(p.updated) > start).map(([app, p]) => `- ${NAMES[app]}: "${title(id)}" (${p.state})`));
  if (bad.length) L.push("Posts with a problem:", ...bad, "");
  const s = lessons(d); L.push("What I learned:");
  if (!s.ready) L.push(`Too early to say. I can fairly compare ${s.compared} Shorts so far and need at least ${MIN_SHORTS}, with ${MIN_THEME} or more in two themes.`);
  else { L.push(`Best for its age: "${title(s.videos[0].video)}". Weakest: "${title(s.videos.at(-1).video)}".`); L.push(s.best ? `"${s.best}" does best, so I will make more of it and still mix in other themes.` : "No theme is clearly ahead, so I keep the mix."); }
  if (unknown.length) L.push("", `I could not read new numbers from ${unknown.map(a => NAMES[a]).join(" and ")} today.`);
  return L.join("\n").slice(0, 3900);
}

export async function daily({ live = false, now = new Date() } = {}) {
  const d = await gather(read("records/results.json", {}), now), date = londonDate(now), monday = londonDate(new Date(Date.parse(date + "T12:00:00Z") - ((weekday(date) + 6) % 7) * DAY));
  save("records/results.json", d); save("records/lessons.json", { updated: now.toISOString(), ...lessons(d) }); console.log(`${now.toISOString()} numbers saved for ${Object.keys(d.posts).length} posts`);
  try { save("records/retention.json", await collectRetention(read("records/retention.json", {}), now)); } catch (e) { console.log("Viewer curves: " + e.message); } // extra: never stops the report
  if (date >= CUTS_CHECK && !read("records/reports.json", []).includes("cuts") && (cutsVerdict(d).cut !== null || weekday(date) === 2)) { const ready = cutsVerdict(d).cut !== null; if (await alert(cutsReport(d), { live }) && ready) save("records/reports.json", [...read("records/reports.json", []), "cuts"]); }
  const sent = read("records/reports.json", []); if (sent.includes(monday) || ![1, 2, 3, 4].includes(weekday(date)) || now < london(monday, "09:00") || !Object.keys(d.posts).length) return false;
  if (!await alert(report(d, now), { live })) return false; // not sent: tomorrow's run tries again
  save("records/reports.json", [...sent, monday]); console.log("Weekly report sent"); return true;
}
if (process.argv[1]?.endsWith("src/results.mjs")) { const cmd = process.argv[2]; if (cmd === "daily") await daily({ live: process.argv.includes("--live") }); else if (cmd === "show") console.log(report(await gather(read("records/results.json", {})))); else console.log("Use: show | daily [--live]"); }
