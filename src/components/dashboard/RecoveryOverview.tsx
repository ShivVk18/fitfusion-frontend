import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface RecoveryOverviewProps {
  latestRecovery: {
    sleepHours: number;
    soreness: number;
    fatigue: number;
    stress: number;
    hydration: number;
    recoveryScore: number;
    date: string;
  } | null;
}

export function RecoveryOverview({ latestRecovery }: RecoveryOverviewProps) {
  return (
    <Link
      href="/recovery"
      className="flex flex-col justify-between rounded-2xl border border-[#E8E9E3] bg-white p-5 transition-colors hover:border-[#171916]/25"
    >
      <div>
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#777A73]">
            Recovery &amp; Readiness
          </span>
          <ArrowUpRight className="h-4 w-4 text-[#777A73]" />
        </div>

        {latestRecovery ? (
          <>
            <div className="mt-3 flex items-baseline justify-between">
              <p className="font-heading text-2xl font-semibold tabular-nums text-[#171916]">
                {latestRecovery.recoveryScore}
                <span className="text-xs font-normal text-[#777A73]">/100</span>
              </p>
              <span className="text-[11px] text-[#777A73]">
                Self-reported · {latestRecovery.date}
              </span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <div className="rounded-lg bg-[#F7F7F3] p-3">
                <p className="text-[11px] text-[#777A73]">Sleep</p>
                <p className="mt-0.5 font-heading text-sm font-semibold tabular-nums text-[#171916]">
                  {latestRecovery.sleepHours} hrs
                </p>
              </div>
              <div className="rounded-lg bg-[#F7F7F3] p-3">
                <p className="text-[11px] text-[#777A73]">Hydration</p>
                <p className="mt-0.5 font-heading text-sm font-semibold tabular-nums text-[#171916]">
                  {latestRecovery.hydration} L
                </p>
              </div>
              <div className="rounded-lg bg-[#F7F7F3] p-3">
                <p className="text-[11px] text-[#777A73]">Soreness</p>
                <p className="mt-0.5 font-heading text-sm font-semibold tabular-nums text-[#171916]">
                  {latestRecovery.soreness} / 10
                </p>
              </div>
              <div className="rounded-lg bg-[#F7F7F3] p-3">
                <p className="text-[11px] text-[#777A73]">Fatigue</p>
                <p className="mt-0.5 font-heading text-sm font-semibold tabular-nums text-[#171916]">
                  {latestRecovery.fatigue} / 10
                </p>
              </div>
            </div>
          </>
        ) : (
          <div className="my-8 rounded-xl border border-dashed border-[#E8E9E3] p-5 text-center">
            <p className="text-xs font-medium text-[#171916]">
              No recovery check-in recorded
            </p>
            <p className="mt-1 text-[11px] text-[#777A73]">
              Log sleep, soreness, and fatigue to compute your readiness score.
            </p>
          </div>
        )}
      </div>

      <p className="mt-4 border-t border-[#E8E9E3] pt-3 text-[11px] text-[#777A73]">
        Manual check-in metrics · Click to update
      </p>
    </Link>
  );
}
