import type { Metadata } from "next";
import { TextPage } from "@/components/landing/TextPage";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What FitFusion saves, what stays on your phone and what the AI sees.",
};

export default function PrivacyPage() {
  return (
    <TextPage title="Privacy">
      <h2>What we save</h2>
      <p>
        Your account details and whatever you log: workouts, meals, recovery
        check-ins, body measurements and chats with the coach. Your password is
        stored scrambled, never as plain text.
      </p>
      <h2>What stays on your phone</h2>
      <p>
        Your food budget, edited prices, gym equipment list and timer settings
        are saved in your browser only. The coach&apos;s voice is made on your
        phone, and the camera rep counter never uploads video. The files for
        both are downloaded from public servers the first time you use them.
      </p>
      <h2>What the AI sees</h2>
      <p>
        When you ask the coach a question or request an AI plan, we send your
        question with your goal, weight, injuries, budget and recent logs to
        Google&apos;s Gemini service to write the answer. We do not send your
        name or email.
      </p>
      <h2>Voice commands</h2>
      <p>
        If you turn on voice commands during a workout, your browser&apos;s own
        speech service listens for them. Some browsers send that audio to their
        maker. It is off until you turn it on.
      </p>
    </TextPage>
  );
}
