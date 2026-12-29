// Finds the words Dave was saying when YouTube viewers left. Only reads from YouTube. No Claude, no voice credits.
//   node src/retention.mjs show     looks now and prints it, saves nothing
// src/results.mjs calls collectRetention() once a day and saves records/retention.json.
import { read, at, posts, londonDate } from "./state.mjs";
import { google } from "./apps.mjs";
import { get, okJson } from "./net.mjs";
import { timeline, loadScript } from "./timeline.mjs";

const MIN_VIEWS = 50, KEEP_DAYS = 35, DAY = 864e5; // a curve of a few viewers is only luck

// Share of the viewers still there at part x (0 to 1) of the video. Rewatching pushes a Short above 100%, so the highest point counts as everybody.
export function curve(rows) {
  const p = rows.map(r => [+r[0], +r[1]]).filter(r => r.every(Number.isFinite)).sort((a, b) => a[0] - b[0]); if (p.length < 20) return null;
  const smooth = p.map((r, i) => { const w = p.slice(Math.max(0, i - 1), i + 2); return [r[0], w.reduce((s, q) => s + q[1], 0) / w.length]; }), top = Math.max(...smooth.map(r => r[1])); if (!(top > 0)) return null;
  return x => { const i = smooth.findIndex(r => r[0] >= x); if (i < 0) return smooth.at(-1)[1] / top; if (!i) return smooth[0][1] / top; const [a, b] = [smooth[i - 1], smooth[i]]; return (a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0])) / top; };
}
// lines: [{ id, text, a, b }]. Loses = percent of the viewers of that moment who left during the line; perSecond makes long and short lines comparable.
export function drops(rows, lines, end) {
  const f = curve(rows); if (!f) return null;
  const out = lines.map((l, i) => { const a = l.a, b = lines[i + 1]?.a ?? Math.min(end, l.b), s = f(a / end), e = f(b / end), lost = s > 0 ? 100 * (s - e) / s : 0; return { line: l.id, text: l.text, at: +a.toFixed(1), seconds: +(b - a).toFixed(1), lost: +lost.toFixed(1), perSecond: +(lost / Math.max(.5, b - a)).toFixed(1) }; });
  return { finish: Math.round(100 * f(.97)), worst: out.filter(x => x.lost > 0).sort((x, y) => y.perSecond - x.perSecond).slice(0, 3), best: [...out].sort((x, y) => x.perSecond - y.perSecond).slice(0, 2) };
}
async function lineTimes(id) { // needs only the saved voice lines; a budget of 0 means it can never buy voice
  const tl = await timeline(id, { budget: 0 }); return { end: tl.end, lines: tl.lines.map(l => ({ id: l.id, text: l.text.replace(/\[[^\]]*\]\s*/g, ""), a: l.a, b: l.b })) };
}
export async function collectRetention(old = {}, now = new Date(), times = lineTimes) {
  const out = { ...old.videos }, headers = await google(), res = read("records/results.json", {}).posts ?? {};
  for (const [video, apps] of Object.entries(posts())) {
    const p = apps.youtube; if (p?.state !== "public" || !p.id || now - Date.parse(p.when) > KEEP_DAYS * DAY || (res["youtube:" + p.id]?.seen.at(-1)?.views ?? 0) < MIN_VIEWS) continue;
    try {
      const q = new URLSearchParams({ ids: "channel==MINE", startDate: "2026-12-24", endDate: londonDate(now), metrics: "audienceWatchRatio", dimensions: "elapsedVideoTimeRatio", filters: "video==" + p.id });
      const rows = (await okJson(await get("https://youtubeanalytics.googleapis.com/v2/reports?" + q, { headers }), "YouTube viewer curve")).rows ?? []; if (!rows.length) continue; // arrives 2 to 3 days late
      const t = await times(video), d = drops(rows, t.lines, t.end); if (d) out[video] = { format: loadScript(video).format, views: res["youtube:" + p.id].seen.at(-1).views, ...d };
    } catch (e) { console.log(`Viewer curve of ${video}: ${e.message}`); }
  }
  return { updated: now.toISOString(), videos: out };
}
const cut = s => s.length > 70 ? s.slice(0, 67).replace(/\s+\S*$/, "") + "..." : s;
export function retentionReport(r) { // short lines for the weekly Telegram report
  const v = Object.entries(r?.videos ?? {}).sort((a, b) => b[1].views - a[1].views).slice(0, 3); if (!v.length) return [];
  return ["Where YouTube viewers left:", ...v.filter(([, x]) => x.worst.length).map(([id, x]) => `- "${loadScript(id).title}": ${x.finish}% stayed to the end. Most left at second ${Math.round(x.worst[0].at)}: "${cut(x.worst[0].text)}"`), ""];
}
if (process.argv[1]?.endsWith("src/retention.mjs")) { const r = await collectRetention(read("records/retention.json", {})); for (const [id, x] of Object.entries(r.videos)) { console.log(`\n${id}: ${x.views} views, ${x.finish}% stayed to the end`); for (const w of x.worst) console.log(`  LEFT  second ${w.at}, ${w.lost}% in ${w.seconds}s: ${w.text}`); for (const w of x.best) console.log(`  STAY  second ${w.at}, ${w.lost}% in ${w.seconds}s: ${w.text}`); } console.log("\n" + retentionReport(r).join("\n")); }
