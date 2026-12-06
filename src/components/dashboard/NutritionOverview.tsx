import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { MacroProgress } from "./MacroProgress";
import { NutritionRadialChart } from "./NutritionRadialChart";

interface NutritionOverviewProps {
  calories: string | null;
  protein: string | null;
  carbs: string | null;
  fats: string | null;
  latestDate: string | null;
}

export function NutritionOverview({
  calories,
  protein,
  carbs,
  fats,
  latestDate,
}: NutritionOverviewProps) {
  const hasNutrition = Boolean(calories);
  const targetKcal = parseInt(calories || "0", 10) || 0;
  const proteinNum = parseInt(protein || "0", 10) || 0;
  const carbsNum = parseInt(carbs || "0", 10) || 0;
  const fatsNum = parseInt(fats || "0", 10) || 0;

  const macroKcal = proteinNum * 4 + carbsNum * 4 + fatsNum * 9;
  const proteinPct = macroKcal > 0 ? Math.round(((proteinNum * 4) / macroKcal) * 100) : 0;
  const carbsPct = macroKcal > 0 ? Math.round(((carbsNum * 4) / macroKcal) * 100) : 0;
  const fatsPct = macroKcal > 0 ? Math.round(((fatsNum * 9) / macroKcal) * 100) : 0;

  return (
    <Link
      href="/nutrition"
      className="flex flex-col justify-between rounded-2xl border border-[#E8E9E3] bg-white p-5 transition-colors hover:border-[#191A18]/25"
    >
      <div>
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#777A73]">
            Nutrition Overview
          </span>
          <ArrowUpRight className="h-4 w-4 text-[#777A73]" />
        </div>

        {hasNutrition ? (
          <div className="mt-4 flex flex-col items-center gap-5 sm:flex-row">
            <NutritionRadialChart
              proteinGrams={proteinNum}
              carbsGrams={carbsNum}
              fatsGrams={fatsNum}
              calories={targetKcal}
            />

            <div className="w-full flex-1 space-y-3">
              <MacroProgress
                label="Protein"
                valueLabel={`${protein || "0g"} · ${proteinPct}%`}
                percentage={proteinPct}
                barColor="bg-[#191A18]"
              />
              <MacroProgress
                label="Carbohydrates"
                valueLabel={`${carbs || "0g"} · ${carbsPct}%`}
                percentage={carbsPct}
                barColor="bg-[#D5F36A]"
              />
              <MacroProgress
                label="Fats"
                valueLabel={`${fats || "0g"} · ${fatsPct}%`}
                percentage={fatsPct}
                barColor="bg-[#A3A79E]"
              />
            </div>
          </div>
        ) : (
          <div className="my-8 rounded-xl border border-dashed border-[#E8E9E3] p-5 text-center">
            <p className="text-xs font-medium text-[#191A18]">
              No nutrition plan logged yet
            </p>
            <p className="mt-1 text-[11px] text-[#777A73]">
              Click to set your daily calories and macro targets.
            </p>
          </div>
        )}
      </div>

      <p className="mt-4 border-t border-[#E8E9E3] pt-3 text-[11px] text-[#777A73]">
        {latestDate ? `Active plan (${latestDate}) · ` : ""}Click to manage meals
      </p>
    </Link>
  );
}
