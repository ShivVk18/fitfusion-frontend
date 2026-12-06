"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import {
  Calendar,
  Clock,
  Dumbbell,
  Loader2,
  Play,
  Sparkles,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";

interface ExerciseItem {
  id: string;
  name: string;
  sets: string;
  reps: string;
  rest: string;
}

interface WorkoutDayItem {
  id: string;
  day: string;
  focus: string;
  exercises: ExerciseItem[];
}

interface WorkoutPlan {
  id: string;
  planName: string;
  splitType: string;
  duration: string | null;
  createdByAI: boolean;
  createdAt: string;
  days: WorkoutDayItem[];
}

interface WorkoutLogItem {
  id: string;
  date: string;
  duration: string | null;
  notes: string | null;
  exercises: Array<{ id: string; name: string; sets: string; reps: string; weight: string }>;
}

export default function WorkoutsPage() {
  const [plans, setPlans] = useState<WorkoutPlan[]>([]);
  const [logs, setLogs] = useState<WorkoutLogItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [daysPerWeek, setDaysPerWeek] = useState("4");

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

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-heading text-2xl font-semibold tracking-tight text-[#171717]">
            Workouts
          </h1>
          <p className="mt-1 text-sm text-[#555555]">
            Manage your training plans, start a focused session, or review past logs.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="w-36">
            <Select
              value={daysPerWeek}
              onChange={(e) => setDaysPerWeek(e.target.value)}
              aria-label="Days per week"
            >
              <option value="3">3 days / week</option>
              <option value="4">4 days / week</option>
              <option value="5">5 days / week</option>
              <option value="6">6 days / week</option>
            </Select>
          </div>
          <Button onClick={handleGenerate} disabled={generating}>
            {generating ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Sparkles className="h-4 w-4 text-[#C9F45B]" />
            )}
            {generating ? "Generating..." : "Generate Plan"}
          </Button>
        </div>
      </div>

      {/* Saved Workout Plans */}
      <div className="space-y-3">
        <h2 className="text-[11px] font-semibold uppercase tracking-wider text-[#858585]">
          Your Training Plans
        </h2>

        {loading ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <Skeleton className="h-44" />
            <Skeleton className="h-44" />
          </div>
        ) : plans.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12 text-center">
              <Dumbbell className="h-8 w-8 text-[#858585]" strokeWidth={1.5} />
              <p className="mt-3 font-heading text-sm font-semibold text-[#171717]">
                No workout plans yet
              </p>
              <p className="mt-1 max-w-sm text-xs text-[#555555]">
                Generate a personalized split based on your fitness goal and
                experience level.
              </p>
              <Button onClick={handleGenerate} disabled={generating} className="mt-4" size="sm">
                Generate My First Plan
              </Button>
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
                      <CardTitle className="pt-1 text-base">{plan.planName}</CardTitle>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeletePlan(plan.id)}
                      className="rounded-md p-1.5 text-[#858585] hover:bg-[#F5F5F3] hover:text-[#E45C5C] cursor-pointer"
                      aria-label="Delete workout plan"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-4 text-xs text-[#555555]">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-[#858585]" />
                      {plan.days.length} days / week
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-[#858585]" />
                      {plan.duration || "4 weeks"}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 pt-2">
                    <Link href={`/workouts/${plan.id}`} className="flex-1">
                      <Button variant="outline" size="sm" className="w-full">
                        View Program
                      </Button>
                    </Link>
                    <Link href={`/workouts/active?planId=${plan.id}`} className="flex-1">
                      <Button size="sm" className="w-full">
                        <Play className="h-3.5 w-3.5 text-[#C9F45B]" />
                        Start
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Recent Workout Logs */}
      <div className="space-y-3 pt-2">
        <h2 className="text-[11px] font-semibold uppercase tracking-wider text-[#858585]">
          Completed Sessions
        </h2>

        {logs.length === 0 ? (
          <Card>
            <CardContent className="py-8 text-center text-xs text-[#858585]">
              No completed workout logs yet. Start an active workout to record your first session.
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-2.5">
            {logs.map((log) => (
              <Card key={log.id}>
                <CardContent className="flex flex-wrap items-center justify-between gap-4 p-4">
                  <div>
                    <p className="text-sm font-medium text-[#171717]">
                      Session on {log.date}
                    </p>
                    <p className="mt-0.5 text-xs text-[#555555]">
                      {log.duration || "45 mins"} · {log.exercises.length} exercises
                      {log.notes ? ` · ${log.notes}` : ""}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteLog(log.id)}
                    className="rounded-md p-1.5 text-[#858585] hover:bg-[#F5F5F3] hover:text-[#E45C5C] cursor-pointer"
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
  );
}
