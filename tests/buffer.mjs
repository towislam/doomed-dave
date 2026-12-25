// Read-only check: lists the connected channels. Posts nothing. Never prints the key.
import { fileURLToPath } from "node:url";
const fail = m => { console.log("failed: " + m); process.exit(1); };
try { process.loadEnvFile(fileURLToPath(new URL("../.env", import.meta.url))); } catch { fail("could not load .env"); }
const key = (process.env.BUFFER_API_KEY ?? "").trim();
if (!key) fail("the Buffer key is empty in .env");
if (!/^[\x21-\x7e]+$/.test(key)) fail("the Buffer key contains spaces or odd characters");
async function q(query, variables = {}) {
  let r, b;
  try {
    r = await fetch("https://api.buffer.com", { method: "POST", headers: { "content-type": "application/json", authorization: "Bearer " + key }, body: JSON.stringify({ query, variables }) });
    b = await r.json();
  } catch { fail("no usable answer from Buffer" + (r ? ` (HTTP ${r.status})` : "")); }
  if (!r.ok || b.errors) fail(`HTTP ${r.status} ${(b.errors ?? []).map(e => e.message).join("; ").replaceAll(key, "[key]")}`);
  return b.data;
}
const { account } = await q("query { account { organizations { id name } } }");
console.log("Key: works");
for (const o of account.organizations) {
  const { channels } = await q("query($id: OrganizationId!) { channels(input: { organizationId: $id }) { name displayName service type isQueuePaused } }", { id: o.id });
  for (const c of channels) console.log(`  - ${c.service} (${c.type}): ${c.displayName ?? ""} / ${c.name}${c.isQueuePaused ? " [paused]" : ""}`);
  if (!channels.length) console.log("  no channels connected");
}
