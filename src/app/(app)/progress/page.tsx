import type { Metadata } from "next";
import { PageHeader } from "@/components/app/PageHeader";
import {
  AnalysisSection,
  ShareButton,
  WeightSection,
} from "@/components/progress/ProgressScreen";
import { StreakGrid } from "@/components/today/StreakGrid";
import { Card, CardTitle } from "@/components/ui/card";
import { getAuthUser } from "@/lib/auth";
import { progressService } from "@/services/progress.service";
import { todayService } from "@/services/today.service";
import { workoutIntelligenceService } from "@/services/workout-intelligence.service";

export const metadata: Metadata = { title: "Progress" };

export default async function ProgressPage() {
  const user = await getAuthUser();
  if (!user) return null;
  const [today, records, lifts] = await Promise.all([
    todayService.getToday(user.id),
    progressService.getProgress(user.id),
    workoutIntelligenceService.getIntelligence(user.id),
  ]);
  const weights = records
    .map((r) => ({ date: r.date, weight: parseFloat(r.weight) }))
    .filter((r) => r.weight > 0);
  const weighted = lifts.exercises.filter((e) => e.bestWeight > 0).slice(0, 6);

  return (
    <>
      <PageHeader title="Progress">
        <ShareButton />
      </PageHeader>
      <div className="space-y-5">
        <div className="grid gap-4 bento:grid-cols-[300px_1fr]">
          <Card as="section">
            <h2 className="label-mono font-mono">Streak</h2>
            <p className="my-4 font-display text-6xl leading-none">
              {today.streak} {today.streak === 1 ? "DAY" : "DAYS"}
            </p>
            <StreakGrid days={today.trainedDays} />
            <p className="mt-4 text-sm text-muted">Last 4 weeks. Filled means you trained.</p>
          </Card>
          <Card as="section" tone={today.plateaus.length > 0 ? "volt" : "card"}>
            <CardTitle>{today.plateaus.length > 0 ? "You are stuck here" : "Not stuck anywhere"}</CardTitle>
            {today.plateaus.length === 0 ? (
              <p className="mt-4 max-w-[60ch] text-muted">
                I look at your last 14 days of weigh-ins and lifts. If something
                stops moving, it shows up here with one thing to change. I need
                at least 3 entries over 9 days or more.
              </p>
            ) : (
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {today.plateaus.map((p) => (
                  <li key={p.title} className="tile p-4">
                    <p className="font-extrabold">{p.title}</p>
                    <p className="mt-1 text-sm">{p.detail}</p>
                    <p className="mt-3 font-bold">{p.fix}</p>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>

        <WeightSection weights={weights} />

        <Card as="section">
          <CardTitle>Your lifts</CardTitle>
          {weighted.length === 0 ? (
            <p className="mt-4 text-muted">Add the weight you use during a workout to see your lifts grow.</p>
          ) : (
            <ul className="mt-4 divide-y-2 divide-dashed divide-soft">
              {weighted.map((lift) => (
                <li key={lift.name} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3">
                  <span className="font-bold">{lift.name}</span>
                  <span className="num text-sm">
                    {lift.firstWeight} → {lift.latestWeight} kg, best {lift.bestWeight} kg
                  </span>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <AnalysisSection enabled={weights.length >= 2} />
      </div>
    </>
  );
}
