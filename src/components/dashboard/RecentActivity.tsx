import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

interface RecentLog {
  id: string;
  date: string;
  duration: string | null;
  notes: string | null;
  exercises: Array<{ id: string; name: string }>;
}

export function RecentActivity({ logs }: { logs: RecentLog[] }) {
  return (
    <section className="rounded-2xl border border-[#E8E9E4] bg-white p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#858780]">
            Recent Activity
          </p>
          <h2 className="mt-1 font-heading text-base font-semibold text-[#171916]">
            Training Timeline
          </h2>
        </div>
        <Link
          href="/workouts"
          className="inline-flex items-center gap-1 text-xs font-medium text-[#858780] hover:text-[#171916]"
        >
          All logs
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {logs.length === 0 ? (
        <div className="mt-4 rounded-xl border border-dashed border-[#E8E9E4] p-6 text-center text-xs text-[#858780]">
          No completed sessions recorded yet. Start a workout to begin your
          training timeline.
        </div>
      ) : (
        <div className="mt-4 divide-y divide-[#E8E9E4]">
          {logs.map((log) => (
            <div
              key={log.id}
              className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0"
            >
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#35B879]" />
                <div>
                  <p className="text-xs font-medium text-[#171916]">
                    Workout completed · {log.date}
                  </p>
                  <p className="text-[11px] text-[#858780]">
                    {log.exercises.length} exercise
                    {log.exercises.length !== 1 ? "s" : ""}
                    {log.notes ? ` · ${log.notes}` : ""}
                  </p>
                </div>
              </div>
              <span className="shrink-0 text-xs font-medium tabular-nums text-[#858780]">
                {log.duration || "45 mins"}
              </span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
