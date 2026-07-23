import React from "react";
import { Link } from "react-router";
import { Button } from "../ui/button";
import { ThemeToggle } from "../ui/ThemeToggle";

export const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 h-20 w-full border-b border-[#E8E6E2] dark:border-[#262626] bg-white/80 dark:bg-[#0D0D0D]/80 backdrop-blur-md transition-colors duration-200">
      <div className="max-w-7xl mx-auto flex h-full items-center justify-between px-6">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-3 group">
          <img src="/logo.png" alt="FitFusion AI" className="w-9 h-9 rounded-xl object-cover group-hover:scale-105 transition-all shadow-xs" />
          <div>
            <span className="text-lg font-bold tracking-tight text-[#171717] dark:text-white font-heading">
              FitFusion AI
            </span>
          </div>
        </Link>

        {/* Links */}
        <div className="hidden md:flex items-center space-x-8 text-xs font-semibold text-[#6B6B6B] dark:text-[#A3A3A3] font-body">
          <a href="#ai-bento" className="hover:text-[#171717] dark:hover:text-white transition-colors">
            Features
          </a>
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-3">
          <ThemeToggle />
          <Link to="/login">
            <Button variant="secondary" size="sm">
              Sign In
            </Button>
          </Link>
          <Link to="/signup">
            <Button variant="accent" size="sm">
              Start Training
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
