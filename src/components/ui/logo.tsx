import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ href = "/", className }: { href?: string; className?: string }) {
  return (
    <Link
      href={href}
      className={cn("inline-flex min-h-11 items-center gap-2.5", className)}
    >
      <span
        aria-hidden
        className="grid size-9 place-items-center rounded-[10px] border-2 border-[#111] bg-[image:var(--volt-gradient)] font-display text-lg leading-none text-[#111]"
      >
        F
      </span>
      <span className="text-lg font-extrabold">FitFusion</span>
    </Link>
  );
}
