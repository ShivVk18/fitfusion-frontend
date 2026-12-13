"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Mic, MicOff } from "lucide-react";
import { Button } from "@/components/ui/button";

export type VoiceCommand = "rep" | "rest" | "done" | "skip" | "finish";

interface Recognition {
  continuous: boolean;
  lang: string;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

/** First match wins, so "finish workout" is checked before "set done". */
const COMMANDS: Array<[RegExp, VoiceCommand]> = [
  [/finish|end workout/, "finish"],
  [/skip/, "skip"],
  [/done|next/, "done"],
  [/rest/, "rest"],
  [/rep|count/, "rep"],
];

function getRecognition() {
  const win = window as unknown as Record<string, (new () => Recognition) | undefined>;
  return win.SpeechRecognition ?? win.webkitSpeechRecognition;
}

const noSubscribe = () => () => {};

export function VoiceCommands({ onCommand }: { onCommand: (command: VoiceCommand) => void }) {
  const supported = useSyncExternalStore(noSubscribe, () => Boolean(getRecognition()), () => false);
  const [listening, setListening] = useState(false);
  const [heard, setHeard] = useState("");
  const recognition = useRef<Recognition | null>(null);
  const latest = useRef(onCommand);

  useEffect(() => {
    latest.current = onCommand;
  });
  useEffect(() => () => recognition.current?.stop(), []);

  if (!supported) return null;

  function toggle() {
    if (listening) {
      recognition.current?.stop();
      return;
    }
    const Recognizer = getRecognition();
    if (!Recognizer) return;
    const rec = new Recognizer();
    rec.continuous = true;
    rec.lang = "en-IN";
    rec.onresult = (event) => {
      const said = event.results[event.results.length - 1][0].transcript.toLowerCase().trim();
      setHeard(said);
      const match = COMMANDS.find(([pattern]) => pattern.test(said));
      if (match) latest.current(match[1]);
    };
    rec.onerror = () => setListening(false);
    rec.onend = () => setListening(false);
    rec.start();
    recognition.current = rec;
    setListening(true);
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-dashed border-edge pt-4">
      <p className="min-w-52 flex-1">
        <span className="font-bold">Talk to me.</span>{" "}
        <span className="text-muted">
          {listening && heard
            ? `I heard "${heard}".`
            : "Say rep, set done, rest, skip or finish."}
        </span>
      </p>
      <Button variant="outline" size="sm" aria-pressed={listening} onClick={toggle}>
        {listening ? <Mic aria-hidden /> : <MicOff aria-hidden />}
        {listening ? "Stop listening" : "Turn on mic"}
      </Button>
    </div>
  );
}
