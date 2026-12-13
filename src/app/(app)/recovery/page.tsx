import type { Metadata } from "next";
import { PageHeader } from "@/components/app/PageHeader";
import { RecoveryCheckIn } from "@/components/recovery/RecoveryCheckIn";
import { getAuthUser } from "@/lib/auth";
import { formatDay, istDay } from "@/lib/dates";
import { VERDICTS, recoveryVerdict } from "@/lib/recovery";
import { recoveryService } from "@/services/recovery.service";

export const metadata: Metadata = { title: "Recovery check-in" };

export default async function RecoveryPage() {
  const user = await getAuthUser();
  if (!user) return null;
  const history = await recoveryService.getRecoveryHistory(user.id);

  // Keep the last check-in of each day.
  const byDay = new Map<string, (typeof history)[number]>();
  for (const entry of history) {
    const kept = byDay.get(entry.date);
    if (!kept || entry.createdAt > kept.createdAt) byDay.set(entry.date, entry);
  }
  const today = byDay.get(istDay());
  const recent = [...byDay.values()].slice(0, 7);

  return (
    <div className="mx-auto max-w-4xl">
      <PageHeader title="How do you feel?" text="Four taps. Then I tell you how hard to train." />
      <RecoveryCheckIn todaysVerdict={today ? recoveryVerdict(today) : null} />
      {recent.length > 0 && (
        <section className="mt-12">
          <h2 className="text-2xl">Last check-ins</h2>
          <ul className="mt-5 divide-y divide-line rounded-card bg-card px-6">
            {recent.map((entry) => (
              <li key={entry.id} className="flex items-center justify-between gap-4 py-3.5">
                <span className="num text-sm">
                  {formatDay(entry.date, { weekday: "short", day: "numeric", month: "short" })}
                </span>
                <span className="font-semibold">{VERDICTS[recoveryVerdict(entry)].title}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
