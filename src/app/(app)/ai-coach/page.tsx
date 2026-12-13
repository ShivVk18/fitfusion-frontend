import type { Metadata } from "next";
import { PageHeader } from "@/components/app/PageHeader";
import { CoachChat } from "@/components/coach/CoachChat";
import type { ChatMessage } from "@/hooks/useCoachChat";
import { getAuthUser } from "@/lib/auth";
import { aiService } from "@/services/ai.service";
import { todayService } from "@/services/today.service";

export const metadata: Metadata = { title: "Coach" };

export default async function CoachPage() {
  const user = await getAuthUser();
  if (!user) return null;
  const [records, addOnSpend] = await Promise.all([
    aiService.getAiHistory(user.id),
    todayService.getAddOnSpend(user.id),
  ]);

  const history = records
    .filter((r) => r.requestType === "CHAT")
    .slice(0, 8)
    .reverse()
    .flatMap((r): ChatMessage[] => {
      const question = (r.requestData as { userMessage?: string } | null)?.userMessage;
      const reply = (r.responseData as { reply?: string } | null)?.reply;
      return question && reply
        ? [{ role: "user", text: question }, { role: "coach", text: reply }]
        : [];
    });

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader title="Ask your coach" text="English or Hinglish, both are fine." />
      <CoachChat history={history} addOnSpend={addOnSpend} />
    </div>
  );
}
