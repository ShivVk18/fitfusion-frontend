import type { Metadata } from "next";
import { TextPage } from "@/components/landing/TextPage";

export const metadata: Metadata = {
  title: "Terms",
  description: "The short version: FitFusion is a fitness helper, not a doctor.",
};

export default function TermsPage() {
  return (
    <TextPage title="Terms">
      <p>
        FitFusion helps you plan workouts and meals. It is not a doctor, and
        nothing here is medical advice. If you have an injury, a health
        condition or pain while training, stop and see a doctor.
      </p>
      <p>
        Protein, calorie and price numbers are estimates. Every mess cooks
        differently, so treat them as a good guess and edit the prices to match
        your local shop.
      </p>
      <p>
        The AI coach can be wrong. Use your own judgement, train with weights you
        can control and ask someone to spot you on heavy sets.
      </p>
    </TextPage>
  );
}
