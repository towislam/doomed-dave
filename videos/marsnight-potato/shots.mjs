// Uses the pictures of the long video, in a tall frame.
import { shots as s, sets, ambience, D, OUT, gary } from "../marsnight/shots.mjs";
import { oval, shape, hash, clamp } from "../../src/art.mjs";
export { sets, ambience };
export const shots = { ...s, hook: [{ set: "night", sfx: ["thud"], cam: { z: [1.05, 1.15], y: 150 }, front: (c, e) => { gary(c, e.cx, e.g - 90, 1, e.T, { face: "fear", dirt: 1, helm: 1 }); shape(c, `M${e.cx - 330} ${e.g + 90}C${e.cx - 260} ${e.g - 70} ${e.cx + 260} ${e.g - 70} ${e.cx + 330} ${e.g + 90}Z`, "#7A3A44", 20); } }, { ...s.d4[0], on: "the", sfx: ["alarm"] }] };
