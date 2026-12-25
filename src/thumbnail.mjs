// Makes the thumbnail of a long video: node src/thumbnail.mjs <id>. The time on it must really appear on the clock in the video.
import { writeFileSync } from "node:fs"; import { pathToFileURL } from "node:url";
import { createCanvas, text, oval, at, INK, RED, TAU } from "./art.mjs"; import { ROOT, loadScript } from "./timeline.mjs";
export async function thumbnail(id) {
  const m = await import(pathToFileURL(ROOT + `videos/${id}/thumb.mjs`).href), s = loadScript(id); if (!s.clock.some(k => k.v === m.seconds)) throw new Error("The time on the thumbnail is not on the clock in the video");
  const cv = createCanvas(1920, 1080), c = cv.getContext("2d"); m.draw(c);
  at(c, m.ring.x, m.ring.y, m.ring.s ?? 1, 0, () => { oval(c, 0, 0, 236, 236, INK, 0); oval(c, 0, 0, 176, 176, "#FFE07A", 0); c.lineWidth = 44; c.strokeStyle = "#4A4852"; c.beginPath(); c.arc(0, 0, 202, 0, TAU); c.stroke(); c.strokeStyle = RED; c.beginPath(); c.arc(0, 0, 202, -TAU / 4, -TAU / 4 + TAU * m.left); c.stroke(); text(c, m.big, 0, 40, 210, { lw: 0, fill: RED, max: 300 }); text(c, m.small, 0, 110, 72, { lw: 0, fill: INK }); });
  const o = createCanvas(1280, 720); o.getContext("2d").drawImage(cv, 0, 0, 1280, 720); const f = ROOT + `output/${id}-thumbnail.jpg`; writeFileSync(f, o.toBuffer("image/jpeg", 92)); return f;
}
if (process.argv[1]?.endsWith("thumbnail.mjs")) console.log((await thumbnail(process.argv[2])).replace(ROOT, ""));
