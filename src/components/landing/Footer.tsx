"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { toast } from "sonner";

export function Footer() {
  const [email, setEmail] = useState("");

  function handleJoin(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    toast.success("Subscribed to FitFusion updates.");
    setEmail("");
  }

  return (
    <footer className="overflow-hidden bg-[#0F0F0F] text-white">
      <div className="mx-auto max-w-6xl px-4 pt-16 pb-8 sm:px-6">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
          <div>
            <p className="mb-4 text-[11px] font-semibold text-white">
              Product
            </p>
            <ul className="space-y-2.5 text-xs text-[#9B9D96]">
              <li>
                <Link href="/#features" className="hover:text-white transition-colors">
                  Features
                </Link>
              </li>
              <li>
                <Link href="/#programs" className="hover:text-white transition-colors">
                  Programs
                </Link>
              </li>
              <li>
                <Link href="/workouts/active" className="hover:text-white transition-colors">
                  Live Assistant
                </Link>
              </li>
              <li>
                <Link href="/ai-coach" className="hover:text-white transition-colors">
                  AI Coach
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="mb-4 text-[11px] font-semibold text-white">
              Company
            </p>
            <ul className="space-y-2.5 text-xs text-[#9B9D96]">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="mb-4 text-[11px] font-semibold text-white">
              Account
            </p>
            <ul className="space-y-2.5 text-xs text-[#9B9D96]">
              <li>
                <Link href="/login" className="hover:text-white transition-colors">
                  Sign In
                </Link>
              </li>
              <li>
                <Link href="/register" className="hover:text-white transition-colors">
                  Create Account
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-white transition-colors">
                  Dashboard
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-span-2 md:col-span-1">
            <p className="mb-2 text-[11px] font-semibold text-white">
              Join the FitFusion Community
            </p>
            <p className="mb-4 text-[11px] leading-relaxed text-[#9B9D96]">
              Get training insights, product updates, and new program releases.
            </p>
            <form
              onSubmit={handleJoin}
              className="flex items-center rounded-lg border border-white/15 bg-white/5 p-1"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="min-w-0 flex-1 bg-transparent px-2.5 py-1.5 text-xs text-white placeholder:text-[#777A73] focus:outline-none"
                required
              />
              <button
                type="submit"
                className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-white text-[#171917] hover:bg-[#D5F16A] transition-colors cursor-pointer"
                aria-label="Subscribe"
              >
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </form>
          </div>
        </div>

        {/* Large Brand Wordmark matching NEXAFIT footer */}
        <div className="mt-16 border-t border-white/10 pt-6">
          <p className="font-heading text-[13vw] font-bold leading-none tracking-tighter text-white sm:text-[104px] select-none">
            FITFUSION
          </p>
        </div>
      </div>
    </footer>
  );
}
