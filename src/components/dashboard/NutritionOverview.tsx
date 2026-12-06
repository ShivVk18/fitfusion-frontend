import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { MacroProgress } from "./MacroProgress";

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
      className="flex flex-col justify-between rounded-2xl border border-[#E8E9E3] bg-white p-5 transition-colors hover:border-[#171916]/25"
    >
      <div>
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#777A73]">
            Daily Nutrition
          </span>
          <ArrowUpRight className="h-4 w-4 text-[#777A73]" />
        </div>

        {hasNutrition ? (
          <>
            <div className="mt-3 flex items-baseline justify-between">
              <div>
                <p className="font-heading text-2xl font-semibold tabular-nums text-[#171916]">
                  {targetKcal.toLocaleString()}{" "}
                  <span className="text-xs font-normal text-[#777A73]">
                    kcal target
                  </span>
                </p>
                <p className="mt-0.5 text-[11px] text-[#777A73]">
                  {latestDate ? `Plan from ${latestDate}` : "Active daily target"}
                </p>
              </div>
            </div>

            {/* Segmented Macro Ratio Bar */}
            {macroKcal > 0 && (
              <div className="mt-4 flex h-2 w-full overflow-hidden rounded-full bg-[#F0F1EC]">
                <div
                  className="bg-[#171916]"
                  style={{ width: `${proteinPct}%` }}
                  title={`Protein ${proteinPct}%`}
                />
                <div
                  className="bg-[#C8EF55]"
                  style={{ width: `${carbsPct}%` }}
                  title={`Carbs ${carbsPct}%`}
                />
                <div
                  className="bg-[#9CA096]"
                  style={{ width: `${fatsPct}%` }}
                  title={`Fats ${fatsPct}%`}
                />
              </div>
            )}

            <div className="mt-5 space-y-3">
              <MacroProgress
                label="Protein"
                valueLabel={`${protein || "0g"} (${proteinPct}%)`}
                percentage={proteinPct}
                barColor="bg-[#171916]"
              />
              <MacroProgress
                label="Carbohydrates"
                valueLabel={`${carbs || "0g"} (${carbsPct}%)`}
                percentage={carbsPct}
                barColor="bg-[#C8EF55]"
              />
              <MacroProgress
                label="Fats"
                valueLabel={`${fats || "0g"} (${fatsPct}%)`}
                percentage={fatsPct}
                barColor="bg-[#9CA096]"
              />
            </div>
          </>
        ) : (
          <div className="my-8 rounded-xl border border-dashed border-[#E8E9E3] p-5 text-center">
            <p className="text-xs font-medium text-[#171916]">
              No nutrition plan logged yet
            </p>
            <p className="mt-1 text-[11px] text-[#777A73]">
              Click to set your daily calories and macro targets.
            </p>
          </div>
        )}
      </div>

      <p className="mt-4 border-t border-[#E8E9E3] pt-3 text-[11px] text-[#777A73]">
        Click to log meals or generate an AI meal plan
      </p>
    </Link>
  );
}
