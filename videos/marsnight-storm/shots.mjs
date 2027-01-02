// Uses the pictures of the long video, in a tall frame.
import { shots as s, sets, ambience, D, OUT, gary } from "../marsnight/shots.mjs";
import { oval, shape, hash, clamp } from "../../src/art.mjs";
export { sets, ambience };
export const shots = { ...s, hook: [{ set: "night", sfx: ["roar"], cam: { z: [1.02, 1.12], shake: 5 }, dave: D(-60, { pose: "cheeks", face: "shock", wear: OUT }), back: (c, e) => { const u = clamp(.25 + e.t / 3); for (let i = 0; i < 11; i++) oval(c, e.W + 320 - u * e.W * .95 + hash(i) * 300, i * e.g / 10 + 30, 260, 170, i % 2 ? "#8A4A34" : "#6B3226", 0); } }] };
