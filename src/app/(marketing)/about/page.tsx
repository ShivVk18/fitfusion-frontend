import type { Metadata } from "next";
import Link from "next/link";
import { TextPage } from "@/components/landing/TextPage";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About",
  description: "Why FitFusion exists: a free fitness coach for people who eat in a mess.",
};

export default function AboutPage() {
  return (
    <TextPage title="You don't control the kitchen. That's fine.">
      <p>
        Most fitness apps assume you cook your own food, shop for salmon and
        train in a fancy gym. If you live in a hostel, a PG or a shared flat,
        none of that is true.
      </p>
      <p>
        FitFusion starts from what you have: today&apos;s mess menu, a small
        budget and a basic gym. It adds up your protein, suggests the cheapest
        way to fill the gap, builds a workout from the equipment around you and
        counts your reps out loud.
      </p>
      <p>It is free, and it will stay free.</p>
      <p className="pt-4">
        <Link href="/register" className={buttonVariants({ size: "lg" })}>
          Start free →
        </Link>
      </p>
    </TextPage>
  );
}
