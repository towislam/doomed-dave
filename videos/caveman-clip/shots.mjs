// Uses the pictures of the long video, in a tall frame.
import { shots as all, sets, ambience, D, card, beast } from "../caveman/shots.mjs";
export { sets, ambience };
export const shots = { ...all,
  out: [
    { set: "cave", sfx: "yelp", dave: D(0, { pose: "back", face: "out", wear: "oldfur" }) },
    { set: "lab", on: "the", sfx: "ding", front: card("FULL VIDEO", "ON YOUTUBE") },
    { set: "cave", on: "would", sfx: { n: "growl", on: "bear" }, back: beast("bear", 330, 1.15, { flip: true, o: { jaw: .1, move: 0 } }), dave: D(-380, { pose: "point", face: "smug", wear: "oldfur", say: "you?" }) }] };
