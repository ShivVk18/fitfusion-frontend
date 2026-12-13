"use client";

import { useId, useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { useBudget } from "@/hooks/useBudget";
import { EXERCISES_LIBRARY } from "@/lib/exercises-library";
import { searchDishes } from "@/lib/food";
import { cn } from "@/lib/utils";

/** Finds exercises and mess dishes, then opens the page where you can use them. */
export function QuickSearch({ className }: { className?: string }) {
  const router = useRouter();
  const diet = useBudget(0).preference ?? "nonveg";
  const listId = useId();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const q = query.trim().toLowerCase();

  const results = q
    ? [
        ...EXERCISES_LIBRARY.filter((e) => e.name.toLowerCase().includes(q))
          .slice(0, 4)
          .map((e) => ({ id: e.id, name: e.name, kind: "Exercise", href: `/workouts?q=${encodeURIComponent(e.name)}` })),
        ...searchDishes(q, diet, 4).map((d) => ({
          id: d.id,
          name: d.name,
          kind: `Meal, ${d.protein} g protein`,
          href: `/nutrition?q=${encodeURIComponent(d.name)}`,
        })),
      ]
    : [];

  return (
    <div
      className={cn("relative", className)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setQuery("")}
    >
      <Search aria-hidden className="pointer-events-none absolute top-1/2 left-5 size-5 -translate-y-1/2 text-muted" />
      <input
        role="combobox"
        aria-label="Search exercises and meals"
        aria-expanded={q.length > 0}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={results[active] ? `${listId}-${active}` : undefined}
        autoComplete="off"
        placeholder="Search exercises, meals…"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setActive(0);
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            const step = e.key === "ArrowDown" ? 1 : -1;
            setActive((i) => (i + step + results.length) % Math.max(1, results.length));
          } else if (e.key === "Enter" && results[active]) {
            router.push(results[active].href);
          } else if (e.key === "Escape") {
            setQuery("");
          }
        }}
        className="h-[52px] w-full rounded-full bg-card pr-5 pl-13 text-base placeholder:text-muted"
      />
      {q && (
        <div className="absolute inset-x-0 top-full z-30 mt-2 overflow-hidden rounded-tile border border-line bg-card shadow-[var(--hover-shadow)]">
          <ul id={listId} role="listbox" aria-label="Results">
            {results.map((result, i) => (
              <li
                key={`${result.kind}-${result.id}`}
                id={`${listId}-${i}`}
                role="option"
                aria-selected={i === active}
                onMouseDown={(e) => e.preventDefault()}
                onMouseEnter={() => setActive(i)}
                onClick={() => router.push(result.href)}
                className={cn("min-h-12 cursor-pointer px-5 py-2.5", i === active && "bg-chip")}
              >
                {result.name}
                <span className="block text-sm text-muted">{result.kind}</span>
              </li>
            ))}
          </ul>
          {results.length === 0 && <p className="p-5 text-muted">Nothing found. Try a shorter word.</p>}
        </div>
      )}
    </div>
  );
}
