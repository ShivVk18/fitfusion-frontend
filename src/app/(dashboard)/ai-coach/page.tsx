"use client";

import React, { useEffect, useState } from "react";
import { toast } from "sonner";
import { Loader2, Send, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  suggestedActions?: string[];
}

const SUGGESTED_PROMPTS = [
  "How should I adjust my training volume this week?",
  "How much protein should I aim for based on my goal?",
  "Give me a 10-minute mobility routine for tight hips.",
  "Why might my bodyweight plateau and what should I check?",
];

export default function AiCoachPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "Hello! I'm your FitFusion AI Coach. Ask me about workout adjustments, nutrition targets, recovery readiness, or breaking through a plateau.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch("/api/v1/ai/history")
      .then((r) => r.json())
      .then((json) => {
        if (json.success && Array.isArray(json.data)) {
          const chats = json.data
            .filter((h: { requestType: string }) => h.requestType === "CHAT")
            .slice(0, 5)
            .reverse();
          if (chats.length > 0) {
            const restored: ChatMessage[] = [];
            for (const c of chats) {
              const reqMsg = c.requestData?.userMessage;
              const reply = c.responseData?.reply;
              if (reqMsg) restored.push({ role: "user", content: reqMsg });
              if (reply)
                restored.push({
                  role: "assistant",
                  content: reply,
                  suggestedActions: c.responseData?.suggestedActions,
                });
            }
            if (restored.length > 0) setMessages(restored);
          }
        }
      })
      .catch(() => {});
  }, []);

  async function sendMessage(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    setMessages((prev) => [...prev, { role: "user", content: trimmed }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/v1/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        toast.error(json.message || "AI request failed");
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: json.data.reply || "Here is my recommendation.",
          suggestedActions: json.data.suggestedActions,
        },
      ]);
    } catch {
      toast.error("Unable to reach AI Coach");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto flex max-w-3xl flex-col space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-semibold tracking-tight text-[#171717]">
            AI Fitness Coach
          </h1>
          <p className="mt-1 text-sm text-[#555555]">
            Contextual training, nutrition, and recovery guidance.
          </p>
        </div>
        <Badge variant="accent">
          <Sparkles className="mr-1 h-3 w-3" />
          Context-aware
        </Badge>
      </div>

      {/* Suggested Prompts */}
      <div className="flex flex-wrap gap-2">
        {SUGGESTED_PROMPTS.map((prompt) => (
          <button
            key={prompt}
            type="button"
            onClick={() => sendMessage(prompt)}
            className="rounded-full border border-[#E8E8E5] bg-white px-3 py-1.5 text-xs text-[#555555] transition-colors hover:border-[#171717] hover:text-[#171717] cursor-pointer"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Chat Thread */}
      <Card>
        <CardContent className="flex h-[460px] flex-col justify-between p-4 sm:p-5">
          <div className="flex-1 space-y-4 overflow-y-auto pr-1">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${
                  msg.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    msg.role === "user"
                      ? "bg-[#171717] text-white"
                      : "border border-[#E8E8E5] bg-[#F5F5F3] text-[#171717]"
                  }`}
                >
                  <p className="whitespace-pre-wrap">{msg.content}</p>
                  {msg.suggestedActions && msg.suggestedActions.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5 border-t border-[#E8E8E5] pt-2.5">
                      {msg.suggestedActions.map((act, idx) => (
                        <span
                          key={idx}
                          className="rounded-md bg-white px-2 py-1 text-[11px] font-medium text-[#171717]"
                        >
                          {act}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="flex items-center gap-2 rounded-2xl border border-[#E8E8E5] bg-[#F5F5F3] px-4 py-3 text-xs text-[#555555]">
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  Thinking...
                </div>
              </div>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="mt-4 flex items-center gap-2 border-t border-[#E8E8E5] pt-4"
          >
            <Input
              placeholder="Ask about workouts, macros, or recovery..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={loading}
            />
            <Button type="submit" disabled={loading || !input.trim()}>
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
