import Link from "next/link";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { Button } from "@/components/ui/button";

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <main className="mx-auto max-w-3xl flex-1 px-4 py-20 sm:px-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#858585]">
          About FitFusion
        </p>
        <h1 className="mt-3 font-heading text-3xl font-semibold tracking-tight text-[#171717] sm:text-4xl">
          A calmer way to train, eat, and measure progress.
        </h1>
        <p className="mt-6 text-sm leading-relaxed text-[#555555] sm:text-base">
          FitFusion was built around a simple observation: consistency beats
          complexity. Instead of burying your training inside noisy social feeds
          or overwhelming spreadsheets, FitFusion brings structured workout
          programming, practical macro tracking, recovery scoring, and
          contextual AI guidance into one focused workspace.
        </p>
        <div className="mt-8">
          <Link href="/register">
            <Button>Create your account</Button>
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
