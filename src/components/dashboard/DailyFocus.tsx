import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function DailyFocus({
  title,
  reason,
  actionLabel,
  href,
}: {
  title: string;
  reason: string;
  actionLabel: string;
  href: string;
}) {
  return (
    <section className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E8E9E3] bg-white p-5 sm:flex-row sm:items-center">
      <div className="space-y-1">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#777A73]">
          One thing to focus on today
        </p>
        <h2 className="font-heading text-lg font-semibold text-[#191A18]">
          {title}
        </h2>
        <p className="text-xs text-[#777A73]">{reason}</p>
      </div>
      <Link
        href={href}
        className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#D5F36A] px-4 py-2.5 text-xs font-semibold text-[#191A18] transition-colors hover:bg-[#C5E653]"
      >
        <span>{actionLabel}</span>
        <ArrowRight className="h-3.5 w-3.5" />
      </Link>
    </section>
  );
}
