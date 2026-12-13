import { cn } from "@/lib/utils";

/** Four weeks of days as square cells, volt where the user trained. */
export function StreakGrid({ days }: { days: Array<{ date: string; trained: boolean }> }) {
  const trained = days.filter((d) => d.trained).length;
  return (
    <div
      role="img"
      aria-label={`Trained on ${trained} of the last ${days.length} days`}
      className="grid grid-cols-7 gap-1.5"
    >
      {days.map((day) => (
        <span
          key={day.date}
          className={cn(
            "aspect-square rounded-[5px] border-2",
            day.trained ? "border-[#111] bg-volt" : "border-edge"
          )}
        />
      ))}
    </div>
  );
}
