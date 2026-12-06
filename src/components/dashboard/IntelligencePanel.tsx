import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export interface IntelligenceInsight {
  message: string;
  actionLabel: string;
  href: string;
}

export function IntelligencePanel({
  insights,
}: {
  insights: IntelligenceInsight[];
}) {
  return (
    <section className="rounded-2xl bg-[#171916] p-5 text-white">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-[#C8EF55]" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C8EF55]">
            FitFusion Intelligence
          </span>
        </div>
        <span className="text-[11px] text-[#9B9D96]">Derived from logs</span>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
        {insights.map((item, idx) => (
          <div
            key={idx}
            className="flex flex-col justify-between rounded-xl border border-white/10 bg-white/5 p-4"
          >
            <p className="text-xs leading-relaxed text-[#E8E9E3]">
              {item.message}
            </p>
            <Link
              href={item.href}
              className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-[#C8EF55] hover:underline"
            >
              {item.actionLabel}
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
