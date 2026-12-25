// Sends a Telegram message to the owner. Alerts still work when posting is stopped. In dry runs and tests it only prints.
import { key, secret, get } from "./net.mjs";
export async function alert(text, { live = false } = {}) {
  if (!live) { console.log("[alert, not sent] " + text); return false; }
  try { const r = await get(`https://api.telegram.org/bot${key("TELEGRAM_BOT_TOKEN")}/sendMessage`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ chat_id: secret("telegram_chat.json").chat_id, text: "Doomed Dave: " + text }) }); return r.ok; } catch { console.log("Telegram alert could not be sent"); return false; }
}
