// Signs in once, then only READS the channel name and analytics access. Uploads nothing.
// Never prints codes, secrets or tokens. Keeps the token only if the channel is the expected one.
import { createServer } from "node:http";
import { randomBytes, createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { spawn } from "node:child_process";
const EXPECTED = "@doomeddaveyt";
const SCOPES = ["youtube.upload", "youtube.readonly", "yt-analytics.readonly"].map(s => "https://www.googleapis.com/auth/" + s);
const dir = new URL("../secrets/", import.meta.url);
const fail = m => { console.log("failed: " + m); process.exit(1); };
let c;
try { c = JSON.parse(readFileSync(new URL("client_secret.json", dir), "utf8")).installed; } catch { fail("could not load the sign-in file"); }
if (!c) fail("the sign-in file is not a Desktop app type");
const b64 = b => b.toString("base64url");
const verifier = b64(randomBytes(48)), state = b64(randomBytes(24));
const server = createServer();
await new Promise(r => server.listen(0, "127.0.0.1", r));
const redirect = `http://127.0.0.1:${server.address().port}`;
const code = await new Promise(resolve => {
  setTimeout(() => fail("no sign-in within 15 minutes"), 15 * 60e3).unref();
  server.on("request", (q, r) => {
    const p = new URL(q.url, redirect).searchParams;
    if (p.get("state") !== state) { r.writeHead(404).end(); return; }
    r.writeHead(200, { "content-type": "text/html" }).end("<h2>Done. You can close this tab and go back to Claude.</h2>");
    if (p.get("error")) setTimeout(() => fail("Google said: " + p.get("error")), 200); else resolve(p.get("code"));
  });
  const u = "https://accounts.google.com/o/oauth2/v2/auth?" + new URLSearchParams({ client_id: c.client_id, redirect_uri: redirect, response_type: "code",
    scope: SCOPES.join(" "), access_type: "offline", prompt: "consent select_account", state, code_challenge: b64(createHash("sha256").update(verifier).digest()), code_challenge_method: "S256" });
  spawn("open", [u]); console.log("sign-in page opened");
});
server.close(); server.closeAllConnections();
const tr = await fetch("https://oauth2.googleapis.com/token", { method: "POST", body: new URLSearchParams({ client_id: c.client_id, client_secret: c.client_secret, code, code_verifier: verifier, grant_type: "authorization_code", redirect_uri: redirect }) });
const t = await tr.json();
if (!tr.ok) fail("token step: " + t.error);
const missing = SCOPES.filter(s => !(t.scope ?? "").split(" ").includes(s));
const get = async u => { const r = await fetch(u, { headers: { authorization: "Bearer " + t.access_token } }); const b = await r.json(); return { ok: r.ok, b, why: `HTTP ${r.status} ${b.error?.errors?.[0]?.reason ?? b.error?.status ?? ""}` }; };
const discard = async m => { await fetch("https://oauth2.googleapis.com/revoke", { method: "POST", body: new URLSearchParams({ token: t.access_token }) }); fail(m + " (access removed, nothing saved)"); };
if (missing.length) await discard("these boxes were not ticked: " + missing.map(s => s.split("/").pop()).join(", "));
const ch = await get("https://www.googleapis.com/youtube/v3/channels?part=snippet,statistics,status&mine=true");
if (!ch.ok) await discard("channel check: " + ch.why);
const i = ch.b.items?.[0];
if (!i) await discard("this account has no YouTube channel");
console.log(`Channel: ${i.snippet.title} (${i.snippet.customUrl}), videos: ${i.statistics.videoCount}, long uploads: ${i.status.longUploadsStatus}`);
if (i.snippet.customUrl?.toLowerCase() !== EXPECTED) await discard("wrong channel");
const d = new Date().toISOString().slice(0, 10);
const an = await get(`https://youtubeanalytics.googleapis.com/v2/reports?ids=channel==MINE&startDate=2026-12-01&endDate=${d}&metrics=views`);
console.log("Analytics: " + (an.ok ? "works" : "failed " + an.why));
if (!t.refresh_token) await discard("Google gave no long-term sign-in");
writeFileSync(new URL("youtube_token.json", dir), JSON.stringify({ refresh_token: t.refresh_token, scope: t.scope, created: new Date().toISOString() }), { mode: 0o600 });
console.log("Sign-in saved privately. Time limit on sign-in: " + (t.refresh_token_expires_in ? Math.round(t.refresh_token_expires_in / 86400) + " days" : "none reported"));
process.exit(0);
