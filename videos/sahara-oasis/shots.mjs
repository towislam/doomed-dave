// Uses the pictures of the long video, in a tall frame.
import { shots as s, sets, ambience, D } from "../sahara/shots.mjs";
export { sets, ambience };
export const shots = { ...s, hook: [{ set: "oasis", sfx: "ding", cam: { z: [1.08, 1.02], x: 20, y: 560 }, near: [1.12, 1.18], dave: D(-300, { pose: "think", face: "worry", s: .5 }) }, { ...s.o1.at(-1), on: "so", cam: { z: [1.2, 1.35], x: 160, y: 60 } }] };
