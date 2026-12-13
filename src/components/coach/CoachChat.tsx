"use client";

import { useEffect, useRef, useState } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useBudget } from "@/hooks/useBudget";
import { useCoachChat, type ChatMessage } from "@/hooks/useCoachChat";
import { cn } from "@/lib/utils";

export function Bubble({ message }: { message: ChatMessage }) {
  const mine = message.role === "user";
  return (
    <div className={cn("flex", mine ? "justify-end" : "justify-start")}>
      <div
        className={cn(
          "max-w-[85%] rounded-[22px] px-4.5 py-3 whitespace-pre-wrap [overflow-wrap:anywhere]",
          mine ? "rounded-br-md bg-ink text-bg" : "rounded-bl-md bg-chip",
          message.failed && "border border-dashed border-muted"
        )}
      >
        <span className="sr-only">{mine ? "You: " : "Coach: "}</span>
        {message.text || "Thinking..."}
      </div>
    </div>
  );
}

export function ChatInput({ busy, onSend }: { busy: boolean; onSend: (text: string) => void }) {
  const [text, setText] = useState("");
  return (
    <form
      className="flex gap-3"
      onSubmit={(e) => {
        e.preventDefault();
        if (!text.trim() || busy) return;
        onSend(text);
        setText("");
      }}
    >
      <Input
        value={text}
        onChange={(e) => setText(e.target.value)}
        maxLength={1000}
        aria-label="Ask your coach"
        placeholder="Aaj protein kaise pura karun?"
      />
      <Button type="submit" size="icon" aria-label="Send" disabled={busy} className="shrink-0">
        <Send aria-hidden />
      </Button>
    </form>
  );
}

const STARTERS = [
  "How much protein do I still need today?",
  "I only have 30 minutes. What should I train?",
  "Mess mein aaj sirf aloo hai, kya karun?",
  "Why is my bench press stuck?",
];

export function CoachChat({ history, addOnSpend }: { history: ChatMessage[]; addOnSpend: number }) {
  const budget = useBudget(addOnSpend);
  const { messages, busy, send } = useCoachChat(history, budget.forCoach, budget.preference);
  const list = useRef<HTMLDivElement>(null);

  useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight });
  }, [messages]);

  return (
    <Card as="section" aria-label="Chat" className="flex h-[min(680px,calc(100dvh-19rem))] min-h-[420px] flex-col gap-5 hover:translate-none">
      <div ref={list} tabIndex={0} role="log" aria-label="Messages" className="relative flex-1 space-y-4 overflow-y-auto">
        {messages.length === 0 ? (
          <div>
            <p className="text-xl">Ask me anything about training or food.</p>
            <p className="mt-1 text-muted">I can see what you have logged, so I answer for you.</p>
            <div className="mt-5 flex flex-col items-start gap-3">
              {STARTERS.map((starter) => (
                <button
                  key={starter}
                  type="button"
                  onClick={() => send(starter)}
                  className="tile min-h-11 px-4 py-2.5 text-left hover:bg-line"
                >
                  {starter}
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((message, i) => <Bubble key={i} message={message} />)
        )}
      </div>
      <ChatInput busy={busy} onSend={send} />
      <p className="text-sm text-muted">
        The coach is an AI and can be wrong. For pain or an injury, see a doctor.
      </p>
    </Card>
  );
}
