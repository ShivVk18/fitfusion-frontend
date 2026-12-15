import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * A black rounded square holding a sky-blue progress ring that is three-quarters done,
 * with a lime dot in the gap: the last rep that closes it. Same drawing as src/lib/logo-svg.ts.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 512 512"
      className={cn("size-10 shrink-0 rounded-[13px] border border-[var(--black-edge)]", className)}
    >
      <rect width="512" height="512" rx="160" fill="#0F1720" />
      <circle
        cx="256"
        cy="256"
        r="140"
        fill="none"
        stroke="#A9D8F0"
        strokeWidth="50"
        strokeLinecap="round"
        strokeDasharray="660 880"
        transform="rotate(-90 256 256)"
      />
      <circle cx="157" cy="157" r="44" fill="#D9F36B" />
    </svg>
  );
}

export function Logo({ href = "/", className }: { href?: string; className?: string }) {
  return (
    <Link href={href} className={cn("inline-flex min-h-11 items-center gap-2.5", className)}>
      <LogoMark />
      <span className="text-xl tracking-[-0.03em]">
        <span className="font-light">fit</span>
        <span className="font-semibold">fusion</span>
      </span>
    </Link>
  );
}
