"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  ChartNoAxesColumn,
  CircleHelp,
  Dumbbell,
  House,
  LogOut,
  MessageCircle,
  Settings,
  Utensils,
  type LucideIcon,
} from "lucide-react";
import { LogoMark } from "@/components/ui/logo";
import { useKeepLogin } from "@/hooks/useKeepLogin";
import { useLogOut } from "@/hooks/useLogOut";
import { UserIdProvider } from "@/lib/local-store";
import { cn } from "@/lib/utils";

interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  /** Other pages that light up this icon. */
  owns?: string[];
}

const TABS: NavItem[] = [
  { label: "Today", href: "/dashboard", icon: House, owns: ["/recovery", "/timer"] },
  { label: "Workouts", href: "/workouts", icon: Dumbbell, owns: ["/programs"] },
  { label: "Meals", href: "/nutrition", icon: Utensils },
  { label: "Coach", href: "/ai-coach", icon: MessageCircle },
  { label: "Progress", href: "/progress", icon: ChartNoAxesColumn },
];

const MORE: NavItem[] = [
  { label: "Reminders", href: "/reminders", icon: Bell },
  { label: "Settings", href: "/settings", icon: Settings },
];

/** Same look as the landing navbar links: a white pill with a thin border marks where you are. */
const circle =
  "grid size-11 shrink-0 place-items-center rounded-full border transition-colors duration-200 sm:size-[52px] [&_svg]:size-[22px] [&_svg]:stroke-[1.7]";
const idle = "border-transparent text-muted hover:bg-card hover:text-ink";

/** A rail on the left, which turns into a bar at the top at 900px and below. */
export function AppShell({
  userId,
  initial,
  children,
}: {
  userId: string;
  /** First letter of the user's name. */
  initial: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { leaving, logOut } = useLogOut();
  useKeepLogin();

  const item = ({ label, href, icon: Icon, owns = [] }: NavItem, className?: string) => {
    const active = [href, ...owns].some((path) => pathname.startsWith(path));
    return (
      <Link
        key={href}
        href={href}
        aria-label={label}
        title={label}
        aria-current={active ? "page" : undefined}
        className={cn(
          circle,
          active
            ? "border-line bg-card text-ink"
            : idle,
          className
        )}
      >
        <Icon aria-hidden />
      </Link>
    );
  };

  return (
    <UserIdProvider value={userId}>
      <div className="mx-auto flex w-full max-w-[1480px] flex-1 flex-col gap-6 p-3 sm:p-5 bento:flex-row bento:gap-7">
        <nav
          aria-label="Main"
          className="sticky top-3 z-40 flex items-center justify-between gap-1 rounded-[26px] border border-line bg-[var(--nav)] p-2 shadow-[0_20px_50px_-30px_rgba(15,23,32,0.35)] backdrop-blur-[18px] sm:top-5 sm:px-4 bento:h-[calc(100dvh-40px)] bento:w-[84px] bento:shrink-0 bento:flex-col bento:justify-start bento:gap-2.5 bento:overflow-y-auto no-scrollbar bento:rounded-[30px] bento:px-0 bento:py-5"
        >
          <Link
            href="/dashboard"
            aria-label="FitFusion, go to Today"
            className="grid size-11 shrink-0 place-items-center bento:mb-3"
          >
            <LogoMark />
          </Link>
          {TABS.map((tab) => item(tab))}
          <span aria-hidden className="my-1 hidden h-px w-9 shrink-0 bg-line bento:block" />
          {MORE.map((tab) => item(tab, "max-bento:hidden"))}
          <span className="hidden flex-1 bento:block" />
          <button
            type="button"
            aria-label="Log out"
            title="Log out"
            disabled={leaving}
            onClick={logOut}
            className={cn(circle, idle, "max-bento:hidden")}
          >
            <LogOut aria-hidden />
          </button>
          <Link href="/#faq" aria-label="Help" title="Help" className={cn(circle, idle, "max-bento:hidden")}>
            <CircleHelp aria-hidden />
          </Link>
          <Link
            href="/settings"
            aria-label="Your profile"
            title="Your profile"
            className="grid size-11 shrink-0 place-items-center rounded-full bg-lime text-lg font-semibold text-night uppercase"
          >
            {initial}
          </Link>
        </nav>

        <main className="min-w-0 flex-1 pb-12 max-bento:px-1 bento:pt-3">{children}</main>
      </div>
    </UserIdProvider>
  );
}
