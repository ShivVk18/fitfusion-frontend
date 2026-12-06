"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Programs", href: "/#programs" },
  { label: "Features", href: "/#features" },
  { label: "About", href: "/about" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <div className="sticky top-0 z-40 w-full px-4 pt-4 sm:px-6">
      <header className="mx-auto flex h-14 max-w-5xl items-center justify-between rounded-2xl border border-[#E8E9E3] bg-white/90 px-4 shadow-xs backdrop-blur-md sm:px-5">
        <Link
          href="/"
          className="flex items-center gap-2 font-heading text-sm font-bold tracking-tight text-[#171917]"
        >
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-[#171917] text-[11px] font-bold text-[#D5F16A]">
            F
          </span>
          <span>FitFusion</span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Main">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-xs font-medium text-[#777A73] transition-colors hover:text-[#171917]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Link href="/login">
            <Button variant="ghost" size="sm" className="text-xs">
              Login
            </Button>
          </Link>
          <Link href="/register">
            <Button size="sm" className="rounded-full px-4 text-xs">
              Get Started
            </Button>
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#E8E9E3] text-[#171917] md:hidden"
          aria-label="Toggle navigation menu"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </header>

      {open && (
        <div className="mx-auto mt-2 max-w-5xl rounded-2xl border border-[#E8E9E3] bg-white p-4 shadow-sm md:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-1.5 text-sm font-medium text-[#777A73] hover:text-[#171917]"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-[#E8E9E3] pt-3">
              <Link href="/login" onClick={() => setOpen(false)}>
                <Button variant="outline" className="w-full rounded-full">
                  Login
                </Button>
              </Link>
              <Link href="/register" onClick={() => setOpen(false)}>
                <Button className="w-full rounded-full">Get Started</Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
