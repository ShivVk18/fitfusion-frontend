"use client";

import { useMemo } from "react";
import { istDay } from "@/lib/dates";
import { cheapestAddOn, type FoodPreference, type PriceOverrides } from "@/lib/food";
import { servingsEaten, type LoggedMeal } from "@/lib/meals";
import { useLocalStore } from "@/lib/local-store";

export interface Expense {
  id: string;
  date: string;
  label: string;
  amount: number;
}

interface BudgetStore {
  monthlyLimit: number | null;
  prices: PriceOverrides;
  /** null until the user tells us: search shows everything, suggestions stay veg. */
  preference: FoodPreference | null;
  expenses: Expense[];
}

const EMPTY: BudgetStore = { monthlyLimit: null, prices: {}, preference: null, expenses: [] };

/** The user's food money. `addOnSpend` is what logged add-ons cost this month. */
export function useBudget(addOnSpend: number) {
  const [store, setStore] = useLocalStore<BudgetStore>("budget", EMPTY);

  return useMemo(() => {
    const today = istDay();
    const month = today.slice(0, 7);
    const expenses = store.expenses.filter((e) => e.date.startsWith(month));
    const spent = Math.round(addOnSpend + expenses.reduce((sum, e) => sum + e.amount, 0));
    const left = store.monthlyLimit === null ? Infinity : Math.max(0, store.monthlyLimit - spent);
    const [year, monthNumber] = month.split("-").map(Number);
    const daysInMonth = new Date(Date.UTC(year, monthNumber, 0)).getUTCDate();
    const perDay = left / (daysInMonth - Number(today.slice(8)) + 1);

    return {
      ...store,
      expenses,
      spent,
      left,
      /** Rupees that can go on food today without breaking the month. */
      perDay,
      /** Sent to the coach so answers fit the user's money. */
      forCoach: store.monthlyLimit ? { monthlyLimit: store.monthlyLimit, spent } : undefined,
      suggest: (gap: number, meals: LoggedMeal[]) =>
        cheapestAddOn(gap, {
          prices: store.prices,
          preference: store.preference ?? "veg",
          maxCost: perDay,
          eaten: servingsEaten(meals),
        }),
      update: (next: Partial<BudgetStore>) => setStore({ ...store, ...next }),
      addExpense: (label: string, amount: number) =>
        setStore({
          ...store,
          expenses: [...store.expenses, { id: crypto.randomUUID(), date: today, label, amount }],
        }),
      removeExpense: (id: string) =>
        setStore({ ...store, expenses: store.expenses.filter((e) => e.id !== id) }),
    };
  }, [addOnSpend, setStore, store]);
}

export type Budget = ReturnType<typeof useBudget>;
