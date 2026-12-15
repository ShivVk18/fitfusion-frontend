"use client";

import { COMMON_CUES } from "../timer/plan";
import { lineKey, readLine, saveLine } from "./audio-cache";
import type { WorkerReply, WorkerRequest } from "./kokoro.worker";

export const VOICES = [
  { id: "af_heart", label: "Heart, warm" },
  { id: "am_michael", label: "Michael, deep" },
  { id: "bf_emma", label: "Emma, calm" },
] as const;
export type VoiceId = (typeof VOICES)[number]["id"];

export interface VoiceSettings {
  voice: VoiceId;
  /** 0 to 1. */
  volume: number;
  muted: boolean;
}

export const DEFAULT_VOICE: VoiceSettings = { voice: "af_heart", volume: 0.9, muted: false };

export type VoiceStatus =
  /** Nothing loaded yet. */
  | "idle"
  /** On mobile data or data saver: wait for the user to say yes. */
  | "ask"
  | "loading"
  | "ready"
  /** This device speaks with the browser's built-in voice. */
  | "fallback";

export interface VoiceState {
  status: VoiceStatus;
  /** Download progress, 0 to 100. */
  percent: number;
}

interface DeviceNavigator extends Navigator {
  deviceMemory?: number;
  gpu?: { requestAdapter(): Promise<unknown> };
  connection?: { saveData?: boolean; type?: string };
}

const nav = () => navigator as DeviceNavigator;

function canRunKokoro() {
  const memory = nav().deviceMemory;
  return (
    typeof Worker !== "undefined" &&
    typeof WebAssembly !== "undefined" &&
    typeof indexedDB !== "undefined" &&
    (memory === undefined || memory >= 4)
  );
}

/**
 * WebGPU needs the 326 MB model, WASM the 92 MB one. Phones get the small one
 * even when they have WebGPU: the extra download is not worth it on a data pack.
 */
async function pickDevice(): Promise<"webgpu" | "wasm"> {
  const isPhone = /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent);
  if (isPhone || (nav().deviceMemory ?? 0) < 8) return "wasm";
  const adapter = await nav().gpu?.requestAdapter().catch(() => null);
  return adapter ? "webgpu" : "wasm";
}

class VoiceEngine {
  state: VoiceState = { status: "idle", percent: 0 };
  private settings = DEFAULT_VOICE;
  private listeners = new Set<() => void>();
  private worker: Worker | null = null;
  private context: AudioContext | null = null;
  private gain: GainNode | null = null;
  private playing: AudioBufferSourceNode | null = null;
  private buffers = new Map<string, AudioBuffer>();
  private requested = new Set<string>();
  /** Goes up with every line, so a slow cache read cannot talk over a newer one. */
  private turn = 0;

  subscribe = (listener: () => void) => {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  };
  getState = () => this.state;

  private update(next: Partial<VoiceState>) {
    this.state = { ...this.state, ...next };
    this.listeners.forEach((l) => l());
  }

  configure(settings: VoiceSettings) {
    const voiceChanged = settings.voice !== this.settings.voice;
    this.settings = settings;
    if (this.gain) this.gain.gain.value = settings.volume;
    if (settings.muted) this.stop();
    if (voiceChanged && this.state.status === "ready") this.prepare(Object.values(COMMON_CUES));
  }

  /** Call from a tap: browsers only let audio start after one. */
  unlock() {
    if (!this.context) {
      this.context = new AudioContext();
      this.gain = this.context.createGain();
      this.gain.gain.value = this.settings.volume;
      this.gain.connect(this.context.destination);
    }
    void this.context.resume();
  }

  /** Starts the one-time download. `confirmed` means the user agreed to use mobile data. */
  async load(confirmed = false) {
    const { status } = this.state;
    if (status !== "idle" && !(status === "ask" && confirmed)) return;
    if (!canRunKokoro()) return this.update({ status: "fallback" });

    const connection = nav().connection;
    if (!confirmed && (connection?.saveData || connection?.type === "cellular")) {
      return this.update({ status: "ask" });
    }

    this.update({ status: "loading", percent: 0 });
    const device = await pickDevice();
    try {
      this.worker = new Worker(new URL("./kokoro.worker.ts", import.meta.url), { type: "module" });
    } catch {
      return this.update({ status: "fallback" });
    }
    this.worker.onerror = () => this.giveUp();
    this.worker.onmessage = (event: MessageEvent<WorkerReply>) => this.receive(event.data);
    this.post({ type: "load", device });
  }

  private giveUp() {
    this.worker?.terminate();
    this.worker = null;
    this.update({ status: "fallback" });
  }

  private post(message: WorkerRequest) {
    this.worker?.postMessage(message);
  }

  private receive(message: WorkerReply) {
    switch (message.type) {
      case "progress":
        this.update({ percent: message.percent });
        break;
      case "ready":
        this.update({ status: "ready", percent: 100 });
        this.prepare([...Object.values(COMMON_CUES), ...this.wanted]);
        break;
      case "load-failed":
        console.warn("Coach voice could not load:", message.message);
        this.giveUp();
        break;
      case "audio": {
        const key = lineKey(message.voice, message.text);
        this.requested.delete(key);
        const blob = new Blob([message.wav], { type: "audio/wav" });
        void saveLine(key, blob);
        void this.decode(key, blob);
        break;
      }
      case "speak-failed":
        this.requested.delete(lineKey(message.voice, message.text));
        break;
    }
  }

  private async decode(key: string, blob: Blob) {
    if (!this.context) return undefined;
    const buffer = await this.context.decodeAudioData(await blob.arrayBuffer());
    this.buffers.set(key, buffer);
    return buffer;
  }

  /** Lines asked for before the model was ready. */
  private wanted: string[] = [];

  /** Makes audio ahead of time, so the cue is there on the exact second. */
  prepare(lines: string[]) {
    if (this.state.status !== "ready") {
      this.wanted = lines;
    }
    const { voice } = this.settings;
    for (const text of lines) {
      const key = lineKey(voice, text);
      if (this.buffers.has(key) || this.requested.has(key)) continue;
      void readLine(key).then((saved) => {
        if (saved) return void this.decode(key, saved);
        if (this.state.status !== "ready" || this.requested.has(key)) return;
        this.requested.add(key);
        this.post({ type: "speak", text, voice });
      });
    }
  }

  /** Speaks now. If the coach voice has no audio for this line yet, the browser voice covers. */
  async say(text: string) {
    if (this.settings.muted) return;
    this.stop();
    const turn = this.turn;
    const key = lineKey(this.settings.voice, text);

    let buffer = this.buffers.get(key);
    if (!buffer && this.state.status !== "fallback") {
      const saved = await readLine(key);
      if (saved) buffer = await this.decode(key, saved).catch(() => undefined);
      if (turn !== this.turn) return;
    }

    if (buffer && this.context && this.gain) {
      const source = this.context.createBufferSource();
      source.buffer = buffer;
      source.connect(this.gain);
      source.start();
      this.playing = source;
      return;
    }
    this.prepare([text]);
    // Once the coach voice is running, switching to the robotic browser voice for one line sounds
    // worse than skipping it: lines are made ahead of time, so this only happens for a stray cue.
    if (this.state.status === "ready") return;
    this.browserSpeak(text);
  }

  private browserVoice: SpeechSynthesisVoice | null = null;

  /**
   * Picks the most natural English voice the device has. Neural and "enhanced" voices sound
   * human; the default compact ones sound robotic, so rank by name before falling back.
   */
  private pickBrowserVoice() {
    if (this.browserVoice) return this.browserVoice;
    const voices = speechSynthesis.getVoices().filter((v) => v.lang.toLowerCase().startsWith("en"));
    const score = (v: SpeechSynthesisVoice) => {
      const name = v.name.toLowerCase();
      let s = 0;
      if (/natural|neural|online/.test(name)) s += 8;
      if (/premium|enhanced|siri/.test(name)) s += 6;
      if (/google/.test(name)) s += 4;
      if (/samantha|ava|allison|serena|daniel|karen|moira|tessa/.test(name)) s += 3;
      if (v.lang === "en-IN") s += 2;
      else if (/en-(gb|us|au)/i.test(v.lang)) s += 1;
      if (/compact|espeak|robot|novelty|bad news|bells|whisper|zarvox|trinoids/.test(name)) s -= 10;
      return s;
    };
    const best = voices.sort((a, b) => score(b) - score(a))[0] ?? null;
    // Voices load late on some browsers: only cache once the list is real.
    if (voices.length) this.browserVoice = best;
    return best;
  }

  private browserSpeak(text: string) {
    if (!("speechSynthesis" in window)) return;
    const line = new SpeechSynthesisUtterance(text);
    line.volume = this.settings.volume;
    line.voice = this.pickBrowserVoice();
    line.rate = 1.02;
    line.pitch = 1;
    speechSynthesis.speak(line);
  }

  stop() {
    this.turn += 1;
    try {
      this.playing?.stop();
    } catch {
      // Already finished.
    }
    this.playing = null;
    if ("speechSynthesis" in window) speechSynthesis.cancel();
  }
}

export const voiceEngine = new VoiceEngine();
