"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import {
  CheckCircle2,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
  Timer,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ProgressBar } from "@/components/ui/progress";

interface ExerciseItem {
  name: string;
  sets: string;
  reps: string;
  rest: string;
}

const DEFAULT_EXERCISES: ExerciseItem[] = [
  { name: "Barbell Bench Press", sets: "4", reps: "8-10", rest: "90s" },
  { name: "Bent-Over Dumbbell Row", sets: "3", reps: "10-12", rest: "60s" },
  { name: "Overhead Shoulder Press", sets: "3", reps: "10", rest: "60s" },
  { name: "Plank Hold", sets: "3", reps: "45s", rest: "45s" },
];

function ActiveWorkoutInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const planId = searchParams.get("planId");

  const [exercises, setExercises] = useState<ExerciseItem[]>(DEFAULT_EXERCISES);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [currentSet, setCurrentSet] = useState(1);
  const [weightInput, setWeightInput] = useState("20");
  const [restSeconds, setRestSeconds] = useState(60);
  const [timerRunning, setTimerRunning] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [finishing, setFinishing] = useState(false);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    if (!planId) return;
    fetch(`/api/v1/workout/${planId}`)
      .then((r) => r.json())
      .then((json) => {
        if (json.success && json.data?.days?.[0]?.exercises?.length) {
          setExercises(json.data.days[0].exercises);
        }
      })
      .catch(() => {});
  }, [planId]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (!completed) setElapsedSeconds((s) => s + 1);
      if (timerRunning) {
        setRestSeconds((r) => {
          if (r <= 1) {
            setTimerRunning(false);
            return 0;
          }
          return r - 1;
        });
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [timerRunning, completed]);

  const currentExercise = exercises[currentIdx] || exercises[0];
  const totalSets = parseInt(currentExercise?.sets || "3", 10) || 3;

  function handleNextSetOrExercise() {
    if (currentSet < totalSets) {
      setCurrentSet((s) => s + 1);
      const parsedRest = parseInt(currentExercise.rest, 10) || 60;
      setRestSeconds(parsedRest);
      setTimerRunning(true);
    } else if (currentIdx < exercises.length - 1) {
      setCurrentIdx((i) => i + 1);
      setCurrentSet(1);
      setTimerRunning(false);
      setRestSeconds(60);
    } else {
      handleFinishWorkout();
    }
  }

  async function handleFinishWorkout() {
    setFinishing(true);
    try {
      const mins = Math.max(1, Math.round(elapsedSeconds / 60));
      const res = await fetch("/api/v1/workout-log", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          workoutId: planId || undefined,
          duration: `${mins} mins`,
          notes: "Completed via Active Workout",
          exercises: exercises.map((ex) => ({
            name: ex.name,
            sets: ex.sets,
            reps: ex.reps,
            weight: weightInput || "0",
          })),
        }),
      });
      const json = await res.json();
      if (!res.ok && json.message?.includes("already exists")) {
        toast.info("Today's workout was already logged. Great job!");
        setCompleted(true);
        return;
      }
      if (!res.ok) {
        toast.error(json.message || "Could not save workout log");
        return;
      }
      toast.success("Workout completed and logged!");
      setCompleted(true);
    } catch {
      toast.error("Failed to save workout log");
    } finally {
      setFinishing(false);
    }
  }

  if (completed) {
    return (
      <div className="mx-auto max-w-lg py-12">
        <Card>
          <CardContent className="flex flex-col items-center py-10 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#EFF8D8]">
              <CheckCircle2 className="h-6 w-6 text-[#171717]" />
            </div>
            <h1 className="mt-4 font-heading text-2xl font-semibold text-[#171717]">
              Workout Complete
            </h1>
            <p className="mt-2 text-sm text-[#555555]">
              {exercises.length} exercises completed in{" "}
              {Math.max(1, Math.round(elapsedSeconds / 60))} minutes.
            </p>
            <div className="mt-6 flex gap-3">
              <Button variant="outline" onClick={() => router.push("/workouts")}>
                Back to Workouts
              </Button>
              <Button onClick={() => router.push("/dashboard")}>
                Go to Dashboard
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const nextExercise = exercises[currentIdx + 1];

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="flex items-center justify-between">
        <Badge variant="accent">Active Session</Badge>
        <span className="font-heading text-xs font-medium tabular-nums text-[#555555]">
          Elapsed: {Math.floor(elapsedSeconds / 60)}:
          {String(elapsedSeconds % 60).padStart(2, "0")}
        </span>
      </div>

      <ProgressBar
        value={currentIdx + 1}
        max={exercises.length}
        indicatorClassName="bg-[#C9F45B]"
      />

      <Card>
        <CardContent className="space-y-6 p-6 sm:p-8">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#858585]">
              Exercise {currentIdx + 1} of {exercises.length}
            </p>
            <h1 className="mt-2 font-heading text-2xl font-semibold tracking-tight text-[#171717] sm:text-3xl">
              {currentExercise.name}
            </h1>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-xl bg-[#F5F5F3] p-4 text-center">
              <p className="text-[11px] text-[#858585]">Current Set</p>
              <p className="mt-1 font-heading text-xl font-semibold tabular-nums text-[#171717]">
                {currentSet} / {totalSets}
              </p>
            </div>
            <div className="rounded-xl bg-[#F5F5F3] p-4 text-center">
              <p className="text-[11px] text-[#858585]">Target Reps</p>
              <p className="mt-1 font-heading text-xl font-semibold tabular-nums text-[#171717]">
                {currentExercise.reps}
              </p>
            </div>
            <div className="rounded-xl bg-[#F5F5F3] p-4 text-center">
              <p className="text-[11px] text-[#858585]">Weight (kg)</p>
              <Input
                type="number"
                value={weightInput}
                onChange={(e) => setWeightInput(e.target.value)}
                className="mt-1 h-8 text-center font-heading font-semibold"
              />
            </div>
          </div>

          {/* Rest Timer */}
          <div className="flex items-center justify-between rounded-xl border border-[#E8E8E5] p-4">
            <div className="flex items-center gap-3">
              <Timer className="h-5 w-5 text-[#171717]" />
              <div>
                <p className="text-xs font-medium text-[#171717]">Rest Timer</p>
                <p className="font-heading text-lg font-semibold tabular-nums text-[#171717]">
                  {restSeconds}s
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setTimerRunning((v) => !v)}
              >
                {timerRunning ? (
                  <>
                    <Pause className="h-3.5 w-3.5" />
                    Pause
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" />
                    Start
                  </>
                )}
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => {
                  setTimerRunning(false);
                  setRestSeconds(parseInt(currentExercise.rest, 10) || 60);
                }}
                aria-label="Reset timer"
              >
                <RotateCcw className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              onClick={handleNextSetOrExercise}
              className="flex-1"
              size="lg"
              disabled={finishing}
            >
              {currentSet < totalSets
                ? "Complete Set"
                : currentIdx < exercises.length - 1
                  ? "Next Exercise"
                  : "Finish Workout"}
              <ChevronRight className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={handleFinishWorkout}
              disabled={finishing}
            >
              End & Save
            </Button>
          </div>

          {nextExercise && (
            <p className="border-t border-[#E8E8E5] pt-4 text-xs text-[#858585]">
              Up next: <span className="font-medium text-[#171717]">{nextExercise.name}</span>
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

export default function ActiveWorkoutPage() {
  return (
    <Suspense fallback={<div className="p-8 text-xs text-[#858585]">Loading session...</div>}>
      <ActiveWorkoutInner />
    </Suspense>
  );
}
