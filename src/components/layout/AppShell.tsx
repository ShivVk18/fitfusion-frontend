"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Activity,
  Bell,
  BookOpen,
  ChevronLeft,
  ChevronRight,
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
  const [collapsed, setCollapsed] = useState(false);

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
    router.push(`/workouts?q=${encodeURIComponent(searchQuery.trim())}`);
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen bg-[#F7F7F3] text-[#191A18]">
        {/* Compact Collapsible Light Editorial Sidebar */}
        <aside
          className={cn(
            "hidden shrink-0 flex-col justify-between border-r border-[#E8E9E4] bg-white px-3 py-5 transition-[width] duration-200 lg:flex",
            collapsed ? "w-[72px]" : "w-56"
          )}
        >
          <div>
            <div className="flex items-center justify-between px-1.5 py-1">
              <Link
                href="/dashboard"
                className="flex items-center gap-2.5 font-heading text-sm font-semibold tracking-tight text-[#171916] focus:outline-none"
              >
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#171916] text-[11px] font-bold text-[#D5F36A]">
                  F
                </span>
                {!collapsed && <span>FitFusion</span>}
              </Link>
              <button
                type="button"
                onClick={() => setCollapsed((c) => !c)}
                className="inline-flex h-6 w-6 items-center justify-center rounded-md text-[#858780] hover:bg-[#F7F7F3] hover:text-[#171916] cursor-pointer"
                aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              >
                {collapsed ? (
                  <ChevronRight className="h-3.5 w-3.5" />
                ) : (
                  <ChevronLeft className="h-3.5 w-3.5" />
                )}
              </button>
            </div>

            <div className="mt-6">
              <Link
                href="/workouts/active"
                title="Start Live Workout"
                className={cn(
                  "flex w-full items-center justify-center gap-2 rounded-xl bg-[#171916] py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#2a2c29]",
                  collapsed ? "px-2" : "px-3.5"
                )}
              >
                <Play className="h-3 w-3 shrink-0 text-[#D5F36A] fill-current" />
                {!collapsed && <span>Start Live Workout</span>}
              </Link>
            </div>

            <nav className="mt-6 space-y-0.5" aria-label="Dashboard Navigation">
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
                    title={collapsed ? item.label : undefined}
                    className={cn(
                      "relative flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium transition-colors focus:outline-none",
                      collapsed && "justify-center px-2",
                      active
                        ? "bg-[#F0F1EB] text-[#171916]"
                        : "text-[#858780] hover:bg-[#F7F7F3] hover:text-[#171916]"
                    )}
                  >
                    {active && (
                      <span className="absolute left-0 top-1.5 bottom-1.5 w-1 rounded-r-full bg-[#D5F36A]" />
                    )}
                    <Icon
                      className={cn(
                        "h-4 w-4 shrink-0",
                        active ? "text-[#171916]" : "text-[#858780]"
                      )}
                      strokeWidth={1.75}
                    />
                    {!collapsed && <span>{item.label}</span>}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="space-y-2 border-t border-[#E8E9E4] pt-4">
            <Link
              href="/settings"
              title={collapsed ? user.firstName || user.username : undefined}
              className={cn(
                "flex items-center gap-2.5 rounded-lg px-2 py-1.5 transition-colors hover:bg-[#F7F7F3]",
                collapsed && "justify-center"
              )}
            >
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F0F1EB] text-[11px] font-semibold text-[#171916]">
                {initials}
              </div>
              {!collapsed && (
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-medium text-[#171916]">
                    {user.firstName || user.username}
                  </p>
                  <p className="truncate text-[10px] text-[#858780]">
                    {user.fitnessGoal || "General Fitness"}
                  </p>
                </div>
              )}
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              disabled={loggingOut}
              title={collapsed ? "Sign out" : undefined}
              className={cn(
                "flex w-full items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-[#858780] transition-colors hover:bg-[#F7F7F3] hover:text-[#171916] cursor-pointer",
                collapsed && "justify-center"
              )}
            >
              <LogOut className="h-3.5 w-3.5 shrink-0" />
              {!collapsed && (
                <span>{loggingOut ? "Signing out..." : "Sign out"}</span>
              )}
            </button>
          </div>
        </aside>

        {/* Main Workspace */}
        <div className="flex min-w-0 flex-1 flex-col pb-20 lg:pb-0">
          <header className="flex h-14 items-center justify-between gap-4 border-b border-[#E8E9E3] bg-[#F7F7F3] px-4 sm:px-8">
            <div className="flex items-center gap-2 lg:hidden">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#191A18] text-[11px] font-bold text-[#D5F36A]">
                F
              </span>
              <span className="font-heading text-sm font-semibold text-[#191A18]">
                FitFusion
              </span>
            </div>

            <form
              onSubmit={handleSearch}
              className="hidden items-center gap-2 rounded-lg border border-[#E8E9E3] bg-white px-3 py-1.5 sm:flex"
            >
              <Search className="h-3.5 w-3.5 text-[#777A73]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search exercises or workouts..."
                className="w-52 bg-transparent text-xs text-[#191A18] placeholder:text-[#777A73] focus:outline-none"
              />
            </form>

            <div className="flex items-center gap-2.5">
              <Link
                href="/ai-coach"
                className="relative inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E8E9E3] bg-white text-[#191A18] hover:bg-[#F0F1EB]"
                aria-label="AI insights"
              >
                <Bell className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-[#D5F36A]" />
              </Link>

              <Link
                href="/settings"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E8E9E3] bg-white text-[11px] font-semibold text-[#191A18] hover:bg-[#F0F1EB]"
                aria-label="Profile settings"
              >
                {initials}
              </Link>
            </div>
          </header>

          <main className="mx-auto w-full max-w-[1180px] flex-1 px-4 py-6 sm:px-8">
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
                  active ? "text-[#191A18]" : "text-[#777A73]"
                )}
              >
                <div
                  className={cn(
                    "flex h-7 w-10 items-center justify-center rounded-lg",
                    active ? "bg-[#D5F36A] text-[#191A18]" : ""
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
