// Read-only: checks the app, swaps the short token for a long-lived Page token, reads the Page name. Posts nothing.
// Never prints the secret or any token.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
const PAGE = "Doomed Dave", NEED = ["pages_show_list", "pages_read_engagement", "pages_manage_posts"];
const G = "https://graph.facebook.com/v27.0/";
const file = new URL("../secrets/facebook_page.json", import.meta.url);
const fail = m => { console.log("failed: " + m); process.exit(1); };
try { process.loadEnvFile(fileURLToPath(new URL("../.env", import.meta.url))); } catch { fail("could not load .env"); }
const env = k => (process.env[k] ?? "").trim();
const id = env("FACEBOOK_APP_ID"), secret = env("FACEBOOK_APP_SECRET"), short = env("FACEBOOK_SHORT_TOKEN");
if (!/^\d{10,20}$/.test(id)) fail("the App ID should be only a long number");
if (!/^[0-9a-f]{32}$/i.test(secret)) fail("the App Secret does not look right (normally 32 letters and numbers)");
async function get(path, params, token, step) {
  let b;
  try { b = await (await fetch(G + path + "?" + new URLSearchParams(params), token ? { headers: { authorization: "Bearer " + token } } : {})).json(); } catch { fail(step + ": no connection"); }
  if (b.error) { let m = `${step}: ${b.error.message} (code ${b.error.code})`; for (const s of [secret, short, token]) if (s) m = m.replaceAll(s, "[hidden]"); fail(m); }
  return b;
}
const appToken = `${id}|${secret}`;
console.log("App: works (" + (await get(id, { fields: "name" }, appToken, "app check")).name + ")");
let page;
if (short) {
  const long = (await get("oauth/access_token", { grant_type: "fb_exchange_token", client_id: id, client_secret: secret, fb_exchange_token: short }, null, "token swap")).access_token;
  const granted = (await get("me/permissions", {}, long, "permissions")).data.filter(p => p.status === "granted").map(p => p.permission);
  const missing = NEED.filter(p => !granted.includes(p));
  if (missing.length) fail("these permissions were not allowed: " + missing.join(", "));
  const pages = (await get("me/accounts", { fields: "id,name,tasks,access_token", limit: 100 }, long, "page list")).data;
  page = pages.find(p => p.name === PAGE);
  if (!page) fail(`no Page called "${PAGE}" was shared (${pages.length} Page(s) shared)`);
  if (!page.tasks?.includes("CREATE_CONTENT")) fail("this account may not post to the Page");
  writeFileSync(file, JSON.stringify({ page_id: page.id, page_token: page.access_token }), { mode: 0o600 });
} else if (existsSync(file)) { const s = JSON.parse(readFileSync(file, "utf8")); page = { id: s.page_id, access_token: s.page_token }; }
else { console.log("Page: waiting for the short token"); process.exit(0); }
const info = await get(page.id, { fields: "name,link,is_published" }, page.access_token, "page check");
const d = (await get("debug_token", { input_token: page.access_token }, appToken, "token check")).data;
console.log(`Page: works (${info.name}, ${info.link}, published: ${info.is_published})`);
console.log("Token ends: " + (d.expires_at ? new Date(d.expires_at * 1000).toISOString().slice(0, 10) : "no end date") + ", data access ends: " + (d.data_access_expires_at ? new Date(d.data_access_expires_at * 1000).toISOString().slice(0, 10) : "no end date"));
