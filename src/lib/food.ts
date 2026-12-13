import dishesJson from "../data/mess-dishes.json" with { type: "json" };
import sourcesJson from "../data/protein-sources.json" with { type: "json" };

/** "veg" food has dairy in it; "vegan" food usually has none. */
export type FoodType = "vegan" | "veg" | "egg" | "fish" | "nonveg";
/** What the user eats. */
export type FoodPreference = "vegan" | "veg" | "egg" | "pesc" | "nonveg";

/** `label` is for buttons, `name` is what the AI is told. */
export const DIETS: ReadonlyArray<{ id: FoodPreference; label: string; name: string }> = [
  { id: "veg", label: "Veg", name: "Vegetarian" },
  { id: "egg", label: "Eggetarian", name: "Eggetarian" },
  { id: "nonveg", label: "Non-veg", name: "Non-Vegetarian" },
  { id: "vegan", label: "Vegan", name: "Vegan" },
  { id: "pesc", label: "Pescatarian", name: "Pescatarian" },
];

export interface Dish {
  id: string;
  name: string;
  aliases: string[];
  type: FoodType;
  portion: string;
  protein: number;
  calories: number;
  carbs: number;
  fats: number;
}

export interface ProteinSource {
  id: string;
  name: string;
  type: FoodType;
  serving: string;
  protein: number;
  calories: number;
  carbs: number;
  fats: number;
  /** Rupees per serving. The user can change this. */
  price: number;
  /** Most servings worth suggesting in one day. */
  maxServings: number;
  note: string;
}

export const DISHES = dishesJson as Dish[];
export const PROTEIN_SOURCES = sourcesJson as ProteinSource[];

export type PriceOverrides = Record<string, number>;

const ALLOWED: Record<FoodPreference, FoodType[]> = {
  vegan: ["vegan"],
  veg: ["vegan", "veg"],
  egg: ["vegan", "veg", "egg"],
  pesc: ["vegan", "veg", "egg", "fish"],
  nonveg: ["vegan", "veg", "egg", "fish", "nonveg"],
};

export function canEat(type: FoodType, preference: FoodPreference) {
  return ALLOWED[preference].includes(type);
}

/** Names that start with the query come first, then any word or alias match. */
export function searchDishes(query: string, preference: FoodPreference, limit = 8): Dish[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const rank = (dish: Dish) => {
    const names = [dish.name, ...dish.aliases].map((n) => n.toLowerCase());
    if (names[0].startsWith(q)) return 0;
    if (names.some((n) => n.startsWith(q))) return 1;
    if (names.some((n) => n.split(" ").some((w) => w.startsWith(q)))) return 2;
    if (names.some((n) => n.includes(q))) return 3;
    return -1;
  };
  return DISHES.filter((d) => canEat(d.type, preference))
    .map((dish) => ({ dish, score: rank(dish) }))
    .filter((r) => r.score >= 0)
    .sort((a, b) => a.score - b.score)
    .slice(0, limit)
    .map((r) => r.dish);
}

export interface RankedSource extends ProteinSource {
  /** Rupees per gram of protein. */
  costPerGram: number;
}

export function rankSources(
  prices: PriceOverrides = {},
  preference: FoodPreference = "nonveg"
): RankedSource[] {
  return PROTEIN_SOURCES.filter((s) => canEat(s.type, preference))
    .map((s) => {
      const price = prices[s.id] ?? s.price;
      return { ...s, price, costPerGram: price / s.protein };
    })
    .sort((a, b) => a.costPerGram - b.costPerGram);
}

export interface AddOn {
  source: RankedSource;
  servings: number;
  protein: number;
  cost: number;
  /** True when this add-on closes the whole protein gap. */
  coversGap: boolean;
}

/**
 * Cheapest single food that closes the protein gap within `maxCost`.
 * If nothing can close it, the one that gets closest for the money.
 */
export function cheapestAddOn(
  gap: number,
  {
    prices = {},
    preference = "nonveg",
    maxCost = Infinity,
    eaten = {},
  }: {
    prices?: PriceOverrides;
    preference?: FoodPreference;
    maxCost?: number;
    /** Servings already had today, by source id. They count towards `maxServings`. */
    eaten?: Record<string, number>;
  } = {}
): AddOn | null {
  if (gap <= 0) return null;
  const options = rankSources(prices, preference)
    .map((source) => {
      const affordable =
        source.price > 0 ? Math.floor(maxCost / source.price) : source.maxServings;
      const servings = Math.min(
        source.maxServings - (eaten[source.id] ?? 0),
        Math.ceil(gap / source.protein),
        affordable
      );
      const protein = servings * source.protein;
      return {
        source,
        servings,
        protein,
        cost: servings * source.price,
        coversGap: protein >= gap,
      };
    })
    .filter((o) => o.servings > 0);
  if (options.length === 0) return null;

  const full = options.filter((o) => o.coversGap);
  if (full.length > 0) return full.reduce((a, b) => (b.cost < a.cost ? b : a));
  return options.reduce((a, b) => (b.protein > a.protein ? b : a));
}
