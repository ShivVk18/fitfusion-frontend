"use client";

import { useCallback, useEffect, useState } from "react";

export function useSpeechCoach() {
  const [supported, setSupported] = useState(false);
  const [enabled, setEnabled] = useState(true);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(0.9);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceURI, setSelectedVoiceURI] = useState<string>("");

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      return;
    }
    setSupported(true);

    const loadVoices = () => {
      const list = window.speechSynthesis.getVoices();
      const english = list.filter((v) => v.lang.startsWith("en"));
      const finalVoices = english.length > 0 ? english : list;
      setVoices(finalVoices);
      if (finalVoices.length > 0 && !selectedVoiceURI) {
        setSelectedVoiceURI(finalVoices[0].voiceURI);
      }
    };

    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
    return () => {
      window.speechSynthesis.onvoiceschanged = null;
    };
  }, [selectedVoiceURI]);

  const speak = useCallback(
    (text: string, interrupt = true) => {
      if (!supported || !enabled || muted || !text.trim()) return;
      try {
        if (interrupt) {
          window.speechSynthesis.cancel();
        }
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.volume = volume;
        utterance.rate = 1.02;
        if (selectedVoiceURI) {
          const match = voices.find((v) => v.voiceURI === selectedVoiceURI);
          if (match) utterance.voice = match;
        }
        window.speechSynthesis.speak(utterance);
      } catch {
        // Ignore browser speech synthesis errors
      }
    },
    [supported, enabled, muted, volume, selectedVoiceURI, voices]
  );

  return {
    supported,
    enabled,
    setEnabled,
    muted,
    setMuted,
    volume,
    setVolume,
    voices,
    selectedVoiceURI,
    setSelectedVoiceURI,
    speak,
  };
}
