"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Activity,
  BookOpen,
  Dumbbell,
  LayoutDashboard,
  LogOut,
  Plus,
  Search,
  Settings,
  Sparkles,
  TrendingUp,
  Utensils,
} from "lucide-react";
import { MotionConfig } from "motion/react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import type { AuthUser } from "@/lib/auth";

const navItems = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { label: "Workouts", href: "/workouts", icon: Dumbbell },
  { label: "Programs", href: "/programs", icon: BookOpen },
  { label: "Nutrition", href: "/nutrition", icon: Utensils },
  { label: "Progress", href: "/progress", icon: TrendingUp },
  { label: "Recovery", href: "/recovery", icon: Activity },
  { label: "AI Coach", href: "/ai-coach", icon: Sparkles },
];

const mobileNavItems = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { label: "Workouts", href: "/workouts", icon: Dumbbell },
  { label: "Nutrition", href: "/nutrition", icon: Utensils },
  { label: "Progress", href: "/progress", icon: TrendingUp },
  { label: "Coach", href: "/ai-coach", icon: Sparkles },
];

export function AppShell({
  user,
  children,
}: {
  user: AuthUser;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await fetch("/api/v1/auth/logout", { method: "POST" });
      toast.success("Signed out");
      router.push("/login");
      router.refresh();
    } catch {
      toast.error("Failed to sign out");
    } finally {
      setLoggingOut(false);
    }
  }

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    router.push(`/workouts`);
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#E9E9E5] p-0 sm:p-4 lg:p-6">
        <div className="mx-auto flex min-h-[calc(100vh-3rem)] max-w-[1380px] overflow-hidden bg-[#F7F7F3] sm:rounded-[28px] sm:border sm:border-[#E8E9E3]">
          {/* Compact Left Icon Rail (matching reference) */}
          <aside className="hidden w-20 shrink-0 flex-col items-center justify-between py-6 lg:flex">
            <div className="flex flex-col items-center gap-6">
              <Link
                href="/dashboard"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#171917] font-heading text-sm font-bold text-white"
                title="FitFusion"
              >
                F
              </Link>

              <nav
                className="flex flex-col items-center gap-1.5 rounded-full border border-[#E8E9E3] bg-white p-1.5"
                aria-label="Dashboard Navigation"
              >
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const active =
                    pathname === item.href ||
                    (item.href !== "/dashboard" &&
                      pathname.startsWith(item.href));
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      title={item.label}
                      aria-label={item.label}
                      className={cn(
                        "flex h-9 w-9 items-center justify-center rounded-full transition-colors",
                        active
                          ? "bg-[#10D16B] text-white"
                          : "text-[#777A73] hover:bg-[#F0F1EC] hover:text-[#171917]"
                      )}
                    >
                      <Icon className="h-4 w-4" strokeWidth={1.8} />
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="flex flex-col items-center gap-1.5 rounded-full border border-[#E8E9E3] bg-white p-1.5">
              <Link
                href="/settings"
                title="Settings"
                aria-label="Settings"
                className={cn(
                  "flex h-9 w-9 items-center justify-center rounded-full transition-colors",
                  pathname.startsWith("/settings")
                    ? "bg-[#10D16B] text-white"
                    : "text-[#777A73] hover:bg-[#F0F1EC] hover:text-[#171917]"
                )}
              >
                <Settings className="h-4 w-4" strokeWidth={1.8} />
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                disabled={loggingOut}
                title="Sign out"
                aria-label="Sign out"
                className="flex h-9 w-9 items-center justify-center rounded-full text-[#777A73] transition-colors hover:bg-[#F0F1EC] hover:text-[#E45C5C] cursor-pointer"
              >
                <LogOut className="h-4 w-4" strokeWidth={1.8} />
              </button>
            </div>
          </aside>

          {/* Main Workspace */}
          <div className="flex min-w-0 flex-1 flex-col pb-20 lg:pb-0">
            {/* Top Bar */}
            <header className="flex h-16 items-center justify-between gap-4 px-4 pt-2 sm:px-7">
              <div className="flex items-center gap-2.5 lg:hidden">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#171917] text-xs font-bold text-white">
                  F
                </span>
                <span className="font-heading text-sm font-bold text-[#171917]">
                  FitFusion
                </span>
              </div>

              <div className="hidden lg:block text-sm font-medium text-[#777A73]">
                {user.fitnessGoal || "Personal Fitness OS"}
              </div>

              <div className="flex items-center gap-2.5">
                <form
                  onSubmit={handleSearch}
                  className="hidden items-center gap-2 rounded-full border border-[#E8E9E3] bg-white px-3.5 py-1.5 sm:flex"
                >
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search workouts..."
                    className="w-36 bg-transparent text-xs text-[#171917] placeholder:text-[#777A73] focus:outline-none"
                  />
                  <Search className="h-3.5 w-3.5 text-[#777A73]" />
                </form>

                <Link
                  href="/workouts/active"
                  className="inline-flex h-9 items-center gap-2 rounded-full bg-[#171917] pl-3.5 pr-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#2b2d2b]"
                >
                  <span>LIVE</span>
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#171917]">
                    <Plus className="h-3.5 w-3.5" />
                  </span>
                </Link>
              </div>
            </header>

            <main className="flex-1 px-4 pb-8 pt-2 sm:px-7">{children}</main>
          </div>
        </div>

        {/* Mobile Bottom Navigation */}
        <nav
          aria-label="Mobile Navigation"
          className="fixed inset-x-0 bottom-0 z-40 flex h-16 items-center justify-around border-t border-[#E8E9E3] bg-white px-2 lg:hidden"
        >
          {mobileNavItems.map((item) => {
            const Icon = item.icon;
            const active =
              pathname === item.href ||
              (item.href !== "/dashboard" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex min-w-[56px] flex-col items-center justify-center gap-1 rounded-lg py-1 text-[10px] font-medium transition-colors",
                  active ? "text-[#171917]" : "text-[#777A73]"
                )}
              >
                <div
                  className={cn(
                    "flex h-7 w-10 items-center justify-center rounded-full",
                    active ? "bg-[#10D16B] text-white" : ""
                  )}
                >
                  <Icon className="h-4 w-4" strokeWidth={1.75} />
                </div>
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </MotionConfig>
  );
}
