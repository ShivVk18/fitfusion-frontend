import assert from "node:assert/strict";
import { test } from "node:test";
import { DISHES, cheapestAddOn, rankSources, searchDishes } from "./food.ts";
import { daysBetween, istDay, trainingStreak } from "./dates.ts";
import { isHinglish } from "./hinglish.ts";
import { addToMeals, parseMeals, plateTotals, proteinTarget, removeFromMeals, toPlateItem } from "./meals.ts";
import { findPlateaus } from "./plateau.ts";
import { recoveryVerdict } from "./recovery.ts";
import { buildSplits, dayTitle, sessionMinutes } from "./splits.ts";
import { DEFAULT_TIMER, buildPlan, cueAt, planLines, planSeconds, positionAt } from "./timer/plan.ts";

test("dish ids are unique", () => {
  assert.equal(new Set(DISHES.map((d) => d.id)).size, DISHES.length);
});

test("dish search matches aliases and respects what the user eats", () => {
  assert.equal(searchDishes("rajma", "veg")[0].id, "rajma");
  assert.ok(searchDishes("anda", "egg").length > 0);
  assert.equal(searchDishes("anda", "veg").length, 0);
  assert.equal(searchDishes("chicken", "egg").length, 0);
  assert.equal(searchDishes("chicken", "pesc").length, 0);
  assert.ok(searchDishes("fish", "pesc").length > 0);
  assert.ok(searchDishes("rajma", "vegan").length > 0);
  for (const dairy of ["paneer", "curd", "milk", "lassi"]) {
    assert.equal(searchDishes(dairy, "vegan").length, 0);
  }
});

test("sources are ranked by price per gram, using edited prices", () => {
  const costs = rankSources().map((s) => s.costPerGram);
  assert.deepEqual(costs, [...costs].sort((a, b) => a - b));
  assert.equal(rankSources({ whey: 1 })[0].id, "whey");
  assert.deepEqual(rankSources({}, "vegan").map((s) => s.id).sort(), ["chana", "peanuts", "soya"]);
});

test("cheapest add-on closes the gap for the least money", () => {
  const soya = cheapestAddOn(24, { preference: "veg" });
  assert.equal(soya?.source.id, "soya");
  assert.ok(soya?.coversGap);
  const small = cheapestAddOn(5, { preference: "egg" });
  assert.equal(small?.cost, 5);
  assert.notEqual(cheapestAddOn(24, { preference: "veg", eaten: { soya: 2 } })?.source.id, "soya");
  assert.equal(cheapestAddOn(0), null);
  assert.equal(cheapestAddOn(20, { maxCost: 0 }), null);
  assert.equal(cheapestAddOn(500)?.coversGap, false);
  assert.ok((cheapestAddOn(40, { maxCost: 10 })?.cost ?? 99) <= 10);
});

test("days are Indian calendar days", () => {
  const oneAmInIndia = Date.parse("2026-01-09T19:30:00Z");
  assert.equal(istDay(0, oneAmInIndia), "2026-01-10");
  assert.equal(istDay(1, oneAmInIndia), "2026-01-09");
  assert.equal(daysBetween("2026-02-28", "2026-03-01"), 1);
});

test("streak counts back from today or yesterday", () => {
  const today = "2026-01-10";
  assert.equal(trainingStreak(["2026-01-10", "2026-01-09", "2026-01-08", "2026-01-06"], today), 3);
  assert.equal(trainingStreak(["2026-01-09"], today), 1);
  assert.equal(trainingStreak(["2026-01-08"], today), 0);
  assert.equal(trainingStreak([], today), 0);
});

test("recovery verdicts", () => {
  const good = { sleepHours: 8, soreness: 2, stress: 2, fatigue: 2 };
  assert.equal(recoveryVerdict(good), "go");
  assert.equal(recoveryVerdict({ ...good, soreness: 5 }), "go");
  assert.equal(recoveryVerdict({ ...good, sleepHours: 5 }), "easy");
  assert.equal(recoveryVerdict({ sleepHours: 5, soreness: 8, stress: 5, fatigue: 8 }), "rest");
});

test("plateaus need enough data and a goal that cares", () => {
  const today = "2026-01-15";
  const weights = ["2026-01-02", "2026-01-08", "2026-01-15"].map((date) => ({ date, weight: 70 }));
  assert.equal(findPlateaus({ weights, sessions: [], goal: "Fat Loss", today }).length, 1);
  assert.equal(findPlateaus({ weights, sessions: [], goal: "General Fitness", today }).length, 0);
  assert.equal(findPlateaus({ weights: weights.slice(1), sessions: [], goal: "Fat Loss", today }).length, 0);

  const lift = (date: string, weight: string, reps = "8") => ({
    date,
    exercises: [{ name: "Bench", weight, reps }],
  });
  const dates = ["2026-01-02", "2026-01-08", "2026-01-15"];
  const stuck = dates.map((d) => lift(d, "40"));
  assert.equal(findPlateaus({ weights: [], sessions: stuck, today })[0].kind, "lift");
  const moving = [lift(dates[0], "40"), lift(dates[1], "40"), lift(dates[2], "40", "9")];
  assert.equal(findPlateaus({ weights: [], sessions: moving, today }).length, 0);
});

test("splits only use equipment the gym has", () => {
  const bare = buildSplits([]);
  assert.ok(bare.every((s) => s.days.every((d) => d.exercises.every((e) => !/barbell|dumbbell|cable/i.test(e.name)))));
  assert.deepEqual(bare.find((s) => s.id === "5x5")?.missing.length, 3);
  const full = buildSplits(["barbell", "rack", "bench"]).find((s) => s.id === "5x5")!;
  assert.deepEqual(full.missing, []);
  assert.deepEqual(full.days[0].exercises.map((e) => e.name), [
    "Barbell Back Squat",
    "Barbell Bench Press",
    "Bent-Over Barbell Row",
  ]);
});

test("timer walks through a rep workout", () => {
  const plan = buildPlan({ ...DEFAULT_TIMER, sets: 2, reps: 10, secondsPerRep: 3, restSeconds: 60 });
  assert.equal(planSeconds(plan), 8 + 30 + 60 + 30);
  assert.equal(positionAt(plan, 8).segment.kind, "work");
  assert.equal(positionAt(plan, 8 + 21).repsDone, 7);
  assert.equal(cueAt(plan, 8 + 21, "key"), "Three more reps, bhai!");
  assert.equal(cueAt(plan, 8 + 3, "key"), null);
  assert.equal(cueAt(plan, 8 + 3, "every"), "One.");
  assert.equal(cueAt(plan, 4, "few"), "Three. Two. One. Go!");
  assert.equal(cueAt(plan, 38, "few"), "Rest");
  assert.equal(cueAt(plan, 38 + 53, "few"), "Last set");
  assert.equal(cueAt(plan, 38 + 50, "key"), "Ten seconds left");
  assert.equal(cueAt(plan, planSeconds(plan), "few"), "Great work!");
  // The tenth rep is counted too, together with the line that follows it.
  assert.equal(cueAt(plan, 8 + 27, "every"), "Nine.");
  assert.equal(cueAt(plan, 38, "every"), "Ten. Rest.");
  assert.equal(cueAt(plan, planSeconds(plan), "every"), "Ten. Great work!");
  assert.ok(positionAt(plan, 9999).done);
});

test("every mode builds, ends, and lists its lines", () => {
  for (const mode of ["reps", "rest", "emom", "interval"] as const) {
    const plan = buildPlan({ ...DEFAULT_TIMER, mode });
    assert.ok(planSeconds(plan) > 0);
    assert.ok(planLines(plan, "every").at(-1)?.endsWith("Great work!"));
  }
});

test("Hinglish is told apart from English", () => {
  for (const t of ["aaj kitna protein hua?", "bhai bench kaise badhau", "आज क्या खाऊं", "kya khau"]) {
    assert.ok(isHinglish(t), t);
  }
  for (const t of ["How much protein do I need?", "My main lift is stuck", "Bench press tips"]) {
    assert.ok(!isHinglish(t), t);
  }
});

test("plates add up, merge and remove", () => {
  const egg = DISHES.find((d) => d.id === "egg-boiled")!;
  let meals = addToMeals([], "Dinner", toPlateItem(egg, egg.portion, 2, 7));
  meals = addToMeals(meals, "Dinner", toPlateItem(egg, egg.portion, 1, 7));
  assert.equal(meals[0].items.length, 1);
  assert.deepEqual([plateTotals(meals).protein, plateTotals(meals).cost], [18, 21]);
  assert.deepEqual(removeFromMeals(meals, "Dinner", 0), []);
  // Old AI meal plans stored items as plain strings under other names.
  assert.deepEqual(parseMeals([{ name: "Pre-Workout Snack", items: ["x"] }]), []);
});

test("protein target prefers the saved number", () => {
  assert.equal(proteinTarget("150g", "70"), 150);
  assert.equal(proteinTarget(null, "70"), 110);
  assert.equal(proteinTarget(null, null), null);
});

test("workout day names and lengths", () => {
  assert.equal(dayTitle("Day 1 - Push"), "Push day");
  assert.equal(dayTitle("Day 3 - Legs"), "Leg day");
  assert.equal(dayTitle("Day 2 - Upper B"), "Upper B day");
  assert.equal(dayTitle("Day 1 - Full Body A"), "Full Body A");
  const bench = { sets: "4", reps: "8-10", rest: "90s" };
  assert.equal(sessionMinutes([bench]), 10);
  assert.ok(sessionMinutes(Array(5).fill(bench)) > 40);
  assert.equal(sessionMinutes([{ sets: "", reps: "", rest: "" }]), 5);
});
