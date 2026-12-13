"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { toast } from "sonner";
import {
  ArrowDown,
  ArrowUp,
  Calendar,
  Clock,
  Dumbbell,
  Loader2,
  Play,
  Plus,
  Search,
  Sparkles,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import {
  EXERCISES_LIBRARY,
  type LibraryExercise,
} from "@/lib/exercises-library";

interface WorkoutPlan {
  id: string;
  planName: string;
  splitType: string;
  duration: string | null;
  createdByAI: boolean;
  days: Array<{
    id: string;
    day: string;
    focus: string;
    exercises: Array<{ id: string; name: string; sets: string; reps: string; rest: string }>;
  }>;
}

interface WorkoutLogItem {
  id: string;
  date: string;
  duration: string | null;
  notes: string | null;
  exercises: Array<{ id: string; name: string }>;
}

interface BuilderExercise {
  name: string;
  sets: string;
  reps: string;
  rest: string;
}

function WorkoutsInner() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || "";

  const [tab, setTab] = useState<"plans" | "library" | "builder">(
    initialQuery ? "library" : "plans"
  );
  const [plans, setPlans] = useState<WorkoutPlan[]>([]);
  const [logs, setLogs] = useState<WorkoutLogItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [daysPerWeek, setDaysPerWeek] = useState("4");

  // Library filters
  const [query, setQuery] = useState(initialQuery);
  const [muscleFilter, setMuscleFilter] = useState("All");
  const [equipmentFilter, setEquipmentFilter] = useState("All");
  const [difficultyFilter, setDifficultyFilter] = useState("All");
  const [selectedEx, setSelectedEx] = useState<LibraryExercise | null>(null);

  // Builder state
  const [builderName, setBuilderName] = useState("Custom Training Split");
  const [builderDay, setBuilderDay] = useState("Day 1 - Full Body");
  const [builderExercises, setBuilderExercises] = useState<BuilderExercise[]>([
    { name: "Barbell Bench Press", sets: "4", reps: "8", rest: "90s" },
    { name: "Bodyweight Squats", sets: "3", reps: "12", rest: "60s" },
  ]);
  const [savingBuilder, setSavingBuilder] = useState(false);

  async function fetchData() {
    setLoading(true);
    try {
      const [plansRes, logsRes] = await Promise.all([
        fetch("/api/v1/workout"),
        fetch("/api/v1/workout-log"),
      ]);
      const plansJson = await plansRes.json();
      const logsJson = await logsRes.json();
      if (plansJson.success) setPlans(plansJson.data || []);
      if (logsJson.success) setLogs(logsJson.data || []);
    } catch {
      toast.error("Failed to load workouts");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchData();
  }, []);

  const filteredExercises = useMemo(() => {
    return EXERCISES_LIBRARY.filter((ex) => {
      const matchesQ = ex.name.toLowerCase().includes(query.toLowerCase());
      const matchesM = muscleFilter === "All" || ex.muscleGroup === muscleFilter;
      const matchesE =
        equipmentFilter === "All" || ex.equipment === equipmentFilter;
      const matchesD =
        difficultyFilter === "All" || ex.difficulty === difficultyFilter;
      return matchesQ && matchesM && matchesE && matchesD;
    });
  }, [query, muscleFilter, equipmentFilter, difficultyFilter]);

  async function handleGenerate() {
    setGenerating(true);
    try {
      const res = await fetch("/api/v1/workout/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ daysPerWeek: Number(daysPerWeek) }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        toast.error(json.message || "Could not generate plan");
        return;
      }
      toast.success("Workout plan generated and saved");
      await fetchData();
    } catch {
      toast.error("Error generating workout plan");
    } finally {
      setGenerating(false);
    }
  }

  async function handleDeletePlan(id: string) {
    try {
      const res = await fetch(`/api/v1/workout/${id}`, { method: "DELETE" });
      if (res.ok) {
        setPlans((prev) => prev.filter((p) => p.id !== id));
        toast.success("Workout plan deleted");
      }
    } catch {
      toast.error("Failed to delete plan");
    }
  }

  async function handleDeleteLog(id: string) {
    try {
      const res = await fetch(`/api/v1/workout-log/${id}`, { method: "DELETE" });
      if (res.ok) {
        setLogs((prev) => prev.filter((l) => l.id !== id));
        toast.success("Workout log deleted");
      }
    } catch {
      toast.error("Failed to delete log");
    }
  }

  function addToBuilder(ex: LibraryExercise) {
    setBuilderExercises((prev) => [
      ...prev,
      {
        name: ex.name,
        sets: ex.defaultSets,
        reps: ex.defaultReps,
        rest: ex.defaultRest,
      },
    ]);
    toast.success(`Added ${ex.name} to builder`);
  }

  function moveBuilderItem(index: number, dir: -1 | 1) {
    const nextIdx = index + dir;
    if (nextIdx < 0 || nextIdx >= builderExercises.length) return;
    const copy = [...builderExercises];
    const temp = copy[index];
    copy[index] = copy[nextIdx];
    copy[nextIdx] = temp;
    setBuilderExercises(copy);
  }

  async function saveCustomWorkout(e: React.FormEvent) {
    e.preventDefault();
    if (builderExercises.length === 0) {
      toast.error("Add at least one exercise");
      return;
    }
    setSavingBuilder(true);
    try {
      const res = await fetch("/api/v1/workout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          planName: builderName,
          splitType: "Custom Split",
          duration: "4 weeks",
          createdByAI: false,
          days: [
            {
              day: builderDay,
              focus: "Custom",
              exercises: builderExercises,
            },
          ],
        }),
      });
      const json = await res.json();
      if (res.ok && json.success) {
        toast.success("Custom workout template saved");
        setTab("plans");
        await fetchData();
      } else {
        toast.error(json.message || "Could not save template");
      }
    } catch {
      toast.error("Error saving custom workout");
    } finally {
      setSavingBuilder(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-heading text-2xl font-semibold tracking-tight text-[#191A18]">
            Workouts
          </h1>
          <p className="mt-1 text-sm text-[#777A73]">
            Manage training plans, discover exercises, or build custom splits.
          </p>
        </div>

        <div className="inline-flex rounded-xl border border-[#E8E9E3] bg-white p-1 text-xs font-medium">
          {(
            [
              { id: "plans", label: "My Plans" },
              { id: "library", label: "Exercise Library" },
              { id: "builder", label: `Builder (${builderExercises.length})` },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`rounded-lg px-3 py-1.5 transition-colors cursor-pointer ${
                tab === t.id
                  ? "bg-[#191A18] text-white"
                  : "text-[#777A73] hover:text-[#191A18]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* TAB 1: PLANS & LOGS */}
      {tab === "plans" && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E8E9E3] bg-white p-4">
            <div>
              <p className="text-xs font-semibold text-[#191A18]">
                Generate Personalized Plan
              </p>
              <p className="text-[11px] text-[#777A73]">
                Tailored to your goal, experience, and injury history.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-36">
                <Select
                  value={daysPerWeek}
                  onChange={(e) => setDaysPerWeek(e.target.value)}
                >
                  <option value="3">3 days / week</option>
                  <option value="4">4 days / week</option>
                  <option value="5">5 days / week</option>
                  <option value="6">6 days / week</option>
                </Select>
              </div>
              <Button onClick={handleGenerate} disabled={generating} size="sm">
                {generating ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Sparkles className="h-3.5 w-3.5 text-[#D5F36A]" />
                )}
                {generating ? "Generating..." : "Generate"}
              </Button>
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <Skeleton className="h-44" />
              <Skeleton className="h-44" />
            </div>
          ) : plans.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                <Dumbbell className="h-8 w-8 text-[#777A73]" strokeWidth={1.5} />
                <p className="mt-3 font-heading text-sm font-semibold text-[#191A18]">
                  No workout plans yet
                </p>
                <p className="mt-1 max-w-sm text-xs text-[#777A73]">
                  Generate a personalized split or build your own in the Builder tab.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {plans.map((plan) => (
                <Card key={plan.id} className="flex flex-col justify-between">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <Badge variant="secondary">{plan.splitType}</Badge>
                          {plan.createdByAI && <Badge variant="accent">AI</Badge>}
                        </div>
                        <CardTitle className="pt-1 text-base">
                          {plan.planName}
                        </CardTitle>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeletePlan(plan.id)}
                        className="rounded-md p-1.5 text-[#777A73] hover:bg-[#F7F7F3] hover:text-[#E36B62] cursor-pointer"
                        aria-label="Delete workout plan"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center gap-4 text-xs text-[#777A73]">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        {plan.days.length} days / week
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {plan.duration || "4 weeks"}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 pt-2">
                      <Link href={`/workouts/${plan.id}`} className="flex-1">
                        <Button variant="outline" size="sm" className="w-full">
                          View Program
                        </Button>
                      </Link>
                      <Link
                        href={`/workouts/active?planId=${plan.id}`}
                        className="flex-1"
                      >
                        <Button size="sm" className="w-full">
                          <Play className="h-3.5 w-3.5 text-[#D5F36A]" />
                          Start
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {/* Recent Logs */}
          <div className="space-y-3">
            <h2 className="text-[11px] font-semibold uppercase tracking-wider text-[#777A73]">
              Completed Sessions
            </h2>
            {logs.length === 0 ? (
              <Card>
                <CardContent className="py-8 text-center text-xs text-[#777A73]">
                  No completed workout logs yet.
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-2">
                {logs.map((log) => (
                  <Card key={log.id}>
                    <CardContent className="flex items-center justify-between p-4">
                      <div>
                        <p className="text-sm font-medium text-[#191A18]">
                          Session on {log.date}
                        </p>
                        <p className="text-xs text-[#777A73]">
                          {log.duration || "45 mins"} · {log.exercises.length} exercises
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeleteLog(log.id)}
                        className="rounded-md p-1.5 text-[#777A73] hover:text-[#E36B62] cursor-pointer"
                        aria-label="Delete workout log"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: EXERCISE LIBRARY */}
      {tab === "library" && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
            <div className="relative sm:col-span-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-[#777A73]" />
              <Input
                placeholder="Search exercises..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select
              value={muscleFilter}
              onChange={(e) => setMuscleFilter(e.target.value)}
            >
              <option value="All">All Muscles</option>
              <option value="Chest">Chest</option>
              <option value="Back">Back</option>
              <option value="Legs">Legs</option>
              <option value="Shoulders">Shoulders</option>
              <option value="Arms">Arms</option>
              <option value="Core">Core</option>
            </Select>
            <Select
              value={equipmentFilter}
              onChange={(e) => setEquipmentFilter(e.target.value)}
            >
              <option value="All">All Equipment</option>
              <option value="Barbell">Barbell</option>
              <option value="Dumbbell">Dumbbell</option>
              <option value="Bodyweight">Bodyweight</option>
              <option value="Cable">Cable</option>
            </Select>
            <Select
              value={difficultyFilter}
              onChange={(e) => setDifficultyFilter(e.target.value)}
            >
              <option value="All">All Levels</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
            </Select>
          </div>

          {selectedEx && (
            <Card className="bg-[#F7F7F3]">
              <CardContent className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center">
                <div className="space-y-1">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#777A73]">
                    {selectedEx.muscleGroup} · {selectedEx.equipment} ·{" "}
                    {selectedEx.difficulty}
                  </p>
                  <p className="font-heading text-base font-semibold text-[#191A18]">
                    {selectedEx.name}
                  </p>
                  <p className="max-w-2xl text-xs leading-relaxed text-[#777A73]">
                    {selectedEx.instructions}
                  </p>
                </div>
                <Button size="sm" onClick={() => addToBuilder(selectedEx)}>
                  <Plus className="h-3.5 w-3.5" />
                  Add to Builder
                </Button>
              </CardContent>
            </Card>
          )}

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filteredExercises.map((ex) => (
              <Card
                key={ex.id}
                className="flex flex-col justify-between transition-colors hover:border-[#191A18]/30"
              >
                <CardContent className="p-4 space-y-3">
                  <div className="flex items-center justify-between text-[11px] text-[#777A73]">
                    <span>{ex.muscleGroup}</span>
                    <Badge variant="outline">{ex.equipment}</Badge>
                  </div>
                  <div>
                    <h3 className="font-heading text-sm font-semibold text-[#191A18]">
                      {ex.name}
                    </h3>
                    <p className="mt-1 text-xs text-[#777A73]">
                      {ex.defaultSets} sets × {ex.defaultReps} · Rest{" "}
                      {ex.defaultRest}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 pt-1">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 text-xs"
                      onClick={() => setSelectedEx(ex)}
                    >
                      Instructions
                    </Button>
                    <Button
                      size="sm"
                      className="flex-1 text-xs"
                      onClick={() => addToBuilder(ex)}
                    >
                      <Plus className="h-3 w-3" />
                      Add
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: CUSTOM WORKOUT BUILDER */}
      {tab === "builder" && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Custom Workout Builder</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={saveCustomWorkout} className="space-y-4">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label>Template Name</Label>
                  <Input
                    value={builderName}
                    onChange={(e) => setBuilderName(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Day Label</Label>
                  <Input
                    value={builderDay}
                    onChange={(e) => setBuilderDay(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2.5">
                {builderExercises.map((ex, idx) => (
                  <div
                    key={idx}
                    className="grid grid-cols-1 items-center gap-2 rounded-xl border border-[#E8E9E3] bg-[#F7F7F3]/60 p-3 sm:grid-cols-12"
                  >
                    <Input
                      className="sm:col-span-5"
                      value={ex.name}
                      onChange={(e) => {
                        const copy = [...builderExercises];
                        copy[idx].name = e.target.value;
                        setBuilderExercises(copy);
                      }}
                    />
                    <Input
                      className="sm:col-span-2"
                      placeholder="Sets"
                      value={ex.sets}
                      onChange={(e) => {
                        const copy = [...builderExercises];
                        copy[idx].sets = e.target.value;
                        setBuilderExercises(copy);
                      }}
                    />
                    <Input
                      className="sm:col-span-2"
                      placeholder="Reps"
                      value={ex.reps}
                      onChange={(e) => {
                        const copy = [...builderExercises];
                        copy[idx].reps = e.target.value;
                        setBuilderExercises(copy);
                      }}
                    />
                    <Input
                      className="sm:col-span-1"
                      placeholder="Rest"
                      value={ex.rest}
                      onChange={(e) => {
                        const copy = [...builderExercises];
                        copy[idx].rest = e.target.value;
                        setBuilderExercises(copy);
                      }}
                    />
                    <div className="flex items-center justify-end gap-1 sm:col-span-2">
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => moveBuilderItem(idx, -1)}
                        aria-label="Move up"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => moveBuilderItem(idx, 1)}
                        aria-label="Move down"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => {
                          setBuilderExercises((prev) =>
                            prev.filter((_, i) => i !== idx)
                          );
                          toast.info("Exercise removed");
                        }}
                        aria-label="Remove exercise"
                      >
                        <Trash2 className="h-3.5 w-3.5 text-[#E36B62]" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setTab("library")}
                >
                  <Plus className="h-4 w-4" />
                  Browse Exercise Library
                </Button>
                <Button type="submit" disabled={savingBuilder}>
                  {savingBuilder ? "Saving..." : "Save Workout Template"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

export default function WorkoutsPage() {
  return (
    <Suspense
      fallback={<div className="p-6 text-xs text-[#777A73]">Loading workouts...</div>}
    >
      <WorkoutsInner />
    </Suspense>
  );
}
