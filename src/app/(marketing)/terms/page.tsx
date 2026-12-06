import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";

export default function TermsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <main className="mx-auto max-w-3xl flex-1 px-4 py-20 sm:px-6">
        <h1 className="font-heading text-3xl font-semibold text-[#171717]">
          Terms of Service
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-[#555555]">
          FitFusion provides fitness tracking, workout planning, and AI-assisted
          educational guidance. Always consult a qualified healthcare
          professional before beginning a new exercise or nutrition regimen,
          especially if you have pre-existing injuries or medical conditions.
        </p>
      </main>
      <Footer />
    </div>
  );
}
