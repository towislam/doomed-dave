import { rect, at, oval, line, shape, INK, WHITE } from "../../src/art.mjs"; import { rays, ground, hills } from "../../src/scenes.mjs"; import { dave } from "../../src/dave.mjs"; import { bigCamel } from "./shots.mjs";
export const seconds = 259200, left = .43, big = "3", small = "DAYS", ring = { x: 1660, y: 225, s: .86 };
export function draw(c) {
  const e = { W: 1920, H: 1080, cx: 960, g: 1000, T: 1.1, t: 1 }; rect(c, 0, 0, 1920, 1080, "#18B3C7"); rays(c, e, 960, 420, "#3BC7D6", 18, 0); hills(c, e, "#E08A2E", { y: 860, h: 240, step: 560, seed: 4 }); ground(c, e, "#FFCB57", { y: 940, amp: 22, step: 420 });
  at(c, 1470, 1260, 1.5, 0, () => { c.scale(-1, 1); bigCamel(c, .2, { move: 0, sly: 1, tongue: 1 }); });
  dave(c, { x: 315, y: 1580, s: 1.08, t: .4, pose: "cheeks", face: "scream", wear: "ring" });
}
