"use client";

import React, { useEffect, useState } from "react";
import { toast } from "sonner";
import { Loader2, Plus, Sparkles, Trash2, Utensils } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

interface MealItem {
  name: string;
  time?: string;
  items?: string[];
  calories?: string;
  protein?: string;
}

interface DietRecord {
  id: string;
  calories: string;
  protein: string;
  carbs: string;
  fats: string;
  dietType: string | null;
  goal: string | null;
  meals: MealItem[] | null;
  date: string | null;
}

export default function NutritionPage() {
  const [diets, setDiets] = useState<DietRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [saving, setSaving] = useState(false);

  const [prefs, setPrefs] = useState({
    dietType: "Vegetarian",
    cuisine: "Indian / Regional",
    wheyScoops: "1 Scoop (25g Protein)",
    livingSetup: "1BHK / Apartment (Self-Cooking)",
  });

  const [manual, setManual] = useState({
    calories: "2200",
    protein: "150g",
    carbs: "240g",
    fats: "70g",
    dietType: "Balanced",
  });

  async function fetchDiets() {
    setLoading(true);
    try {
      const res = await fetch("/api/v1/diet");
      const json = await res.json();
      if (json.success) setDiets(json.data || []);
    } catch {
      toast.error("Failed to load nutrition logs");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchDiets();
  }, []);

  async function handleGenerateAiDiet() {
    setGenerating(true);
    try {
      const aiRes = await fetch("/api/v1/ai/diet-plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(prefs),
      });
      const aiJson = await aiRes.json();
      if (!aiRes.ok || !aiJson.success) {
        toast.error(aiJson.message || "Failed to generate meal plan");
        return;
      }

      const saveRes = await fetch("/api/v1/diet", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(aiJson.data),
      });
      if (saveRes.ok) {
        toast.success("AI meal plan generated and saved");
        await fetchDiets();
      }
    } catch {
      toast.error("Error generating AI nutrition plan");
    } finally {
      setGenerating(false);
    }
  }

  async function handleSaveManual(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/v1/diet", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(manual),
      });
      const json = await res.json();
      if (res.ok && json.success) {
        toast.success("Nutrition targets logged");
        await fetchDiets();
      } else {
        toast.error(json.message || "Could not log nutrition");
      }
    } catch {
      toast.error("Failed to save entry");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    try {
      const res = await fetch(`/api/v1/diet/${id}`, { method: "DELETE" });
      if (res.ok) {
        setDiets((prev) => prev.filter((d) => d.id !== id));
        toast.success("Nutrition entry removed");
      }
    } catch {
      toast.error("Failed to delete entry");
    }
  }

  const latest = diets[0];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-semibold tracking-tight text-[#171717]">
          Nutrition
        </h1>
        <p className="mt-1 text-sm text-[#555555]">
          Daily calorie targets, macronutrients, and practical meal plans.
        </p>
      </div>

      {/* Macro Summary */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          { label: "Daily Calories", value: latest?.calories ? `${latest.calories} kcal` : "—" },
          { label: "Protein", value: latest?.protein || "—" },
          { label: "Carbohydrates", value: latest?.carbs || "—" },
          { label: "Fats", value: latest?.fats || "—" },
        ].map((item) => (
          <Card key={item.label}>
            <CardContent className="p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#858585]">
                {item.label}
              </p>
              <p className="mt-1.5 font-heading text-2xl font-semibold tabular-nums text-[#171717]">
                {item.value}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Two-Column Controls: AI Plan Generator + Manual Log */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Generate AI Meal Plan</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label>Dietary Type</Label>
                <Select
                  value={prefs.dietType}
                  onChange={(e) => setPrefs((p) => ({ ...p, dietType: e.target.value }))}
                >
                  <option value="Vegetarian">Vegetarian</option>
                  <option value="Non-Vegetarian">Non-Vegetarian</option>
                  <option value="Eggetarian">Eggetarian</option>
                  <option value="Vegan">Vegan</option>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>Cuisine</Label>
                <Input
                  value={prefs.cuisine}
                  onChange={(e) => setPrefs((p) => ({ ...p, cuisine: e.target.value }))}
                />
              </div>
              <div className="space-y-1.5">
                <Label>Whey Protein</Label>
                <Select
                  value={prefs.wheyScoops}
                  onChange={(e) => setPrefs((p) => ({ ...p, wheyScoops: e.target.value }))}
                >
                  <option value="No Whey (Whole Foods Only)">No Whey (Whole Foods)</option>
                  <option value="1 Scoop (25g Protein)">1 Scoop (25g)</option>
                  <option value="2 Scoops (50g Protein)">2 Scoops (50g)</option>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>Cooking Setup</Label>
                <Select
                  value={prefs.livingSetup}
                  onChange={(e) => setPrefs((p) => ({ ...p, livingSetup: e.target.value }))}
                >
                  <option value="1BHK / Apartment (Self-Cooking)">Self-Cooking</option>
                  <option value="Home Cooked">Home Cooked</option>
                  <option value="PG Hostel No Gas">PG / Hostel (No Gas)</option>
                </Select>
              </div>
            </div>
            <Button onClick={handleGenerateAiDiet} disabled={generating} className="w-full">
              {generating ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Sparkles className="h-4 w-4 text-[#C9F45B]" />
              )}
              {generating ? "Generating Meal Plan..." : "Generate Personalized Meal Plan"}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Log Daily Macros</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSaveManual} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label>Calories</Label>
                  <Input
                    value={manual.calories}
                    onChange={(e) => setManual((m) => ({ ...m, calories: e.target.value }))}
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Protein</Label>
                  <Input
                    value={manual.protein}
                    onChange={(e) => setManual((m) => ({ ...m, protein: e.target.value }))}
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Carbs</Label>
                  <Input
                    value={manual.carbs}
                    onChange={(e) => setManual((m) => ({ ...m, carbs: e.target.value }))}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Fats</Label>
                  <Input
                    value={manual.fats}
                    onChange={(e) => setManual((m) => ({ ...m, fats: e.target.value }))}
                  />
                </div>
              </div>
              <Button type="submit" variant="outline" className="w-full" disabled={saving}>
                <Plus className="h-4 w-4" />
                {saving ? "Saving..." : "Save Nutrition Entry"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>

      {/* Meal Breakdown & History */}
      <div className="space-y-3">
        <h2 className="text-[11px] font-semibold uppercase tracking-wider text-[#858585]">
          Saved Meal Plans & Logs
        </h2>

        {loading ? (
          <Skeleton className="h-36" />
        ) : diets.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center py-10 text-center">
              <Utensils className="h-7 w-7 text-[#858585]" strokeWidth={1.5} />
              <p className="mt-3 text-sm font-medium text-[#171717]">
                No nutrition logs yet
              </p>
              <p className="mt-1 text-xs text-[#555555]">
                Generate an AI meal plan or log your daily macros above.
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {diets.map((diet) => (
              <Card key={diet.id}>
                <CardHeader className="flex flex-row items-center justify-between pb-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="secondary">{diet.dietType || "Balanced"}</Badge>
                    <span className="text-xs text-[#858585]">{diet.date || "Recent"}</span>
                    <span className="text-xs font-medium tabular-nums text-[#171717]">
                      {diet.calories} kcal · P {diet.protein} · C {diet.carbs} · F {diet.fats}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDelete(diet.id)}
                    className="rounded-md p-1.5 text-[#858585] hover:bg-[#F5F5F3] hover:text-[#E45C5C] cursor-pointer"
                    aria-label="Delete diet entry"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </CardHeader>
                {Array.isArray(diet.meals) && diet.meals.length > 0 && (
                  <CardContent className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {diet.meals.map((meal, idx) => (
                      <div
                        key={idx}
                        className="rounded-lg border border-[#E8E8E5] bg-[#F5F5F3]/50 p-3.5"
                      >
                        <div className="flex items-center justify-between">
                          <p className="text-xs font-semibold text-[#171717]">
                            {meal.name}
                          </p>
                          {meal.time && (
                            <span className="text-[11px] text-[#858585]">{meal.time}</span>
                          )}
                        </div>
                        {Array.isArray(meal.items) && (
                          <ul className="mt-2 space-y-1 text-xs text-[#555555]">
                            {meal.items.map((item, j) => (
                              <li key={j}>• {item}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </CardContent>
                )}
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
