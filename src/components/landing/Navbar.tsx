"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { cn } from "@/lib/utils";

const LINKS = [
  { id: "features", label: "Features" },
  { id: "how", label: "How it works" },
  { id: "coach", label: "AI coach" },
  { id: "faq", label: "FAQ" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(LINKS[0].id);

  // Marks the link of the section in the middle of the screen.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const inView = entries.find((entry) => entry.isIntersecting);
        if (inView) setActive(inView.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    for (const { id } of LINKS) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  const links = LINKS.map(({ id, label }) => (
    <Link
      key={id}
      href={`/#${id}`}
      onClick={() => setOpen(false)}
      className={cn(
        "inline-flex min-h-11 items-center rounded-full border px-4.5 text-[15px] transition-colors",
        active === id ? "border-line bg-card" : "border-transparent hover:bg-card"
      )}
    >
      {label}
    </Link>
  ));

  return (
    <header className="sticky top-4 z-50 mx-auto mt-4 w-[calc(100%-24px)] max-w-[1240px] rounded-[22px] border border-line bg-[var(--nav)] shadow-[0_20px_50px_-30px_rgba(15,23,32,0.35)] backdrop-blur-[18px] sm:w-[calc(100%-40px)]">
      <div className="flex items-center justify-between gap-3 py-2.5 pr-2.5 pl-4">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-1 bento:flex">
          {links}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link href="/register" className={buttonVariants({ size: "sm", className: "min-h-12 whitespace-nowrap max-[420px]:px-4" })}>
            Start free <ArrowUpRight aria-hidden className="max-[420px]:hidden" />
          </Link>
          <Button
            variant="outline"
            size="icon"
            className="bento:hidden"
            aria-label="Menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
          >
            {open ? <X aria-hidden /> : <Menu aria-hidden />}
          </Button>
        </div>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="Main" className="flex flex-col gap-1 border-t border-line p-2.5 bento:hidden">
          {links}
        </nav>
      )}
    </header>
  );
}
