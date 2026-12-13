import Link from "next/link";
import { cn } from "@/lib/utils";

/** A black rounded square with a lime dot. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "grid size-10 shrink-0 place-items-center rounded-[13px] border border-[var(--black-edge)] bg-night",
        className
      )}
    >
      <span className="size-[34%] rounded-full bg-lime" />
    </span>
  );
}

export function Logo({ href = "/", className }: { href?: string; className?: string }) {
  return (
    <Link href={href} className={cn("inline-flex min-h-11 items-center gap-2.5", className)}>
      <LogoMark />
      <span className="text-xl font-semibold tracking-[-0.03em]">fitfusion</span>
    </Link>
  );
}
