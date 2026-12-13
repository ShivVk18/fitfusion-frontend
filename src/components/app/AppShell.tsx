"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  CalendarCheck,
  Dumbbell,
  LogOut,
  MessageCircle,
  Settings,
  TrendingUp,
  Utensils,
} from "lucide-react";
import { toast } from "sonner";
import { Button, buttonVariants } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { api, errorText } from "@/lib/api-client";
import { UserIdProvider } from "@/lib/local-store";
import { cn } from "@/lib/utils";

const TABS = [
  { label: "Today", href: "/dashboard", icon: CalendarCheck, owns: ["/recovery", "/timer"] },
  { label: "Workouts", href: "/workouts", icon: Dumbbell, owns: ["/programs"] },
  { label: "Meals", href: "/nutrition", icon: Utensils, owns: [] },
  { label: "Coach", href: "/ai-coach", icon: MessageCircle, owns: [] },
  { label: "Progress", href: "/progress", icon: TrendingUp, owns: [] },
];

export function AppShell({ userId, children }: { userId: string; children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [leaving, setLeaving] = useState(false);
  const isActive = (tab: (typeof TABS)[number]) =>
    [tab.href, ...tab.owns].some((path) => pathname.startsWith(path));

  async function logOut() {
    setLeaving(true);
    try {
      await api("/auth/logout", { method: "POST" });
      router.push("/login");
      router.refresh();
    } catch (error) {
      toast.error(errorText(error));
      setLeaving(false);
    }
  }

  return (
    <UserIdProvider value={userId}>
      <header className="sticky top-0 z-40 border-b-2 border-line bg-bg">
        <div className="mx-auto flex h-[72px] max-w-[1240px] items-center justify-between gap-4 px-4 sm:px-6">
          <Logo href="/dashboard" />
          <nav
            aria-label="Main"
            className="hidden rounded-[14px] border border-line bg-card p-1 bento:flex"
          >
            {TABS.map((tab) => (
              <Link
                key={tab.href}
                href={tab.href}
                aria-current={isActive(tab) ? "page" : undefined}
                className={cn(
                  "inline-flex min-h-11 items-center rounded-[10px] px-4 font-semibold",
                  isActive(tab) ? "bg-ink text-bg" : "hover:bg-chip"
                )}
              >
                {tab.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2.5">
            <ThemeToggle />
            <Link
              href="/settings"
              aria-label="Settings"
              className={buttonVariants({ variant: "outline", size: "icon" })}
            >
              <Settings aria-hidden />
            </Link>
            <Button
              variant="outline"
              size="icon"
              aria-label="Log out"
              disabled={leaving}
              onClick={logOut}
            >
              <LogOut aria-hidden />
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[1240px] flex-1 px-4 pt-8 pb-32 sm:px-6 bento:pb-16">
        {children}
      </main>

      <nav
        aria-label="Main"
        className="fixed inset-x-0 bottom-0 z-40 flex border-t-2 border-line bg-card px-1 pb-[env(safe-area-inset-bottom)] bento:hidden"
      >
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = isActive(tab);
          return (
            <Link
              key={tab.href}
              href={tab.href}
              aria-current={active ? "page" : undefined}
              className="flex min-h-16 flex-1 flex-col items-center justify-center gap-1 text-xs font-semibold"
            >
              <span
                className={cn(
                  "grid h-8 w-12 place-items-center rounded-[10px]",
                  active && "bg-ink text-bg"
                )}
              >
                <Icon className="size-5" aria-hidden />
              </span>
              {tab.label}
            </Link>
          );
        })}
      </nav>
    </UserIdProvider>
  );
}
