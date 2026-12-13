import type { Metadata } from "next";
import { PageHeader } from "@/components/app/PageHeader";
import { MealsScreen } from "@/components/meals/MealsScreen";
import { getAuthUser } from "@/lib/auth";
import { istHour } from "@/lib/dates";
import { slotForHour, toDietPlan } from "@/lib/meals";
import { todayService } from "@/services/today.service";

export const metadata: Metadata = { title: "Meals" };

export default async function MealsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const user = await getAuthUser();
  if (!user) return null;
  const data = await todayService.getMeals(user.id);

  return (
    <>
      <PageHeader
        title="Mess meal builder"
        text="Add what the mess served. I'll count the protein and find the cheapest way to fill the gap."
      />
      <MealsScreen
        // A new search from another page starts this screen again.
        key={q}
        initialQuery={q ?? ""}
        mealLog={data.mealLog}
        slot={slotForHour(istHour())}
        target={data.proteinTarget}
        addOnSpend={data.addOnSpend}
        plan={toDietPlan(data.plan ? [data.plan] : [])}
      />
    </>
  );
}
