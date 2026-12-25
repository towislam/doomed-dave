// Finds the owner's chat (first run only) and sends ONE test message. Never prints the token or chat id.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
const fail = m => { console.log("failed: " + m); process.exit(1); };
try { process.loadEnvFile(fileURLToPath(new URL("../.env", import.meta.url))); } catch { fail("could not load .env"); }
const token = (process.env.TELEGRAM_BOT_TOKEN ?? "").trim();
if (!token) fail("the token is empty in .env");
if (!/^\d+:[\w-]{30,}$/.test(token)) fail("the token does not look right (part missing, or extra characters)");
const api = async (method, body = {}) => {
  let r;
  try { r = await (await fetch(`https://api.telegram.org/bot${token}/${method}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) })).json(); }
  catch { fail(method + ": no connection"); }
  if (!r.ok) fail(`${method}: ${r.error_code} ${r.description}`);
  return r.result;
};
const me = await api("getMe");
console.log(`Bot: works (${me.first_name}, @${me.username})`);
const file = new URL("../secrets/telegram_chat.json", import.meta.url);
let chat;
if (existsSync(file)) chat = JSON.parse(readFileSync(file, "utf8")).chat_id;
else {
  const people = new Map((await api("getUpdates")).map(u => u.message?.chat).filter(c => c?.type === "private").map(c => [c.id, c.first_name]));
  if (people.size === 0) fail("no chat found: open the bot in Telegram and press Start");
  if (people.size > 1) fail("more than one person has messaged the bot: " + [...people.values()].join(", "));
  chat = [...people.keys()][0];
  console.log("Chat found: " + [...people.values()][0]);
}
await api("sendMessage", { chat_id: chat, text: "Hi, it's Dave. 👋 This is a test, and nothing is broken yet. If something goes wrong, I'll tell you here." });
writeFileSync(file, JSON.stringify({ chat_id: chat }), { mode: 0o600 });
console.log("Test message: sent");
