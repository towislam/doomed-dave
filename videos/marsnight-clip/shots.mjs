// Uses the pictures of the long video, in a tall frame.
import { shots as all, sets, ambience, D, G, card } from "../marsnight/shots.mjs";
export { sets, ambience };
export const shots = { ...all,
  out: [
    { set: "dawn", cam: { z: [1.02, 1.1] }, sfx: "tada", dave: D(-160, { pose: "sink", face: "happy", wear: ["suit", "helmet"] }), front: G(330, { y: -60, s: .5, face: "happy" }) },
    { set: "hab", on: "but", sfx: ["zap"], back: all.b8[1].front, cam: { z: [1.05, 1.12] } },
    { set: "chart", on: "the", nth: 2, sfx: "ding", front: card("FULL VIDEO", "ON YOUTUBE") },
    { set: "hab", on: "would", sfx: "hm", dave: D(-100, { pose: "point", face: "smug", wear: ["suit"], say: "you?" }), front: G(420, { helm: 0, y: -60, s: .5, face: "fear", look: -1 }) }] };
