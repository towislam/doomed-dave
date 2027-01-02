// Uses the pictures of the long video, in a tall frame.
import { shots as s, sets, ambience, D, OUT } from "../marsnight/shots.mjs";
import { YELLOW, WHITE, line, text, oval, hash } from "../../src/art.mjs";
export { sets, ambience };
// the numbers and words need their own side of a tall picture, clear of Dave's face
const X = (e, v) => v * .5, ICE = "#BDEBFF", FL = ["#FF5CA8", YELLOW, "#5BD65B", "#4FC3F7", "#FF8A3D", "#B98CFF"];
const temp = (str, col) => (c, e) => text(c, str, e.cx + X(e, 440), e.g - 330, 150, { fill: col, max: 420 });
const a4 = [
  { set: "noon", sfx: ["pop"], near: [1.03, 1.07], dave: D(-460, { s: .42, pose: "proud", face: "happy", wear: ["suit", "helmet", "sunglasses", "notehatH"] }), front: temp("20°C", YELLOW) },
  { ...s.a4[1], cam: { z: [1, 1.05], shake: 2 }, near: [1.03, 1.07], dave: D(-460, { s: .42, pose: "hug", face: "cold", wear: OUT, tint: "#CFEFFF" }), front: temp("-73°C", ICE) }];
const a5 = [{ set: "noon", sfx: ["hm"], near: [1.03, 1.07], dave: D(-440, { s: .46, pose: "stand", face: "cold", wear: OUT }), front: (c, e) => { const x0 = e.cx + X(e, -440), w = e.word("feet") ?? 2.5, h = e.word("winter") ?? 3.4;
  if (e.t > w) { text(c, "SPRING", e.cx + X(e, 440), e.g - 50, 120, { fill: "#8BE36B", max: 440 }); for (let i = 0; i < 6; i++) { const x = x0 - 130 + i * 52; line(c, [[x, e.g + 10], [x, e.g - 40]], 11, "#3E8E3A"); for (let k = 0; k < 5; k++) oval(c, x + Math.cos(k * 1.26) * 16, e.g - 50 + Math.sin(k * 1.26) * 16, 12, 12, FL[i], 6); } }
  if (e.t > h) { text(c, "WINTER", e.cx + X(e, 440), e.g - 380, 120, { fill: ICE, max: 440 }); for (let i = 0; i < 16; i++) { const q = (hash(i) - .5) * 400; oval(c, x0 + q, e.g - 620 + ((hash(i * 3) * 300 + e.T * 110) % 300), 10, 10, WHITE, 5); } } } }];
// he runs more slowly, so he stays in the tall frame
const a7 = [{ ...s.a7[0], dave: D(-300, { pose: "run", face: "cold", wear: OUT, dx: e => e.t * 90 }) }, ...s.a7.slice(1)];
export const shots = { ...s, a4, a5, a7, a2: [s.a2[0], { ...s.a2[1], dave: D(-260, { pose: "point", face: "shock", wear: OUT }) }], hook: [{ set: "dusk", sfx: ["hm"], cam: { z: [1.02, 1.12] }, dave: D(-200, { pose: "point", face: "shock", wear: OUT }) }] };
