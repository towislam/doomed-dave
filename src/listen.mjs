// Listens to a finished video with Whisper (open source, runs on this Mac, free) and returns the words it hears with times.
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
const ROOT = fileURLToPath(new URL("../", import.meta.url)); let asr;
export async function listen(file) {
  if (!asr) { const { pipeline, env } = await import("@huggingface/transformers"); env.cacheDir = ROOT + "tmp/models"; asr = await pipeline("automatic-speech-recognition", "onnx-community/whisper-base.en_timestamped", { dtype: "q8" }); }
  const raw = execFileSync("ffmpeg", ["-v", "error", "-i", file, "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], { maxBuffer: 1 << 29 }), a = new Float32Array(raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.byteLength));
  const r = await asr(a, { return_timestamps: "word", chunk_length_s: 28, stride_length_s: 4 });
  return r.chunks.map(c => ({ w: c.text.trim(), a: c.timestamp[0], b: c.timestamp[1] }));
}
