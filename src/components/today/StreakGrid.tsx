import { cn } from "@/lib/utils";

/** Four weeks of days as square cells, olive where the user trained. */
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
            "aspect-square rounded-[8px]",
            day.trained ? "bg-olive" : "bg-line"
          )}
        />
      ))}
    </div>
  );
}
