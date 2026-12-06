import { Navbar } from "@/components/landing/Navbar";
import { LandingSections } from "@/components/landing/LandingSections";
import { Footer } from "@/components/landing/Footer";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <LandingSections />
      <Footer />
    </div>
  );
}
