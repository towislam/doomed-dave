// Uses the pictures of the long video, in a tall frame.
import { shots as s, sets, ambience, D } from "../sahara/shots.mjs";
export { sets, ambience };
export const shots = { ...s, hook: [{ set: "dunes", sfx: "hm", cam: { z: [1.02, 1.12] }, dave: D(0, { pose: "shrug", face: "worry" }) }, { set: "flood", on: "so", sfx: ["splash", { n: "boing", on: "ring" }], cam: { z: [1.05, 1.15], shake: 6 } }] };
