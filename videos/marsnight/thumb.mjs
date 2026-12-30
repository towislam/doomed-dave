import { rect, at, oval, line, box, text, clamp, INK, WHITE, YELLOW, TAU, hash } from "../../src/art.mjs"; import { rays, ground, hills, glow } from "../../src/scenes.mjs"; import { dave } from "../../src/dave.mjs"; import { gary, crewman } from "./shots.mjs";
export const seconds = 28800, left = .67, big = "8", small = "HOURS", ring = { x: 1690, y: 215, s: .78 };
const e = { W: 1920, H: 1080, cx: 960, g: 1000, T: 1.1, t: 1 };
const ideas = {
  // a dark shape fills the window, Dave and Gary scream
  window: c => { rect(c, 0, 0, 1920, 1080, "#1E8C9A"); rays(c, e, 500, 500, "#27A0AE", 18, 0); oval(c, 1200, 640, 450, 450, "#C9D3DD", 34); oval(c, 1200, 640, 374, 374, "#5BB0F0", 26); c.save(); c.beginPath(); c.arc(1200, 640, 362, 0, TAU); c.clip(); glow(c, 1230, 760, 420, "#D9F3FF", .8); crewman(c, 1030, 1330, 1.05, .25, 1); crewman(c, 1450, 1360, 1.1, .5, 2); crewman(c, 1240, 1420, 1.35, .1, 3); c.restore(); dave(c, { x: 400, y: 1500, s: 1.08, t: .4, pose: "cheeks", face: "scream", wear: ["suit", "notehat"] }); gary(c, 760, 930, .95, .3, { face: "fear", look: 1 }); },
  // alone under a huge planet sky, one red button
  outside: c => { rect(c, 0, 0, 1920, 1080, "#241C4A"); for (let i = 0; i < 60; i++) oval(c, hash(i) * 1920, hash(i * 3) * 700, 7, 7, WHITE, 0); glow(c, 1150, 760, 700, "#6FB8F0", .7); hills(c, e, "#7E3F3A", { y: 820, h: 180, seed: 7 }); ground(c, e, "#C9582F", { y: 900 }); for (let i = 0; i < 4; i++) crewman(c, 900 + i * 240, 960, .72, .3 * i, i); dave(c, { x: 400, y: 1540, s: 1.1, t: .4, pose: "cheeks", face: "scream", wear: ["suit", "helmet", "notehatH"] }); },
  // one giant dusty stranger reaching in
  giant: c => { rect(c, 0, 0, 1920, 1080, "#E8502F"); rays(c, e, 1250, 500, "#F2683F", 18, 0); crewman(c, 1230, 1560, 1.75, .2, 2); dave(c, { x: 400, y: 1520, s: 1.08, t: .4, pose: "cheeks", face: "scream", wear: ["suit", "notehat"] }); gary(c, 760, 940, .85, .3, { face: "fear", look: 1 }); },
};
export const draw = (c, which = "window") => ideas[which](c);
export const names = Object.keys(ideas);
