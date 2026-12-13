"use client";

import Link from "next/link";
import { Bubble, ChatInput } from "@/components/coach/CoachChat";
import { Card, CardTitle } from "@/components/ui/card";
import { useBudget } from "@/hooks/useBudget";
import { useCoachChat } from "@/hooks/useCoachChat";

export function CoachCard({
  lastChat,
  addOnSpend,
}: {
  lastChat: { question: string; reply: string } | null;
  addOnSpend: number;
}) {
  const budget = useBudget(addOnSpend);
  const { messages, busy, send } = useCoachChat(
    lastChat
      ? [
          { role: "user", text: lastChat.question },
          { role: "coach", text: lastChat.reply },
        ]
      : [],
    budget.forCoach,
    budget.preference
  );

  return (
    <Card as="section" className="flex h-full flex-col gap-4">
      <div className="flex items-start justify-between gap-3">
        <CardTitle>Ask your coach</CardTitle>
        <Link
          href="/ai-coach"
          className="-my-2.5 inline-flex min-h-11 items-center font-semibold underline decoration-line underline-offset-4 hover:decoration-current"
        >
          Full chat
        </Link>
      </div>
      <div role="log" tabIndex={0} aria-label="Last messages" className="relative max-h-56 flex-1 space-y-3 overflow-y-auto">
        {messages.length === 0 ? (
          <p className="text-muted">
            English or Hinglish, both work. Try: &ldquo;Mess mein rajma hai, protein kaafi hai?&rdquo;
          </p>
        ) : (
          messages.slice(-2).map((message, i) => <Bubble key={i} message={message} />)
        )}
      </div>
      <ChatInput busy={busy} onSend={send} />
    </Card>
  );
}
