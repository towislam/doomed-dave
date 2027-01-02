// Uses the pictures of the long video, in a tall frame.
import { shots as s, sets, ambience, D, OUT, gary } from "../marsnight/shots.mjs";
import { YELLOW, text, at, oval, shape } from "../../src/art.mjs";
export { sets, ambience };
// the potato comparison, with room for the sign between them
const moon = c => { shape(c, "M-190 20C-210 -90 -120 -160 0 -140C90 -160 200 -100 190 10C200 110 100 150 0 134C-100 150 -180 110 -190 20Z", "#A79A94", 20); for (const [a, b, r] of [[-90, -30, 40], [60, 40, 30], [90, -60, 24], [-20, 80, 20], [0, -80, 18]]) oval(c, a, b, r, r * .8, "#7F736F", 12); };
const f6 = [{ ...s.f6[0], front: (c, e) => { at(c, e.cx - 290, e.g - 380, .74, .2, () => moon(c)); gary(c, e.cx + 290, e.g - 380, .95, e.T, { face: "shock" }); text(c, "=", e.cx, e.g - 325, 170, { fill: YELLOW }); } }];
export const shots = { ...s, f6, hook: [{ set: "habdark", sfx: ["fail"], cam: { z: [1.05, 1.2] }, dave: D(0, { pose: "cheeks", face: "panic" }) }, { set: "night", on: "and", sfx: [{ n: "whimper", v: .5 }], cam: { z: [1.15, 1] }, dave: D(0, { s: .3, pose: "hug", face: "sad", wear: OUT }) }] };
