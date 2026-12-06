"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Activity,
  Bell,
  BookOpen,
  Dumbbell,
  LayoutDashboard,
  LogOut,
  Play,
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
  { label: "Settings", href: "/settings", icon: Settings },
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

  const initials = `${user.firstName?.[0] || user.username[0] || "F"}${
    user.secondName?.[0] || ""
  }`.toUpperCase();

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
    router.push("/workouts");
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen bg-[#F7F7F3] text-[#171916]">
        {/* Dark Sleek Sidebar */}
        <aside className="hidden w-60 shrink-0 flex-col justify-between bg-[#171916] p-5 text-white lg:flex">
          <div>
            <Link
              href="/dashboard"
              className="flex items-center gap-2.5 px-2 py-1 font-heading text-base font-semibold tracking-tight text-white focus:outline-none"
            >
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#C8EF55] text-xs font-bold text-[#171916]">
                F
              </span>
              <span>FitFusion</span>
            </Link>

            <div className="mt-7">
              <Link
                href="/workouts/active"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#C8EF55] px-4 py-2.5 text-xs font-semibold text-[#171916] transition-colors hover:bg-[#bbe345]"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                Start Live Workout
              </Link>
            </div>

            <nav className="mt-6 space-y-1" aria-label="Dashboard Navigation">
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
                    className={cn(
                      "flex items-center justify-between rounded-xl px-3 py-2 text-xs font-medium transition-colors focus:outline-none",
                      active
                        ? "bg-white/10 text-white"
                        : "text-[#9B9D96] hover:bg-white/5 hover:text-white"
                    )}
                  >
                    <span className="flex items-center gap-3">
                      <Icon
                        className={cn(
                          "h-4 w-4",
                          active ? "text-[#C8EF55]" : "text-[#9B9D96]"
                        )}
                        strokeWidth={1.75}
                      />
                      <span>{item.label}</span>
                    </span>
                    {active && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#C8EF55]" />
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="space-y-3 border-t border-white/10 pt-4">
            <Link
              href="/settings"
              className="flex items-center gap-3 rounded-xl px-2 py-1.5 transition-colors hover:bg-white/5"
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-xs font-semibold text-[#C8EF55]">
                {initials}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-medium text-white">
                  {user.firstName || user.username}
                </p>
                <p className="truncate text-[11px] text-[#9B9D96]">
                  {user.fitnessGoal || "General Fitness"}
                </p>
              </div>
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              disabled={loggingOut}
              className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-[#9B9D96] transition-colors hover:bg-white/5 hover:text-white cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>{loggingOut ? "Signing out..." : "Sign out"}</span>
            </button>
          </div>
        </aside>

        {/* Main Workspace */}
        <div className="flex min-w-0 flex-1 flex-col pb-20 lg:pb-0">
          {/* Header Bar */}
          <header className="flex h-16 items-center justify-between gap-4 border-b border-[#E8E9E3] bg-[#F7F7F3] px-4 sm:px-8">
            <div className="flex items-center gap-2.5 lg:hidden">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#171916] text-xs font-bold text-[#C8EF55]">
                F
              </span>
              <span className="font-heading text-sm font-semibold text-[#171916]">
                FitFusion
              </span>
            </div>

            <form
              onSubmit={handleSearch}
              className="hidden items-center gap-2 rounded-xl border border-[#E8E9E3] bg-white px-3.5 py-2 sm:flex"
            >
              <Search className="h-3.5 w-3.5 text-[#777A73]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search workouts..."
                className="w-48 bg-transparent text-xs text-[#171916] placeholder:text-[#777A73] focus:outline-none"
              />
            </form>

            <div className="flex items-center gap-3">
              <Link
                href="/ai-coach"
                className="relative inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#E8E9E3] bg-white text-[#171916] hover:bg-[#F0F1EC]"
                aria-label="Notifications and AI insights"
              >
                <Bell className="h-4 w-4" strokeWidth={1.75} />
                <span className="absolute top-2 right-2 h-1.5 w-1.5 rounded-full bg-[#C8EF55]" />
              </Link>

              <Link
                href="/settings"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E8E9E3] bg-white text-xs font-semibold text-[#171916] hover:bg-[#F0F1EC]"
                aria-label="Quick profile access"
              >
                {initials}
              </Link>
            </div>
          </header>

          <main className="mx-auto w-full max-w-[1200px] flex-1 px-4 py-6 sm:px-8">
            {children}
          </main>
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
                  active ? "text-[#171916]" : "text-[#777A73]"
                )}
              >
                <div
                  className={cn(
                    "flex h-7 w-10 items-center justify-center rounded-lg",
                    active ? "bg-[#C8EF55] text-[#171916]" : ""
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
