// Uses the pictures of the long video, in a tall frame.
import { shots as s, sets, ambience } from "../sahara/shots.mjs";
export { sets, ambience };
export const shots = { ...s, hook: [{ ...s.v1[1], on: undefined }] };
