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

  return (
    <MotionConfig reducedMotion="user">
    <div className="min-h-screen bg-[#F7F7F3] p-0 sm:p-3 lg:p-5">
      <div className="mx-auto flex min-h-[calc(100vh-2.5rem)] max-w-[1400px] overflow-hidden bg-white sm:rounded-2xl sm:border sm:border-[#E8E8E5]">
        {/* Desktop Sidebar */}
        <aside className="hidden w-60 shrink-0 flex-col justify-between border-r border-[#E8E8E5] bg-white p-4 lg:flex">
          <div>
            <Link
              href="/dashboard"
              className="flex items-center gap-2.5 px-2 py-2 font-heading text-base font-bold tracking-tight text-[#171717]"
            >
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-[#171717] text-xs font-bold text-[#C9F45B]">
                F
              </span>
              <span>FitFusion</span>
            </Link>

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
                      "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                      active
                        ? "bg-[#171717] text-white"
                        : "text-[#555555] hover:bg-[#F5F5F3] hover:text-[#171717]"
                    )}
                  >
                    <Icon
                      className={cn(
                        "h-4 w-4",
                        active ? "text-[#C9F45B]" : "text-[#858585]"
                      )}
                      strokeWidth={1.75}
                    />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="border-t border-[#E8E8E5] pt-4">
            <div className="flex items-center gap-3 px-2 py-2">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F0F1EE] text-xs font-semibold text-[#171717]">
                {initials}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-medium text-[#171717]">
                  {user.firstName || user.username}
                </p>
                <p className="truncate text-[11px] text-[#858585]">
                  {user.fitnessGoal || "General Fitness"}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              disabled={loggingOut}
              className="mt-1 flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-[#555555] transition-colors hover:bg-[#F5F5F3] hover:text-[#171717] cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>{loggingOut ? "Signing out..." : "Sign out"}</span>
            </button>
          </div>
        </aside>

        {/* Main Content Area */}
        <div className="flex min-w-0 flex-1 flex-col pb-20 lg:pb-0">
          {/* Top Header */}
          <header className="flex h-14 items-center justify-between border-b border-[#E8E8E5] bg-white px-4 sm:px-6">
            <div className="flex items-center gap-2.5 lg:hidden">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#171717] text-[11px] font-bold text-[#C9F45B]">
                F
              </span>
              <span className="font-heading text-sm font-bold text-[#171717]">
                FitFusion
              </span>
            </div>

            <div className="hidden text-xs text-[#858585] lg:block">
              {new Date().toLocaleDateString("en-US", {
                weekday: "long",
                month: "short",
                day: "numeric",
              })}
            </div>

            <div className="flex items-center gap-3">
              <Link
                href="/workouts/active"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#171717] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#2E2E2E]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#C9F45B]" />
                Start Workout
              </Link>
              <Link
                href="/settings"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E8E8E5] bg-[#F5F5F3] text-xs font-semibold text-[#171717] lg:hidden"
                aria-label="Settings"
              >
                {initials}
              </Link>
            </div>
          </header>

          <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
        </div>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Mobile Navigation"
        className="fixed inset-x-0 bottom-0 z-40 flex h-16 items-center justify-around border-t border-[#E8E8E5] bg-white px-2 lg:hidden"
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
                active ? "text-[#171717]" : "text-[#858585]"
              )}
            >
              <div
                className={cn(
                  "flex h-7 w-10 items-center justify-center rounded-full",
                  active ? "bg-[#EFF8D8] text-[#171717]" : ""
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
