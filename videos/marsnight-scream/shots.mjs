// Uses the pictures of the long video, in a tall frame.
import { shots as s, sets, ambience, D, OUT, gary } from "../marsnight/shots.mjs";
import { oval, shape, hash, clamp } from "../../src/art.mjs";
export { sets, ambience };
export const shots = { ...s, hook: [{ set: "night", sfx: [{ n: "scream", v: .7 }], cam: { z: [1.25, 1.45], y: 430, shake: 8 }, dave: D(0, { pose: "cheeks", face: "scream", wear: OUT }) }] };
