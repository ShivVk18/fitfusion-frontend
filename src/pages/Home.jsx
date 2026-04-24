import React from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import PhilosophySection from "@/components/sections/PhilosophySection";
import ShowcaseGrid from "@/components/sections/ShowcaseGrid";
import FeatureCards from "@/components/sections/FeatureCards";
import AISection from "@/components/sections/AISection";

const Home = () => {
  return (
    <div className="flex min-h-screen flex-col selection:bg-foreground selection:text-background">
      <Navbar />
      <main className="flex-grow">
        <HeroSection />
        <PhilosophySection />
        <ShowcaseGrid />
        <FeatureCards />
        <AISection />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
