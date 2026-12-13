import type { Metadata } from "next";
import { PageHeader } from "@/components/app/PageHeader";
import { MealsScreen } from "@/components/meals/MealsScreen";
import { getAuthUser } from "@/lib/auth";
import { istHour } from "@/lib/dates";
import { slotForHour, toDietPlan } from "@/lib/meals";
import { dietService } from "@/services/diet.service";
import { todayService } from "@/services/today.service";

export const metadata: Metadata = { title: "Meals" };

export default async function MealsPage() {
  const user = await getAuthUser();
  if (!user) return null;
  const [today, diets] = await Promise.all([
    todayService.getToday(user.id),
    dietService.getDiets(user.id),
  ]);

  return (
    <>
      <PageHeader
        title="Mess meal builder"
        text="Add what the mess served. I'll count the protein and find the cheapest way to fill the gap."
      />
      <MealsScreen
        mealLog={today.mealLog}
        slot={slotForHour(istHour())}
        target={today.proteinTarget}
        addOnSpend={today.addOnSpend}
        plan={toDietPlan(diets)}
      />
    </>
  );
}
