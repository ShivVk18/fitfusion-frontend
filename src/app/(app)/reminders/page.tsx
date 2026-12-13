import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { PageHeader } from "@/components/app/PageHeader";
import { Card } from "@/components/ui/card";
import { getAuthUser } from "@/lib/auth";
import { daysBetween } from "@/lib/dates";
import { dayTitle } from "@/lib/splits";
import { todayService, type TodayData } from "@/services/today.service";

export const metadata: Metadata = { title: "Reminders" };

/** What is still open today, worked out from the user's own logs. */
function openThings(data: TodayData) {
  const list: Array<{ title: string; text: string; href: string }> = [];
  if (!data.verdict) {
    list.push({ title: "Check in", text: "Four taps tell you how hard to train today.", href: "/recovery" });
  }
  if (!data.workout) {
    if (!data.doneToday) list.push({ title: "Pick a split", text: "Then every day is planned for you.", href: "/programs" });
  } else if (!data.doneToday && data.verdict !== "rest") {
    list.push({
      title: dayTitle(data.workout.day.day),
      text: "Today's workout is not done yet.",
      href: `/workouts/active?planId=${data.workout.planId}&dayId=${data.workout.day.id}`,
    });
  }
  const left = data.proteinTarget === null ? 0 : data.proteinTarget - data.eaten.protein;
  if (left > 0) {
    list.push({
      title: `${left} g of protein to go`,
      text: data.mealLog ? "Add your next meal, or see the cheapest way to finish." : "You have not added any food today.",
      href: "/nutrition",
    });
  }
  const daysSince = data.lastWeighIn ? daysBetween(data.lastWeighIn, data.today) : null;
  if (daysSince === null || daysSince >= 7) {
    list.push({
      title: "Step on the scale",
      text: daysSince === null ? "Your first weigh-in starts the chart." : `Your last weigh-in was ${daysSince} days ago.`,
      href: "/progress",
    });
  }
  return list;
}

export default async function RemindersPage() {
  const user = await getAuthUser();
  if (!user) return null;
  const list = openThings(await todayService.getToday(user.id));

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader title="Reminders" text="What is still open today." />
      {list.length === 0 ? (
        <Card tone="sky" className="flex items-center gap-4">
          <Check className="size-7 shrink-0" aria-hidden />
          <p className="text-xl">All done for today. Go rest.</p>
        </Card>
      ) : (
        <ul className="space-y-3">
          {list.map((item) => (
            <li key={item.title}>
              <Link href={item.href} className="card flex items-center justify-between gap-4 p-5 sm:p-6">
                <span>
                  <span className="block text-xl">{item.title}</span>
                  <span className="mt-1 block text-muted">{item.text}</span>
                </span>
                <ArrowRight className="size-5 shrink-0" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
