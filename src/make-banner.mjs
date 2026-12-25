// Draws the YouTube banner and Facebook cover. Run: node src/make-banner.mjs
import { writeFileSync } from "node:fs";
import { createCanvas, INK, WHITE, RED, YELLOW, CREAM, rect, shape, line, oval, curve, at, text, TAU } from "./art.mjs";
import { dave } from "./dave.mjs";
import { shark, trex, volcano, tornado } from "./beasts.mjs";
function draw(W, H, L) {
  const cv = createCanvas(W, H), c = cv.getContext("2d"), g = L.ground;
  rect(c, 0, 0, W, H, YELLOW);
  c.save(); c.translate(L.dave[0], g - 180 * L.k); for (let i = 0; i < 28; i += 2) { c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, W * 1.2, i * TAU / 28, (i + 1) * TAU / 28); c.fillStyle = "#FFD241"; c.fill(); } c.restore();
  const big = (fn, [x, y, s], o) => at(c, x, y, s, 0, () => fn(c, 1.32, o));
  big(volcano, L.volcano); 
  shape(c, `M-40 ${g}C${W * .2} ${g - 26} ${W * .3} ${g + 14} ${W * .5} ${g}C${W * .7} ${g - 18} ${W * .85} ${g + 12} ${W + 40} ${g - 6}V${H + 60}H-40Z`, "#F08A24", 14 * L.k + 4);
  big(tornado, L.tornado, { debris: true });
  big(trex, L.trex, { jaw: .9 });
  for (const [x, y, r] of [[.08, .3, 1], [.3, .62, 1.6], [.47, .35, .8], [.62, .7, 1.4], [.8, .42, 1], [.94, .66, 1.7]]) at(c, x * W, g + (H - g) * y + 40, r, 0, () => { oval(c, 0, 0, 74, 20, "#D97614", 0); line(c, [[-26, -4], [8, 4]], 7, "#B55F0C"); });
  // the shark swims through the ground, because of course it does
  const wx = L.shark[0] - 60 * L.shark[2], wy = L.shark[1] + 120 * L.shark[2], q = L.shark[2];
  c.save(); c.beginPath(); c.rect(0, 0, W, wy + 40 * q); c.clip(); at(c, L.shark[0], L.shark[1], q, -.32, () => shark(c, .2, { jaw: 1 })); c.restore();
  at(c, wx, wy, q, 0, () => shape(c, "M-420 60C-400 -20 -330 -40 -280 10C-240 -60 -150 -60 -110 0C-70 -60 30 -60 70 4C110 -50 200 -50 230 10C290 -20 340 10 350 60C300 110 -360 110 -420 60Z", "#35A7F2", 16));
  dave(c, { x: L.dave[0], y: L.dave[1], s: L.dave[2], pose: "march", face: "proud", hold: "umbrella", t: 1.16 });
  const [tx, ty, ts] = L.text;
  text(c, "HOW LONG WOULD", tx, ty, ts, { lw: ts * .24 });
  text(c, "YOU SURVIVE?", tx, ty + ts * 1.16, ts * 1.24, { fill: RED, stroke: INK, lw: ts * .27 });
  if (L.debug) { c.strokeStyle = "#f0f"; c.lineWidth = 4; for (const b of L.debug) c.strokeRect(...b); }
  return cv;
}
const yt = { k: 1, ground: 868, dave: [800, 908, .235], text: [1410, 690, 108], volcano: [300, 880, .85], tornado: [2400, 900, .85], trex: [2130, 940, [-.5, .5]], shark: [610, 850, .3] };
const fb = { k: 1, ground: 800, dave: [690, 856, .33], text: [1380, 366, 108], volcano: [390, 812, .7], tornado: [1780, 836, .4], trex: [1530, 862, [-.45, .45]], shark: [1040, 806, .42] };
const dbg = process.argv.includes("--guides");
if (dbg) { yt.debug = [[508, 508.5, 1544, 423], [0, 508.5, 2560, 423]]; fb.debug = [[0, 140, 1920, 800], [0, 184, 1920, 711]]; }
const dir = dbg ? "tmp/" : "channel-art/";
const a = draw(2560, 1440, yt), b = draw(1920, 1080, fb);
writeFileSync(dir + "youtube-banner.png", a.toBuffer("image/png")); writeFileSync(dir + "facebook-cover.png", b.toBuffer("image/png"));
