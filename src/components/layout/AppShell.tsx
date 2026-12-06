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
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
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
      <div className="min-h-screen bg-[#E6E7E2] p-0 sm:p-4 lg:p-6">
        <div className="mx-auto flex min-h-[calc(100vh-3rem)] max-w-[1400px] overflow-hidden bg-[#EDEDEA] sm:rounded-[28px] sm:border-2 sm:border-[#181A18]">
          {/* Dark Left Sidebar (flux-inspired, without Upgrade to Pro) */}
          <aside className="hidden w-60 shrink-0 flex-col justify-between bg-[#181A18] p-5 text-white lg:flex">
            <div>
              <Link
                href="/dashboard"
                className="flex items-center gap-2.5 px-2 py-1 font-heading text-base font-bold tracking-tight text-white"
              >
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#D5F16A] text-xs font-bold text-[#181A18]">
                  F
                </span>
                <span>FitFusion</span>
              </Link>

              <nav
                className="mt-8 space-y-1.5"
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
                      className={cn(
                        "flex items-center justify-between rounded-full px-4 py-2.5 text-xs font-medium transition-colors",
                        active
                          ? "bg-white text-[#181A18]"
                          : "text-[#9B9D96] hover:bg-white/5 hover:text-white"
                      )}
                    >
                      <span className="flex items-center gap-3">
                        <Icon className="h-4 w-4" strokeWidth={1.8} />
                        <span>{item.label}</span>
                      </span>
                      {active && (
                        <span className="h-2 w-2 rounded-full bg-[#D5F16A]" />
                      )}
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="space-y-2 border-t border-white/10 pt-4">
              <Link
                href="/workouts/active"
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#D5F16A] px-4 py-2.5 text-xs font-semibold text-[#181A18] transition-colors hover:bg-[#c8e65a]"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                Start Live Workout
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                disabled={loggingOut}
                className="flex w-full items-center justify-center gap-2 rounded-full px-3 py-2 text-xs font-medium text-[#9B9D96] transition-colors hover:bg-white/5 hover:text-white cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>{loggingOut ? "Signing out..." : "Sign out"}</span>
              </button>
            </div>
          </aside>

          {/* Main Workspace */}
          <div className="flex min-w-0 flex-1 flex-col bg-[#EDEDEA] pb-20 lg:pb-0">
            {/* Top Bar */}
            <header className="flex h-16 items-center justify-between gap-4 px-4 pt-2 sm:px-7">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#181A18] text-xs font-semibold text-[#D5F16A]">
                  {initials}
                </div>
                <div className="hidden sm:block">
                  <p className="text-xs font-semibold text-[#181A18]">
                    {user.firstName
                      ? `${user.firstName} ${user.secondName || ""}`.trim()
                      : user.username}
                  </p>
                  <p className="text-[11px] text-[#777A73]">{user.email}</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <form
                  onSubmit={handleSearch}
                  className="hidden items-center gap-2 rounded-full border border-[#E8E9E3] bg-white px-3.5 py-2 sm:flex"
                >
                  <Search className="h-3.5 w-3.5 text-[#777A73]" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search workouts..."
                    className="w-40 bg-transparent text-xs text-[#181A18] placeholder:text-[#777A73] focus:outline-none"
                  />
                </form>

                <Link
                  href="/workouts/active"
                  className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#181A18] px-3.5 text-xs font-medium text-white hover:bg-[#2b2d2b] lg:hidden"
                >
                  <Play className="h-3 w-3 text-[#D5F16A] fill-current" />
                  Live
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
                  active ? "text-[#181A18]" : "text-[#777A73]"
                )}
              >
                <div
                  className={cn(
                    "flex h-7 w-10 items-center justify-center rounded-full",
                    active ? "bg-[#D5F16A] text-[#181A18]" : ""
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
