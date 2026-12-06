"use client";

import React, { useEffect, useRef, useState } from "react";
import { Mic, MicOff } from "lucide-react";
import { Button } from "@/components/ui/button";

export type VoiceCommandType =
  | "start"
  | "pause"
  | "next"
  | "rest"
  | "skip"
  | "finish"
  | "rep";

interface VoiceCommandProps {
  onCommand: (cmd: VoiceCommandType) => void;
}

interface SpeechRecognitionInstance {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

export function VoiceRepCounter({ onCommand }: VoiceCommandProps) {
  const [supported, setSupported] = useState(false);
  const [listening, setListening] = useState(false);
  const [lastHeard, setLastHeard] = useState<string>("");
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const onCommandRef = useRef(onCommand);
  onCommandRef.current = onCommand;

  useEffect(() => {
    if (typeof window === "undefined") return;
    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionInstance;
      webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
    };
    if (win.SpeechRecognition || win.webkitSpeechRecognition) {
      setSupported(true);
    }
    return () => {
      recognitionRef.current?.stop();
    };
  }, []);

  function toggleListening() {
    if (listening) {
      recognitionRef.current?.stop();
      setListening(false);
      return;
    }

    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionInstance;
      webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
    };
    const Rec = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!Rec) return;

    const rec = new Rec();
    rec.continuous = true;
    rec.interimResults = false;
    rec.lang = "en-US";

    rec.onresult = (event) => {
      const idx = event.results.length - 1;
      const transcript = event.results[idx][0].transcript.toLowerCase().trim();
      setLastHeard(transcript);

      if (transcript.includes("rest") || transcript.includes("timer")) {
        onCommandRef.current("rest");
      } else if (transcript.includes("finish") || transcript.includes("end workout")) {
        onCommandRef.current("finish");
      } else if (transcript.includes("start") || transcript.includes("resume")) {
        onCommandRef.current("start");
      } else if (transcript.includes("pause") || transcript.includes("stop")) {
        onCommandRef.current("pause");
      } else if (transcript.includes("next") || transcript.includes("complete")) {
        onCommandRef.current("next");
      } else if (transcript.includes("skip")) {
        onCommandRef.current("skip");
      } else if (transcript.includes("rep") || transcript.includes("count")) {
        onCommandRef.current("rep");
      }
    };

    rec.onerror = () => setListening(false);
    rec.onend = () => setListening(false);

    try {
      rec.start();
      recognitionRef.current = rec;
      setListening(true);
    } catch {
      setListening(false);
    }
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#212320] p-4 text-xs">
      <div className="flex items-center gap-2.5">
        <span
          className={`relative inline-flex h-8 w-8 items-center justify-center rounded-lg border ${
            listening
              ? "border-[#D5F36A] bg-[#D5F36A]/15 text-[#D5F36A]"
              : "border-white/15 text-[#A7AAA2]"
          }`}
        >
          {listening && (
            <span className="absolute -inset-1 animate-ping rounded-lg bg-[#D5F36A]/20" />
          )}
          {listening ? (
            <Mic className="relative h-4 w-4" />
          ) : (
            <MicOff className="h-4 w-4" />
          )}
        </span>
        <div>
          <p className="font-medium text-white">Voice Commands</p>
          <p className="text-[11px] text-[#A7AAA2]">
            {supported
              ? listening
                ? lastHeard
                  ? `Heard: "${lastHeard}"`
                  : 'Say "Start", "Count rep", "Next set", "Start rest timer", "Skip", or "Finish"'
                : "Microphone permission requested only when enabled"
              : "Speech recognition unavailable in this browser"}
          </p>
        </div>
      </div>

      {supported && (
        <Button
          type="button"
          variant={listening ? "accent" : "outline"}
          size="sm"
          onClick={toggleListening}
          className={
            listening
              ? ""
              : "border-white/20 bg-transparent text-white hover:bg-white/10"
          }
        >
          {listening ? "Stop Listening" : "Enable Voice Commands"}
        </Button>
      )}
    </div>
  );
}
