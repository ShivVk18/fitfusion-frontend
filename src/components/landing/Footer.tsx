import Link from "next/link";
import {
  Bell,
  ChartNoAxesColumn,
  Dumbbell,
  HeartPulse,
  House,
  ListChecks,
  MessageCircle,
  Timer,
  Utensils,
} from "lucide-react";
import { ArrowDot, buttonVariants } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";
import { contactEmail } from "@/lib/site";

/**
 * Every feature goes through the login page, which sends a logged-in visitor straight on
 * to the page and asks everyone else to log in first. This keeps the marketing pages static.
 */
const into = (path: string) => `/login?next=${encodeURIComponent(path)}`;

const FEATURES = [
  { label: "Today dashboard", href: "/dashboard", icon: House },
  { label: "Workout plans", href: "/workouts", icon: Dumbbell },
  { label: "Training splits", href: "/programs", icon: ListChecks },
  { label: "Mess meal planner", href: "/nutrition", icon: Utensils },
  { label: "AI coach", href: "/ai-coach", icon: MessageCircle },
  { label: "Voice rest timer", href: "/timer", icon: Timer },
  { label: "Recovery check", href: "/recovery", icon: HeartPulse },
  { label: "Progress", href: "/progress", icon: ChartNoAxesColumn },
  { label: "Reminders", href: "/reminders", icon: Bell },
];

const link = "inline-flex min-h-11 items-center underline-offset-4 hover:text-ink hover:underline";
const heading = "mb-2 text-sm font-semibold tracking-wide text-ink uppercase";

export function Footer() {
  return (
    <footer className="mx-auto mt-auto w-full max-w-[1240px] px-3 pt-16 pb-4 sm:px-5 sm:pb-5">
      <div className="rounded-[26px] bg-card p-6 text-[15px] text-muted sm:rounded-[32px] sm:p-10">
        <div className="grid gap-10 bento:grid-cols-[1.2fr_2fr_0.8fr_0.8fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-[32ch]">
              A free AI fitness coach for hostel, PG and shared-flat life. No paywall, no ads.
            </p>
            <Link href="/register" className={buttonVariants({ className: "mt-6 pr-2" })}>
              Build my free plan <ArrowDot />
            </Link>
          </div>

          <nav aria-labelledby="footer-features">
            <h2 id="footer-features" className={heading}>Features</h2>
            <ul className="grid gap-x-6 sm:grid-cols-2">
              {FEATURES.map(({ label, href, icon: Icon }) => (
                <li key={href}>
                  <Link href={into(href)} className={`${link} gap-2.5`}>
                    <Icon aria-hidden strokeWidth={1.8} className="size-4 shrink-0 text-olive" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-explore">
            <h2 id="footer-explore" className={heading}>Explore</h2>
            <ul>
              <li><Link href="/#how" className={link}>How it works</Link></li>
              <li><Link href="/#faq" className={link}>FAQ</Link></li>
              <li><Link href="/about" className={link}>About</Link></li>
              <li><Link href={into("/dashboard")} className={link}>Log in</Link></li>
            </ul>
          </nav>

          <nav aria-labelledby="footer-legal">
            <h2 id="footer-legal" className={heading}>Legal</h2>
            <ul>
              <li><Link href="/privacy" className={link}>Privacy</Link></li>
              <li><Link href="/terms" className={link}>Terms</Link></li>
              {contactEmail && (
                <li><a href={`mailto:${contactEmail}`} className={link}>Contact</a></li>
              )}
            </ul>
          </nav>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6 text-sm">
          <p>© {new Date().getFullYear()} FitFusion</p>
          <p className="pill pill-lime">Free forever</p>
        </div>
      </div>
    </footer>
  );
}
