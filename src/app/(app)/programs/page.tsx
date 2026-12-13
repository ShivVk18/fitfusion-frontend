import type { Metadata } from "next";
import { PageHeader } from "@/components/app/PageHeader";
import { SplitPicker } from "@/components/workouts/SplitPicker";

export const metadata: Metadata = { title: "Splits" };

export default function SplitsPage() {
  return (
    <>
      <PageHeader title="Pick a split" text="Four plans that work. Each one only uses what your gym has." />
      <SplitPicker />
    </>
  );
}
