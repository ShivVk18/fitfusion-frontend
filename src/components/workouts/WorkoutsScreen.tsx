"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowDown, ArrowUp, Play, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Segmented } from "@/components/app/Segmented";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Field } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { api, errorText } from "@/lib/api-client";
import { formatDay } from "@/lib/dates";
import { EXERCISES_LIBRARY, type LibraryExercise } from "@/lib/exercises-library";

export interface PlanSummary {
  id: string;
  name: string;
  days: number;
  byAI: boolean;
}

export interface SessionSummary {
  id: string;
  date: string;
  duration: string | null;
  exercises: string[];
}

interface BuilderItem {
  /** Keeps inputs attached to the right row while reordering. */
  key: string;
  name: string;
  sets: string;
  reps: string;
  rest: string;
}

type Tab = "plans" | "exercises" | "build";

const ALL = "All";
const MUSCLES = [ALL, ...new Set(EXERCISES_LIBRARY.map((e) => e.muscleGroup))];
const GEAR = [ALL, ...new Set(EXERCISES_LIBRARY.map((e) => e.equipment))];

export function WorkoutsScreen({
  plans,
  sessions,
  initialQuery,
}: {
  plans: PlanSummary[];
  sessions: SessionSummary[];
  initialQuery: string;
}) {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>(initialQuery ? "exercises" : "plans");
  const [busy, setBusy] = useState(false);
  const [daysPerWeek, setDaysPerWeek] = useState("4");
  const [items, setItems] = useState<BuilderItem[]>([]);
  const [planName, setPlanName] = useState("My workout");

  async function run(work: () => Promise<unknown>, done: string) {
    setBusy(true);
    try {
      await work();
      toast.success(done);
      router.refresh();
      return true;
    } catch (error) {
      toast.error(errorText(error));
      return false;
    } finally {
      setBusy(false);
    }
  }

  function addExercise(ex: LibraryExercise) {
    setItems([
      ...items,
      {
        key: crypto.randomUUID(),
        name: ex.name,
        sets: ex.defaultSets,
        reps: ex.defaultReps,
        rest: ex.defaultRest,
      },
    ]);
    toast.success(`${ex.name} added`);
  }

  async function saveWorkout(e: React.FormEvent) {
    e.preventDefault();
    const saved = await run(
      () =>
        api("/workout", {
          method: "POST",
          body: {
            planName: planName.trim() || "My workout",
            splitType: "Custom",
            duration: "4 weeks",
            createdByAI: false,
            days: [
              {
                day: "Day 1",
                focus: "Custom",
                exercises: items.map(({ name, sets, reps, rest }) => ({ name, sets, reps, rest })),
              },
            ],
          },
        }),
      "Workout saved"
    );
    if (saved) {
      setItems([]);
      setTab("plans");
    }
  }

  return (
    <div className="space-y-8">
      <Segmented
        label="Workout sections"
        options={[
          { id: "plans", label: "My plans" },
          { id: "exercises", label: "Exercises" },
          { id: "build", label: items.length > 0 ? `Build (${items.length})` : "Build" },
        ]}
        value={tab}
        onChange={setTab}
        className="sm:max-w-lg"
      />

      {tab === "plans" && (
        <div className="space-y-12">
          <section className="grid gap-5 sm:grid-cols-2 bento:grid-cols-3">
            {plans.map((plan, i) => (
              <Card as="article" key={plan.id} tone={i === 0 ? "volt" : "card"} className="flex flex-col">
                <p className="label-mono">
                  {i === 0 ? "Active plan" : plan.byAI ? "Made by AI" : "Saved"}
                </p>
                <CardTitle className="mt-2 text-3xl">{plan.name}</CardTitle>
                <p className="mt-2 mb-6 flex-1">
                  {plan.days} {plan.days === 1 ? "workout" : "workouts"}
                </p>
                <div className="flex gap-3">
                  <Link
                    href={`/workouts/active?planId=${plan.id}`}
                    className={buttonVariants({ variant: i === 0 ? "ink" : "outline", className: "flex-1" })}
                  >
                    <Play aria-hidden /> Start
                  </Link>
                  <Link href={`/workouts/${plan.id}`} className={buttonVariants({ variant: "outline" })}>
                    View
                  </Link>
                  <Button
                    variant="ghost"
                    size="icon"
                    disabled={busy}
                    aria-label={`Delete ${plan.name}`}
                    onClick={() =>
                      window.confirm(`Delete ${plan.name}?`) &&
                      void run(() => api(`/workout/${plan.id}`, { method: "DELETE" }), "Plan deleted")
                    }
                  >
                    <Trash2 aria-hidden />
                  </Button>
                </div>
              </Card>
            ))}
            <Card as="article" className="flex flex-col">
              <CardTitle>{plans.length === 0 ? "Start here" : "New plan"}</CardTitle>
              <p className="mt-3 mb-6 flex-1 text-muted">
                Pick a ready split that fits your gym, or let AI write one from
                your goal and injuries.
              </p>
              <Link href="/programs" className={buttonVariants()}>
                Pick a split
              </Link>
              <div className="mt-4 flex gap-3">
                <Select
                  aria-label="Days per week"
                  value={daysPerWeek}
                  onChange={(e) => setDaysPerWeek(e.target.value)}
                >
                  {[3, 4, 5, 6].map((n) => (
                    <option key={n} value={n}>
                      {n} days a week
                    </option>
                  ))}
                </Select>
                <Button
                  className="shrink-0 whitespace-nowrap"
                  variant="outline"
                  disabled={busy}
                  onClick={() =>
                    void run(
                      () =>
                        api("/workout/generate", {
                          method: "POST",
                          body: { daysPerWeek: Number(daysPerWeek) },
                        }),
                      "Your AI plan is ready"
                    )
                  }
                >
                  {busy ? "Wait..." : "Ask AI"}
                </Button>
              </div>
            </Card>
          </section>

          <section>
            <h2 className="text-3xl">Finished workouts</h2>
            {sessions.length === 0 ? (
              <p className="mt-4 text-muted">Nothing yet. Your first one will show up here.</p>
            ) : (
              <ul className="tile mt-5 divide-y-2 divide-dashed divide-soft px-5">
                {sessions.map((session) => (
                  <li key={session.id} className="flex items-center gap-4 py-3">
                    <div className="min-w-0 flex-1">
                      <p className="num text-sm font-bold">
                        {formatDay(session.date, { weekday: "short", day: "numeric", month: "short" })}
                        {session.duration && `, ${session.duration}`}
                      </p>
                      <p className="truncate text-muted">{session.exercises.join(", ")}</p>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      disabled={busy}
                      aria-label={`Delete workout from ${session.date}`}
                      onClick={() =>
                        window.confirm("Delete this workout? Your streak may change.") &&
                        void run(
                          () => api(`/workout-log/${session.id}`, { method: "DELETE" }),
                          "Workout deleted"
                        )
                      }
                    >
                      <Trash2 aria-hidden />
                    </Button>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      )}

      {tab === "exercises" && <Library initialQuery={initialQuery} onAdd={addExercise} />}

      {tab === "build" && (
        <Card as="section" className="hover:translate-none">
          <CardTitle>Build your own</CardTitle>
          {items.length === 0 ? (
            <div className="mt-4 space-y-5">
              <p className="text-muted">Add exercises first. You can change sets and reps here.</p>
              <Button onClick={() => setTab("exercises")}>Browse exercises</Button>
            </div>
          ) : (
            <form onSubmit={saveWorkout} className="mt-5 space-y-5">
              <Field label="Name" className="max-w-md">
                <Input value={planName} maxLength={60} required onChange={(e) => setPlanName(e.target.value)} />
              </Field>
              <ol className="space-y-3">
                {items.map((item, i) => {
                  const change = (next: Partial<BuilderItem>) =>
                    setItems(items.map((it, j) => (j === i ? { ...it, ...next } : it)));
                  const move = (step: number) => {
                    const next = [...items];
                    [next[i], next[i + step]] = [next[i + step], next[i]];
                    setItems(next);
                  };
                  return (
                    <li key={item.key} className="tile flex flex-wrap items-end gap-3 p-4">
                      <p className="w-full font-bold md:w-auto md:flex-1 md:self-center">{item.name}</p>
                      <Field label="Sets" className="w-20">
                        <Input className="num" required value={item.sets} onChange={(e) => change({ sets: e.target.value })} />
                      </Field>
                      <Field label="Reps" className="w-24">
                        <Input className="num" required value={item.reps} onChange={(e) => change({ reps: e.target.value })} />
                      </Field>
                      <Field label="Rest" className="w-24">
                        <Input className="num" required value={item.rest} onChange={(e) => change({ rest: e.target.value })} />
                      </Field>
                      <div className="flex">
                        <Button variant="ghost" size="icon" disabled={i === 0} aria-label={`Move ${item.name} up`} onClick={() => move(-1)}>
                          <ArrowUp aria-hidden />
                        </Button>
                        <Button variant="ghost" size="icon" disabled={i === items.length - 1} aria-label={`Move ${item.name} down`} onClick={() => move(1)}>
                          <ArrowDown aria-hidden />
                        </Button>
                        <Button variant="ghost" size="icon" aria-label={`Remove ${item.name}`} onClick={() => setItems(items.filter((_, j) => j !== i))}>
                          <Trash2 aria-hidden />
                        </Button>
                      </div>
                    </li>
                  );
                })}
              </ol>
              <div className="flex flex-wrap gap-3">
                <Button type="submit" disabled={busy}>
                  Save workout
                </Button>
                <Button variant="outline" onClick={() => setTab("exercises")}>
                  <Plus aria-hidden /> Add more
                </Button>
              </div>
            </form>
          )}
        </Card>
      )}
    </div>
  );
}

function Library({
  initialQuery,
  onAdd,
}: {
  initialQuery: string;
  onAdd: (ex: LibraryExercise) => void;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [muscle, setMuscle] = useState(ALL);
  const [gear, setGear] = useState(ALL);
  const results = EXERCISES_LIBRARY.filter(
    (ex) =>
      ex.name.toLowerCase().includes(query.trim().toLowerCase()) &&
      (muscle === ALL || ex.muscleGroup === muscle) &&
      (gear === ALL || ex.equipment === gear)
  );

  return (
    <section aria-label="Exercises">
      <div className="grid gap-3 sm:grid-cols-3">
        <Field label="Search">
          <Input type="search" value={query} onChange={(e) => setQuery(e.target.value)} />
        </Field>
        <Field label="Muscle">
          <Select value={muscle} onChange={(e) => setMuscle(e.target.value)}>
            {MUSCLES.map((m) => (
              <option key={m}>{m}</option>
            ))}
          </Select>
        </Field>
        <Field label="Equipment">
          <Select value={gear} onChange={(e) => setGear(e.target.value)}>
            {GEAR.map((g) => (
              <option key={g}>{g}</option>
            ))}
          </Select>
        </Field>
      </div>
      {results.length === 0 ? (
        <p className="mt-8 text-muted">No exercise matches. Try fewer filters.</p>
      ) : (
        <ul className="mt-6 grid gap-5 sm:grid-cols-2 bento:grid-cols-3">
          {results.map((ex) => (
            <Card as="li" key={ex.id} className="flex flex-col">
              <p className="label-mono text-muted">
                {ex.muscleGroup} · {ex.equipment}
              </p>
              <CardTitle className="mt-2">{ex.name}</CardTitle>
              <p className="num mt-3 text-sm">
                {ex.defaultSets} × {ex.defaultReps}, rest {ex.defaultRest}
              </p>
              <p className="mt-3 mb-5 flex-1 text-sm text-muted">{ex.instructions}</p>
              <Button variant="outline" size="sm" onClick={() => onAdd(ex)}>
                <Plus aria-hidden /> Add to my workout
              </Button>
            </Card>
          ))}
        </ul>
      )}
    </section>
  );
}
