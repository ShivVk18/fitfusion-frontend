import React, { useState, useEffect } from 'react';
import LandingHeader from '../components/sections/landing/LandingHeader';
import HeroSection from '../components/sections/landing/HeroSection';
import TrustedBySection from '../components/sections/landing/TrustedBySection';
import WhyChooseUsSection from '../components/sections/landing/WhyChooseUsSection';
import AiBentoSection from '../components/sections/landing/AiBentoSection';
import AiShowcaseSection from '../components/sections/landing/AiShowcaseSection';
import ProgressAnalyticsSection from '../components/sections/landing/ProgressAnalyticsSection';
import PricingSection from '../components/sections/landing/PricingSection';
import FaqSection from '../components/sections/landing/FaqSection';
import LandingFooter from '../components/sections/landing/LandingFooter';
import useDocumentTitle from '../hooks/useDocumentTitle';

export const Landing = () => {
  useDocumentTitle('Premium Personal Fitness Platform');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#F7F6F3] dark:bg-[#0D0D0D] text-[#171717] dark:text-[#F5F4F1] selection:bg-[#7B6A58] selection:text-white font-body transition-colors duration-200">
      <LandingHeader isScrolled={isScrolled} />
      <HeroSection />
      <TrustedBySection />
      <WhyChooseUsSection />
      <AiBentoSection />
      <AiShowcaseSection />
      <ProgressAnalyticsSection />
      <PricingSection />
      <FaqSection />
      <LandingFooter />
    </div>
  );
};

export default Landing;
