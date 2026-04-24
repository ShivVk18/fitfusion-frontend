import React, { useState, useEffect } from "react";
import { NAV_LINKS } from "@/utils/constants";
import { Button } from "@/components/ui/button";
import { Moon, Sun } from "lucide-react";

const Navbar = () => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    console.log("Dark mode state:", isDark);
    if (isDark) {
      document.documentElement.classList.add("dark");
      console.log("Class 'dark' added to html");
    } else {
      document.documentElement.classList.remove("dark");
      console.log("Class 'dark' removed from html");
    }
  }, [isDark]);

  return (
    <nav className="sticky top-0 z-50 h-20 w-full border-b border-foreground/10 bg-background/80 backdrop-blur-md transition-colors duration-500">
      <div className="container mx-auto flex h-full items-center justify-between px-6">
        {/* Logo */}
        <div className="text-2xl font-bold tracking-tighter">
          CORE<span className="text-muted-gray">AI</span>
        </div>

        {/* Links */}
        <div className="hidden md:flex items-center space-x-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs font-bold tracking-widest hover:text-muted-gray transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setIsDark(!isDark)}
            className="p-2 rounded-full hover:bg-foreground/10 transition-colors"
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <Button className="pill-button">
            START TRAINING
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
