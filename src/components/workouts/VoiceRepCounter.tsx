"use client";

import React, { useEffect, useRef, useState } from "react";
import { Mic, MicOff } from "lucide-react";
import { Button } from "@/components/ui/button";

interface VoiceCommandProps {
  onCommand: (cmd: "start" | "pause" | "next" | "skip" | "rep") => void;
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

      if (transcript.includes("start") || transcript.includes("resume")) {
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

    rec.onerror = () => {
      setListening(false);
    };

    rec.onend = () => {
      setListening(false);
    };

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
          className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border ${
            listening
              ? "border-[#C8EF55] bg-[#C8EF55]/15 text-[#C8EF55]"
              : "border-white/15 text-[#A7AAA2]"
          }`}
        >
          {listening ? <Mic className="h-4 w-4" /> : <MicOff className="h-4 w-4" />}
        </span>
        <div>
          <p className="font-medium text-white">Voice Commands</p>
          <p className="text-[11px] text-[#A7AAA2]">
            {supported
              ? listening
                ? lastHeard
                  ? `Heard: "${lastHeard}"`
                  : 'Say "Start", "Pause", "Next set", or "Skip"'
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
