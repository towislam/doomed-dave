import { rect, at, line, poly, WHITE, INK } from "../../src/art.mjs"; import { rays, ground, bits, peaks } from "../../src/scenes.mjs"; import { mammoth } from "../../src/beasts.mjs"; import { dave } from "../../src/dave.mjs";
export const seconds = 50400, left = .58, big = "14", small = "HOURS", ring = { x: 812, y: 236, s: .94 };
export function draw(c) {
  const e = { W: 1920, H: 1080, cx: 960, g: 1000, T: 1.1, t: 1 }; rect(c, 0, 0, 1920, 1080, "#FF8A2B"); rays(c, e, 900, 620, "#FFB347", 18, 0); peaks(c, e, "#8C3B4A", { y: 960, h: 420, snow: "#FFE3CF", seed: 4 }); ground(c, e, "#F4FAFD", { y: 950, amp: 14 });
  at(c, 1570, 1120, 1.56, 0, () => { c.scale(-1, 1); mammoth(c, .35, { move: 0 }); }); bits(c, e, { n: 60, r: 9, alpha: .95 });
  dave(c, { x: 380, y: 1600, s: 1.1, t: .4, pose: "cheeks", face: "scream", wear: "fur" });
}
