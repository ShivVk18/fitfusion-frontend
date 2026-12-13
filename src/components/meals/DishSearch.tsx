"use client";

import { useId, useState } from "react";
import { Input } from "@/components/ui/input";
import { Field } from "@/components/ui/label";
import { searchDishes, type Dish, type FoodPreference } from "@/lib/food";
import { cn } from "@/lib/utils";

/** Type a few letters, pick a dish. Works with arrow keys and Enter. */
export function DishSearch({
  preference,
  initialQuery = "",
  onPick,
}: {
  initialQuery?: string;
  preference: FoodPreference;
  onPick: (dish: Dish) => void;
}) {
  const listId = useId();
  const [query, setQuery] = useState(initialQuery);
  const [active, setActive] = useState(0);
  const results = searchDishes(query, preference);
  const open = query.trim().length > 0;

  function pick(dish: Dish) {
    onPick(dish);
    setQuery("");
    setActive(0);
  }

  return (
    <div className="relative">
      <Field label="Add a dish">
        <Input
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={open && results[active] ? `${listId}-${active}` : undefined}
          autoComplete="off"
          placeholder="Rajma, roti, anda..."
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
              e.preventDefault();
              pick(results[active]);
            } else if (e.key === "Escape") {
              setQuery("");
            }
          }}
        />
      </Field>
      {open && (
        <div className="absolute inset-x-0 top-full z-20 mt-2 max-h-80 overflow-y-auto rounded-tile border border-line bg-card shadow-[var(--hover-shadow)]">
          <ul id={listId} role="listbox" aria-label="Dishes">
            {results.map((dish, i) => (
              <li
                key={dish.id}
                id={`${listId}-${i}`}
                role="option"
                aria-selected={i === active}
                // Keeps focus in the box, so the next dish can be typed right away.
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => pick(dish)}
                onMouseEnter={() => setActive(i)}
                className={cn(
                  "flex min-h-12 cursor-pointer items-center justify-between gap-3 px-4 py-2",
                  i === active && "bg-chip"
                )}
              >
                <span>
                  <span className="font-semibold">{dish.name}</span>{" "}
                  <span className="text-sm text-muted">{dish.portion}</span>
                </span>
                <span className="num shrink-0 font-semibold">{dish.protein}g</span>
              </li>
            ))}
          </ul>
          {results.length === 0 && (
            <p className="p-4 text-muted">Not in our list yet. Pick the closest dish for now.</p>
          )}
        </div>
      )}
    </div>
  );
}
