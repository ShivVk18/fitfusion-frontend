import React from 'react';
import { Link } from 'react-router';
import { Button } from '../../ui/button';
import { ThemeToggle } from '../../ui/ThemeToggle';

export const LandingHeader = ({ isScrolled }) => {
  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#F7F6F3]/95 dark:bg-[#0D0D0D]/95 backdrop-blur-md border-b border-[#E8E6E2] dark:border-[#262626] shadow-2xs py-4'
          : 'bg-[#F7F6F3]/60 dark:bg-[#0D0D0D]/60 backdrop-blur-sm py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-3 group" title="FitFusion AI Home">
          <img src="/logo.png" alt="FitFusion AI" className="w-8 h-8 rounded-xl object-cover group-hover:scale-105 transition-all shadow-xs" />
          <span className="font-bold text-lg text-[#171717] dark:text-white font-heading tracking-tight">FitFusion AI</span>
        </Link>

        <nav className="hidden md:flex items-center space-x-8 text-xs font-semibold font-body">
          {['Features', 'AI Showcase', 'Dashboard', 'Pricing', 'FAQ'].map((item) => {
            const hrefs = { Features: '#features', 'AI Showcase': '#showcase', Dashboard: '#dashboard', Pricing: '#pricing', FAQ: '#faq' };
            return (
              <a
                key={item}
                href={hrefs[item]}
                className="text-[#555555] dark:text-[#A3A3A3] hover:text-[#171717] dark:hover:text-white transition-colors duration-150"
              >
                {item}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center space-x-2">
          <ThemeToggle />
          <Link to="/login">
            <Button
              variant="ghost"
              size="sm"
              className="text-[#171717] dark:text-white hover:bg-[#E8E6E2] dark:hover:bg-[#1F1F1F]"
            >
              Sign In
            </Button>
          </Link>
          <Link to="/signup">
            <Button variant="primary" size="sm">
              Get Started
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default LandingHeader;
