// Uses the pictures of the long video, in a tall frame.
import { shots as all, sets, ambience, D, card, camelAt } from "../sahara/shots.mjs";
export { sets, ambience };
export const shots = { ...all,
  out: [
    { set: "dunes", sfx: "yelp", dave: D(0, { pose: "walk", face: "out" }), back: camelAt(700, .4, { dx: e => e.t * 60 }) },
    { set: "chart", on: "his", sfx: "ding", front: card("FULL VIDEO", "ON YOUTUBE") },
    { set: "dunes", on: "would", sfx: { n: "hm", on: "camel" }, back: camelAt(480, .95, { flip: true, o: { move: 0, sly: 1 } }), dave: D(-480, { pose: "point", face: "smug", say: "you?" }) }] };
