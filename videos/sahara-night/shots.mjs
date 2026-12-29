// Uses the pictures of the long video, in a tall frame.
import { shots as s, sets, ambience, D } from "../sahara/shots.mjs";
export { sets, ambience };
// one more place: the dune itself, sliding under Dave
const slide = { set: "dunes", on: "sliding", sfx: "boom", cam: { z: [1.05, 1.15], shake: 9 }, dave: D(0, { pose: "cheeks", face: "shock", rot: .12 }) };
export const shots = { ...s, hook: [{ ...s.n8[1], on: undefined }], n14: [s.n14[0], slide, ...s.n14.slice(1)] };
