import type { Dish } from "./food";

/**
 * What the user ate is saved through the existing diet API, as one record per
 * day with this diet type. Every other diet type is a target or a plan.
 */
export const MESS_LOG = "Mess log";

export const MEAL_SLOTS = ["Breakfast", "Lunch", "Snacks", "Dinner"] as const;
export type MealSlot = (typeof MEAL_SLOTS)[number];

export interface PlateItem {
  id: string;
  name: string;
  portion: string;
  qty: number;
  /** Totals for all `qty` portions. */
  protein: number;
  calories: number;
  carbs: number;
  fats: number;
  /** Rupees. Mess food is already paid for, so this is only set on add-ons. */
  cost: number;
}

export interface LoggedMeal {
  name: MealSlot;
  items: PlateItem[];
}

export interface MealLog {
  id: string;
  date: string;
  meals: LoggedMeal[];
}

type Portion = Pick<Dish, "id" | "name" | "protein" | "calories" | "carbs" | "fats">;

const round = (n: number) => Math.round(n * 10) / 10;

export function toPlateItem(food: Portion, portion: string, qty = 1, price = 0): PlateItem {
  return {
    id: food.id,
    name: food.name,
    portion,
    qty,
    protein: round(food.protein * qty),
    calories: round(food.calories * qty),
    carbs: round(food.carbs * qty),
    fats: round(food.fats * qty),
    cost: round(price * qty),
  };
}

export function plateTotals(meals: LoggedMeal[]) {
  const totals = { protein: 0, calories: 0, carbs: 0, fats: 0, cost: 0 };
  for (const item of meals.flatMap((m) => m.items)) {
    totals.protein += item.protein;
    totals.calories += item.calories;
    totals.carbs += item.carbs;
    totals.fats += item.fats;
    totals.cost += item.cost;
  }
  return {
    protein: Math.round(totals.protein),
    calories: Math.round(totals.calories),
    carbs: Math.round(totals.carbs),
    fats: Math.round(totals.fats),
    cost: Math.round(totals.cost),
  };
}

/** How many portions of each food are on today's plates, by id. */
export function servingsEaten(meals: LoggedMeal[]) {
  const counts: Record<string, number> = {};
  for (const item of meals.flatMap((m) => m.items)) {
    counts[item.id] = (counts[item.id] ?? 0) + item.qty;
  }
  return counts;
}

/** Adds to a meal, merging with the same item if it is already on the plate. */
export function addToMeals(meals: LoggedMeal[], slot: MealSlot, item: PlateItem): LoggedMeal[] {
  const others = meals.filter((m) => m.name !== slot);
  const items = [...(meals.find((m) => m.name === slot)?.items ?? [])];
  const at = items.findIndex((i) => i.id === item.id && i.portion === item.portion);
  if (at >= 0) {
    const old = items[at];
    items[at] = {
      ...old,
      qty: old.qty + item.qty,
      protein: round(old.protein + item.protein),
      calories: round(old.calories + item.calories),
      carbs: round(old.carbs + item.carbs),
      fats: round(old.fats + item.fats),
      cost: round(old.cost + item.cost),
    };
  } else {
    items.push(item);
  }
  return [...others, { name: slot, items }];
}

export function removeFromMeals(meals: LoggedMeal[], slot: MealSlot, index: number): LoggedMeal[] {
  return meals
    .map((m) => (m.name === slot ? { ...m, items: m.items.filter((_, i) => i !== index) } : m))
    .filter((m) => m.items.length > 0);
}

/** Reads the JSON column, ignoring anything that is not in the shape above. */
export function parseMeals(value: unknown): LoggedMeal[] {
  if (!Array.isArray(value)) return [];
  return (value as LoggedMeal[]).filter(
    (m) => MEAL_SLOTS.includes(m?.name) && Array.isArray(m.items)
  );
}

export function slotForHour(hour: number): MealSlot {
  if (hour >= 4 && hour < 11) return "Breakfast";
  if (hour >= 11 && hour < 16) return "Lunch";
  if (hour >= 16 && hour < 19) return "Snacks";
  return "Dinner";
}

/** Grams a day: the user's own target, or 1.6 g per kilo of body weight. */
export function proteinTarget(saved?: string | null, weightKg?: string | null) {
  const own = parseInt(saved ?? "", 10);
  if (own > 0) return own;
  const weight = parseFloat(weightKg ?? "");
  return weight > 0 ? Math.round((weight * 1.6) / 5) * 5 : null;
}

export interface DietPlan {
  id: string;
  calories: string;
  protein: string;
  meals: Array<{ name: string; time?: string; items: string[]; protein?: string }>;
}

/** Picks the newest record that is a plan, and drops anything odd in its JSON. */
export function toDietPlan(
  records: Array<{ id: string; calories: string; protein: string; dietType: string | null; meals: unknown }>
): DietPlan | null {
  const record = records.find((r) => r.dietType !== MESS_LOG);
  if (!record) return null;
  const meals = Array.isArray(record.meals) ? (record.meals as DietPlan["meals"]) : [];
  return {
    id: record.id,
    calories: record.calories,
    protein: record.protein,
    meals: meals
      .filter((m) => m && typeof m.name === "string")
      .map((m) => ({ ...m, items: (m.items ?? []).filter((i) => typeof i === "string") })),
  };
}
