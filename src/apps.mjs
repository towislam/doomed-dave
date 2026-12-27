// One section per app: send a finished video for a set time, look up its status, and take it back if possible.
import { readFileSync, statSync, existsSync } from "node:fs";
import { at } from "./state.mjs";
import { write, get, undo, okJson, key, secret } from "./net.mjs";
const J = { "content-type": "application/json; charset=UTF-8" };
export async function google() { const c = secret("client_secret.json").installed, r = await okJson(await get("https://oauth2.googleapis.com/token", { method: "POST", body: new URLSearchParams({ client_id: c.client_id, client_secret: c.client_secret, refresh_token: secret("youtube_token.json").refresh_token, grant_type: "refresh_token" }) }), "YouTube sign-in"); return { authorization: "Bearer " + r.access_token }; }
const buf = () => ({ ...J, authorization: "Bearer " + key("BUFFER_API_KEY") });
export const gql = async (send, query, variables) => (await okJson(await send("https://api.buffer.com", { method: "POST", headers: buf(), body: JSON.stringify({ query, variables }) }), "Buffer")).data;
let place; async function channel(service) { place ??= await (async () => { const { account } = await gql(get, "query { account { organizations { id } } }"), org = account.organizations[0].id; return { org, list: (await gql(get, "query($id: OrganizationId!) { channels(input: { organizationId: $id }) { id service isDisconnected isLocked } }", { id: org })).channels }; })(); const c = place.list.find(c => c.service === service); if (!c || c.isDisconnected || c.isLocked) throw new Error(`Buffer: ${service} is not connected`); return { org: place.org, id: c.id }; }
export const forgetBuffer = () => { place = undefined; };
export const FB = "https://graph.facebook.com/v27.0/";
// AI label per app, all off since 27 Dec 2026 (owner's decision, see DECISIONS.md section 8). If an app gives a warning, set that app to true.
export const AI_LABEL = { instagram: false, facebook: false, tiktok: false };
// The exact content of each post, also used by the dry run. No keys in here.
export function describe(app, v, when) {
  if (app === "youtube") return { snippet: { title: v.title, description: v.text, tags: v.tags, categoryId: "24", defaultLanguage: "en-GB", defaultAudioLanguage: "en-GB" }, status: { privacyStatus: "private", publishAt: when.toISOString(), selfDeclaredMadeForKids: false, containsSyntheticMedia: false, license: "youtube", embeddable: true } };
  if (app === "facebook") return { upload_phase: "finish", video_state: "SCHEDULED", scheduled_publish_time: Math.floor(when / 1000), is_ai_generated: AI_LABEL.facebook, title: v.title, description: v.text };
  if (app === "instagram") return { text: v.text, schedulingType: "automatic", mode: "customScheduled", dueAt: when.toISOString(), metadata: { instagram: { type: "reel", shouldShareToFeed: true, isAiGenerated: AI_LABEL.instagram } } };
  if (app === "tiktok") return { text: v.text, schedulingType: "automatic", mode: "customScheduled", dueAt: when.toISOString(), metadata: { tiktok: { isAiGenerated: AI_LABEL.tiktok } } };
  throw new Error("Unknown app " + app);
}
export const send = {
  async youtube(v, when, o) {
    const auth = await google(), size = statSync(v.file).size, start = await write("https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status", { method: "POST", headers: { ...auth, ...J, "x-upload-content-length": String(size), "x-upload-content-type": "video/mp4" }, body: JSON.stringify(describe("youtube", v, when)) }, o);
    if (!start.ok) await okJson(start, "YouTube start"); o.risky?.(); const done = await okJson(await write(start.headers.get("location"), { method: "PUT", headers: { ...auth, "content-type": "video/mp4", "content-length": String(size) }, body: readFileSync(v.file) }, o), "YouTube upload"); o.onId?.(done.id);
    if (done.status?.privacyStatus && done.status.privacyStatus !== "private") throw new Error("YouTube did not keep the upload private"); 
    if (v.thumbnail && existsSync(v.thumbnail)) try { await okJson(await write(`https://www.googleapis.com/upload/youtube/v3/thumbnails/set?videoId=${done.id}&uploadType=media`, { method: "POST", headers: { ...auth, "content-type": "image/jpeg" }, body: readFileSync(v.thumbnail) }, o), "YouTube thumbnail"); } catch (e) { o.warn?.(`the thumbnail was not accepted (${e.message}); please add it in YouTube Studio`); } return done.id;
  },
  async facebook(v, when, o) {
    const f = secret("facebook_page.json"), auth = { authorization: "Bearer " + f.page_token }, s = await okJson(await write(FB + f.page_id + "/video_reels", { method: "POST", headers: { ...auth, ...J }, body: JSON.stringify({ upload_phase: "start" }) }, o), "Facebook start");
    await okJson(await write("https://rupload.facebook.com/video-upload/v27.0/" + s.video_id, { method: "POST", headers: { authorization: "OAuth " + f.page_token, offset: "0", file_size: String(statSync(v.file).size), "content-type": "application/octet-stream" }, body: readFileSync(v.file) }, o), "Facebook upload");
    o.risky?.(); o.onId?.(s.video_id); await okJson(await write(FB + f.page_id + "/video_reels", { method: "POST", headers: { ...auth, ...J }, body: JSON.stringify({ ...describe("facebook", v, when), video_id: s.video_id }) }, o), "Facebook schedule"); return s.video_id;
  },
  instagram: (v, when, o) => buffer("instagram", v, when, o), tiktok: (v, when, o) => buffer("tiktok", v, when, o),
};
async function buffer(app, v, when, o) {
  const c = await channel(app), b64 = s => Buffer.from(s).toString("base64"), a = await okJson(await write("https://uploads.buffer.com/uploads", { method: "POST", headers: { authorization: buf().authorization, "tus-resumable": "1.0.0", "content-type": "application/offset+octet-stream", "upload-length": String(statSync(v.file).size), "upload-metadata": `filename ${b64(v.id + ".mp4")},organizationId ${b64(c.org)}` }, body: readFileSync(v.file) }, o), "Buffer upload"); if (a.status !== "ready") throw new Error("Buffer has not finished reading the video");
  o.risky?.(); const { createPost: r } = await gql((u, q) => write(u, q, o), "mutation($input: CreatePostInput!) { createPost(input: $input) { ... on PostActionSuccess { post { id status } } ... on MutationError { message } } }", { input: { ...describe(app, v, when), channelId: c.id, assets: [{ video: { id: a.id } }] } }); if (!r.post) throw Object.assign(new Error("Buffer: " + (r.message ?? "no post made")), { sure: true }); o.onId?.(r.post.id); return r.post.id;
}
// "waiting", "public" or "failed"
export const status = {
  async youtube(id) { const b = await okJson(await get(`https://www.googleapis.com/youtube/v3/videos?part=status&id=${encodeURIComponent(id)}`, { headers: await google() }), "YouTube status"), s = b.items?.[0]?.status; if (!s || ["failed", "rejected", "deleted"].includes(s.uploadStatus)) return "failed"; return s.privacyStatus === "public" && s.uploadStatus === "processed" ? "public" : "waiting"; },
  async facebook(id) { const f = secret("facebook_page.json"), s = (await okJson(await get(`${FB}${id}?fields=status`, { headers: { authorization: "Bearer " + f.page_token } }), "Facebook status")).status ?? {}; if (["error", "expired", "upload_failed"].includes(s.video_status) || s.publishing_phase?.publish_status === "error") return "failed"; return s.publishing_phase?.publish_status === "published" ? "public" : "waiting"; },
  instagram: id => buffered(id), tiktok: id => buffered(id),
};
async function buffered(id) { const p = (await gql(get, "query($id: PostId!) { post(input: { id: $id }) { status externalLink } }", { id })).post; return p.status === "sent" ? "public" : p.status === "error" ? "failed" : "waiting"; }
// Public web address of a post, for the Telegram message
export const link = async (app, id) => app === "youtube" ? "https://youtu.be/" + id : app === "facebook" ? `https://www.facebook.com/reel/${id}/` : (await gql(get, "query($id: PostId!) { post(input: { id: $id }) { externalLink } }", { id })).post.externalLink;
export const takeBack = { // YouTube cannot be undone with the access the owner gave (upload and read only)
  async facebook(id) { const f = secret("facebook_page.json"); await okJson(await undo(FB + id, { method: "DELETE", headers: { authorization: "Bearer " + f.page_token } }), "Facebook delete"); },
  instagram: id => unbuffer(id), tiktok: id => unbuffer(id),
};
async function unbuffer(id) { await gql(undo, "mutation($id: PostId!) { deletePost(input: { id: $id }) { __typename } }", { id }); }
export async function doctor() { // reads only
  const tests = { YouTube: async () => { const b = await okJson(await get("https://www.googleapis.com/youtube/v3/channels?part=snippet&mine=true", { headers: await google() }), "YouTube"); return b.items[0].snippet.title; }, "Buffer Instagram": async () => (await channel("instagram"), "connected"), "Buffer TikTok": async () => (await channel("tiktok"), "connected"), Facebook: async () => { const f = secret("facebook_page.json"); return (await okJson(await get(`${FB}${f.page_id}?fields=name`, { headers: { authorization: "Bearer " + f.page_token } }), "Facebook")).name; }, Telegram: async () => (await okJson(await get(`https://api.telegram.org/bot${key("TELEGRAM_BOT_TOKEN")}/getMe`), "Telegram")).result.first_name };
  for (const [n, f] of Object.entries(tests)) try { console.log(`${n}: works (${await f()})`); } catch (e) { console.log(`${n}: failed (${String(e.message).replace(/bot\d+:[\w-]+/g, "[hidden]")})`); process.exitCode = 1; }
}
