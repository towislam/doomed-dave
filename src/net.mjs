// Every message to the internet that could post something goes through write(). It refuses when the stop switch is on or live mode is off.
import { read, stopped, isLive } from "./state.mjs";
let http = (...a) => fetch(...a); export const useFake = f => { http = f; };
export class Blocked extends Error {}
export async function get(url, o = {}) { return http(url, { ...o, signal: AbortSignal.timeout(60000) }); }
export async function write(url, o = {}, { live = false } = {}) {
  if (stopped()) throw new Blocked("The stop switch is on"); if (!live || !isLive()) throw new Blocked("Live mode is off");
  return http(url, { ...o, signal: AbortSignal.timeout(600000) });
}
// Only for taking a waiting post back, so it must work while stopped
export const undo = (url, o) => { if (!isLive()) throw new Blocked("Live mode is off"); return http(url, { ...o, signal: AbortSignal.timeout(60000) }); };
export const okJson = async (r, what) => { const b = await r.json().catch(() => ({})); if (!r.ok || b.error || b.errors) throw new Error(`${what}: HTTP ${r.status} ${b.error?.message ?? b.errors?.[0]?.message ?? ""}`.slice(0, 300)); return b; };
import { fileURLToPath } from "node:url";
export const key = n => { try { process.loadEnvFile(fileURLToPath(new URL("../.env", import.meta.url))); } catch {} const v = (process.env[n] ?? "").trim(); if (!v) throw new Error(`${n} is missing in .env`); return v; };
export const secret = f => read("secrets/" + f) ?? (() => { throw new Error(`secrets/${f} is missing`); })();
