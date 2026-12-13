import type { Metadata } from "next";
import { Hero } from "@/components/landing/Hero";
import { Features, HowItWorks, WhyFree } from "@/components/landing/Sections";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return (
    <main className="overflow-x-clip">
      <Hero />
      <Features />
      <HowItWorks />
      <WhyFree />
    </main>
  );
}
