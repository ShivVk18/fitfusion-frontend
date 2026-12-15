/// <reference lib="webworker" />
import { KokoroTTS } from "kokoro-js";

/** Runs the Kokoro speech model off the main thread, so the timer never stutters. */
export type WorkerRequest =
  | { type: "load"; device: "webgpu" | "wasm" }
  | { type: "speak"; text: string; voice: string };

export type WorkerReply =
  | { type: "progress"; percent: number }
  | { type: "ready" }
  | { type: "load-failed"; message: string }
  | { type: "audio"; text: string; voice: string; wav: ArrayBuffer }
  | { type: "speak-failed"; text: string; voice: string };

const MODEL = "onnx-community/Kokoro-82M-v1.0-ONNX";
type Voice = NonNullable<Parameters<KokoroTTS["generate"]>[1]>["voice"];

const scope = self as unknown as DedicatedWorkerGlobalScope;
const reply = (message: WorkerReply, transfer: Transferable[] = []) =>
  scope.postMessage(message, transfer);

let tts: KokoroTTS | null = null;
/** The model handles one line at a time. */
let queue: Promise<void> = Promise.resolve();

function load(device: "webgpu" | "wasm") {
  return KokoroTTS.from_pretrained(MODEL, {
    device,
    // The small q8 model is for WASM; on WebGPU only fp32 gives clean audio.
    dtype: device === "webgpu" ? "fp32" : "q8",
    progress_callback: (info) => {
      if (info.status === "progress" && info.file.endsWith(".onnx")) {
        reply({ type: "progress", percent: Math.round(info.progress) });
      }
    },
  });
}

/**
 * Trims the model's leading and trailing silence (so a cue lands on its second, not a beat late)
 * and fades the edges over a few milliseconds, which removes the click at the start and end.
 */
function tidy(samples: Float32Array, sampleRate: number) {
  const quiet = 0.01;
  let start = 0;
  let end = samples.length;
  while (start < end && Math.abs(samples[start]) < quiet) start++;
  while (end > start && Math.abs(samples[end - 1]) < quiet) end--;
  const pad = Math.round(sampleRate * 0.03);
  const clip = samples.slice(Math.max(0, start - pad), Math.min(samples.length, end + pad * 3));
  const fade = Math.min(Math.round(sampleRate * 0.012), Math.floor(clip.length / 2));
  for (let i = 0; i < fade; i++) {
    const g = i / fade;
    clip[i] *= g;
    clip[clip.length - 1 - i] *= g;
  }
  return clip;
}

/** 16-bit mono WAV: half the size of the float audio the model returns. */
function toWav(samples: Float32Array, sampleRate: number) {
  const view = new DataView(new ArrayBuffer(44 + samples.length * 2));
  const text = (at: number, s: string) =>
    [...s].forEach((c, i) => view.setUint8(at + i, c.charCodeAt(0)));
  text(0, "RIFF");
  view.setUint32(4, 36 + samples.length * 2, true);
  text(8, "WAVEfmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  text(36, "data");
  view.setUint32(40, samples.length * 2, true);
  samples.forEach((sample, i) =>
    view.setInt16(44 + i * 2, Math.max(-1, Math.min(1, sample)) * 0x7fff, true)
  );
  return view.buffer as ArrayBuffer;
}

async function handle(request: WorkerRequest) {
  if (request.type === "load") {
    try {
      tts = await load(request.device).catch((error) => {
        if (request.device === "wasm") throw error;
        return load("wasm");
      });
      reply({ type: "ready" });
    } catch (error) {
      reply({ type: "load-failed", message: String(error) });
    }
    return;
  }

  const { text, voice } = request;
  try {
    if (!tts) throw new Error("Model not loaded");
    const audio = await tts.generate(text, { voice: voice as Voice });
    const wav = toWav(tidy(audio.audio, audio.sampling_rate), audio.sampling_rate);
    reply({ type: "audio", text, voice, wav }, [wav]);
  } catch {
    reply({ type: "speak-failed", text, voice });
  }
}

scope.onmessage = (event: MessageEvent<WorkerRequest>) => {
  queue = queue.then(() => handle(event.data));
};
