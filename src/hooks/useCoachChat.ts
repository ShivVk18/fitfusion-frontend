"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { errorText, fetchSignedIn } from "@/lib/api-client";
import type { FoodPreference } from "@/lib/food";
import type { CoachBudget } from "@/services/prompts";

export interface ChatMessage {
  role: "user" | "coach";
  text: string;
  failed?: boolean;
}

/** Sends a question and fills in the reply as it streams. */
export function useCoachChat(initial: ChatMessage[], budget?: CoachBudget, diet?: FoodPreference | null) {
  const [messages, setMessages] = useState(initial);
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function send(text: string) {
    const message = text.trim();
    if (!message || busy) return;
    setBusy(true);
    setMessages((prev) => [...prev, { role: "user", text: message }, { role: "coach", text: "" }]);
    const setReply = (reply: ChatMessage) => setMessages((prev) => [...prev.slice(0, -1), reply]);

    let reply = "";
    try {
      const res = await fetchSignedIn("/api/v1/ai/chat/stream", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, budget, diet: diet ?? undefined }),
      });
      if (!res.ok || !res.body) {
        const json = await res.json().catch(() => null);
        throw new Error(json?.message || "The coach could not answer. Please try again.");
      }
      const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        reply += value;
        setReply({ role: "coach", text: reply });
      }
      if (!reply) throw new Error("The coach had nothing to say. Try asking another way.");
      // Other pages keep the old chat for a few minutes unless told otherwise.
      router.refresh();
    } catch (error) {
      setReply({
        role: "coach",
        failed: true,
        text: reply
          ? `${reply}\n\nThe reply was cut off. Please ask again.`
          : error instanceof TypeError
            ? "You seem to be offline. Please try again."
            : errorText(error),
      });
    } finally {
      setBusy(false);
    }
  }

  return { messages, busy, send };
}
