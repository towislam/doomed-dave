// Uses the pictures of the long video, in a tall frame.
import { shots as s, sets, ambience } from "../caveman/shots.mjs";
export { sets, ambience };
export const shots = { ...s, hook: [{...s.f3[1], on:undefined}] };
