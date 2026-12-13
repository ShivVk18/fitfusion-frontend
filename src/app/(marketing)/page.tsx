import type { Metadata } from "next";
import { Hero } from "@/components/landing/Hero";
import { CoachPreview, Faq, Features, FreeBand, FreeStats, HowItWorks, Why } from "@/components/landing/Sections";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Why />
      <Features />
      <HowItWorks />
      <FreeStats />
      <CoachPreview />
      <Faq />
      <FreeBand />
    </main>
  );
}
