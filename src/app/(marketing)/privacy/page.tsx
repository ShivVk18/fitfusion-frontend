import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";

export default function PrivacyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <main className="mx-auto max-w-3xl flex-1 px-4 py-20 sm:px-6">
        <h1 className="font-heading text-3xl font-semibold text-[#171717]">
          Privacy Policy
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-[#555555]">
          FitFusion stores only the account, workout, nutrition, progress, and
          recovery data you choose to record in your workspace. Your credentials
          are hashed, session tokens are stored in HTTP-only cookies, and AI
          coaching requests are processed server-side without exposing private
          keys to the browser.
        </p>
      </main>
      <Footer />
    </div>
  );
}
