"use client";

import React, { Suspense, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import {
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  Minus,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Timer,
  Volume2,
  VolumeX,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select } from "@/components/ui/select";
import { ProgressBar } from "@/components/ui/progress";
import { SpringNumber } from "@/components/ui/motion-primitives";
import { useSpeechCoach } from "@/hooks/useSpeechCoach";
import {
  PoseRepTracker,
  type SupportedPoseExercise,
} from "@/components/workouts/PoseRepTracker";
import { VoiceRepCounter } from "@/components/workouts/VoiceRepCounter";

interface ExerciseItem {
  name: string;
  sets: string;
  reps: string;
  rest: string;
}

const DEFAULT_EXERCISES: ExerciseItem[] = [
  { name: "Dumbbell Bicep Curls", sets: "3", reps: "10", rest: "60s" },
  { name: "Bodyweight Squats", sets: "3", reps: "12", rest: "60s" },
  { name: "Barbell Bench Press", sets: "4", reps: "8", rest: "90s" },
  { name: "Plank Hold", sets: "3", reps: "45s", rest: "45s" },
];

function inferPoseType(name: string): SupportedPoseExercise {
  const lower = name.toLowerCase();
  if (lower.includes("squat") || lower.includes("lunge")) return "squat";
  return "bicep_curl";
}

function ActiveWorkoutInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const planId = searchParams.get("planId");

  const speech = useSpeechCoach();

  const [exercises, setExercises] = useState<ExerciseItem[]>(DEFAULT_EXERCISES);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [currentSet, setCurrentSet] = useState(1);
  const [completedReps, setCompletedReps] = useState(0);
  const [weightInput, setWeightInput] = useState("15");
  const [restSeconds, setRestSeconds] = useState(60);
  const [restTotal, setRestTotal] = useState(60);
  const [restRunning, setRestRunning] = useState(false);
  const [sessionPaused, setSessionPaused] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [finishing, setFinishing] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [poseMode, setPoseMode] = useState<SupportedPoseExercise>("bicep_curl");

  useEffect(() => {
    if (!planId) return;
    fetch(`/api/v1/workout/${planId}`)
      .then((r) => r.json())
      .then((json) => {
        if (json.success && json.data?.days?.[0]?.exercises?.length) {
          const list = json.data.days[0].exercises as ExerciseItem[];
          setExercises(list);
          setPoseMode(inferPoseType(list[0].name));
        }
      })
      .catch(() => {});
  }, [planId]);

  const currentExercise = exercises[currentIdx] || exercises[0];
  const totalSets = parseInt(currentExercise?.sets || "3", 10) || 3;
  const targetRepsNum = parseInt(currentExercise?.reps || "10", 10) || 10;

  useEffect(() => {
    const interval = setInterval(() => {
      if (!completed && !sessionPaused) {
        setElapsedSeconds((s) => s + 1);
      }
      if (restRunning && !sessionPaused) {
        setRestSeconds((r) => {
          if (r === 11) {
            speech.speak("10 seconds left", false);
          }
          if (r <= 1) {
            setRestRunning(false);
            speech.speak("Rest complete. Ready for your next set.");
            return 0;
          }
          return r - 1;
        });
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [restRunning, completed, sessionPaused, speech]);

  const handleRepIncrement = useCallback(() => {
    setCompletedReps((prev) => {
      const next = prev + 1;
      const remaining = targetRepsNum - next;
      if (remaining > 0 && remaining <= 3) {
        speech.speak(
          `${next}. ${remaining} more repetition${remaining > 1 ? "s" : ""}.`,
          true
        );
      } else {
        speech.speak(String(next), true);
      }
      return next;
    });
  }, [speech, targetRepsNum]);

  function handleSkipExercise() {
    if (currentIdx < exercises.length - 1) {
      const nextEx = exercises[currentIdx + 1];
      setCurrentIdx((i) => i + 1);
      setCurrentSet(1);
      setCompletedReps(0);
      setRestRunning(false);
      setRestSeconds(parseInt(nextEx.rest, 10) || 60);
      setPoseMode(inferPoseType(nextEx.name));
      speech.speak(`Skipped. Next exercise: ${nextEx.name}.`);
    } else {
      handleFinishWorkout();
    }
  }

  function handleNextSetOrExercise() {
    const parsedRest = parseInt(currentExercise.rest, 10) || 60;
    if (currentSet < totalSets) {
      setCurrentSet((s) => s + 1);
      setCompletedReps(0);
      setRestTotal(parsedRest);
      setRestSeconds(parsedRest);
      setRestRunning(true);
      speech.speak(`Great! Set completed. Rest for ${parsedRest} seconds.`);
    } else if (currentIdx < exercises.length - 1) {
      const nextEx = exercises[currentIdx + 1];
      setCurrentIdx((i) => i + 1);
      setCurrentSet(1);
      setCompletedReps(0);
      setRestRunning(false);
      setRestSeconds(parseInt(nextEx.rest, 10) || 60);
      setPoseMode(inferPoseType(nextEx.name));
      speech.speak(`Next exercise: ${nextEx.name}.`);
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
          notes: "Completed via Live Workout Assistant",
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
        toast.info("Today's workout was already logged.");
        speech.speak("Workout complete! Great session.");
        setCompleted(true);
        return;
      }
      if (!res.ok) {
        toast.error(json.message || "Could not save workout log");
        return;
      }
      toast.success("Workout completed and saved!");
      speech.speak("Workout complete! Great session.");
      setCompleted(true);
    } catch {
      toast.error("Failed to save workout log");
    } finally {
      setFinishing(false);
    }
  }

  if (completed) {
    const totalSetsDone = exercises.reduce(
      (acc, ex) => acc + (parseInt(ex.sets, 10) || 3),
      0
    );
    const estVolume = exercises.reduce((acc, ex) => {
      const s = parseInt(ex.sets, 10) || 3;
      const r = parseInt(ex.reps, 10) || 10;
      const w = parseFloat(weightInput) || 0;
      return acc + s * r * w;
    }, 0);

    return (
      <div className="mx-auto max-w-lg py-12">
        <div className="rounded-2xl border border-[#E8E9E4] bg-white p-8 text-center space-y-5">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#EEF6D0]">
            <CheckCircle2 className="h-6 w-6 text-[#171916]" />
          </div>
          <div>
            <h1 className="font-heading text-2xl font-semibold text-[#171916]">
              Workout Complete
            </h1>
            <p className="mt-1 text-sm text-[#858780]">
              Session saved to your training history.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-3 rounded-xl bg-[#F7F7F3] p-4 text-xs">
            <div>
              <p className="text-[#858780]">Duration</p>
              <p className="mt-1 font-heading text-base font-semibold tabular-nums text-[#171916]">
                {Math.max(1, Math.round(elapsedSeconds / 60))}m
              </p>
            </div>
            <div>
              <p className="text-[#858780]">Sets</p>
              <p className="mt-1 font-heading text-base font-semibold tabular-nums text-[#171916]">
                {totalSetsDone}
              </p>
            </div>
            <div>
              <p className="text-[#858780]">Est. Volume</p>
              <p className="mt-1 font-heading text-base font-semibold tabular-nums text-[#171916]">
                {Math.round(estVolume).toLocaleString()} kg
              </p>
            </div>
          </div>
          <div className="flex justify-center gap-3 pt-2">
            <Button variant="outline" onClick={() => router.push("/workouts")}>
              View Workouts
            </Button>
            <Button onClick={() => router.push("/dashboard")}>
              Go to Dashboard
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const nextExercise = exercises[currentIdx + 1];

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      {/* Distraction-Free Focus Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/workouts"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#777A73] hover:text-[#171917]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Exit Live Mode
        </Link>

        <div className="flex items-center gap-2">
          <Badge variant="accent">Live Workout Assistant</Badge>
          <span className="font-heading text-xs font-medium tabular-nums text-[#777A73]">
            {Math.floor(elapsedSeconds / 60)}:
            {String(elapsedSeconds % 60).padStart(2, "0")}
          </span>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setSessionPaused((p) => !p)}
          >
            {sessionPaused ? "Resume" : "Pause"}
          </Button>
        </div>
      </div>

      {/* Main Dark Focus Surface */}
      <div className="rounded-2xl bg-[#171917] p-6 text-white sm:p-8 space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D5F16A]">
              Exercise {currentIdx + 1} of {exercises.length} · Set {currentSet}{" "}
              of {totalSets}
            </p>
            <h1 className="mt-1.5 font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
              {currentExercise.name}
            </h1>
            <p className="mt-1 text-xs text-[#A7AAA2]">
              Control the eccentric phase, maintain steady breathing, and hit{" "}
              {currentExercise.reps} clean repetitions.
            </p>
          </div>

          <div className="w-28">
            <label className="block text-[10px] uppercase tracking-wider text-[#A7AAA2]">
              Weight (kg)
            </label>
            <Input
              type="number"
              value={weightInput}
              onChange={(e) => setWeightInput(e.target.value)}
              className="mt-1 h-9 border-white/15 bg-[#212320] text-center font-heading font-semibold text-white"
            />
          </div>
        </div>

        {/* Large Repetition Counter */}
        <div className="flex flex-col items-center justify-between gap-6 rounded-xl border border-white/10 bg-[#212320] p-6 sm:flex-row">
          <div className="text-center sm:text-left">
            <p className="text-xs uppercase tracking-wider text-[#A7AAA2]">
              Completed Repetitions
            </p>
            <div className="mt-1 flex items-baseline gap-2">
              <SpringNumber
                value={String(completedReps).padStart(2, "0")}
                className="font-heading text-6xl font-semibold tabular-nums text-white"
              />
              <span className="font-heading text-xl text-[#777A73]">
                / {targetRepsNum}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={() => setCompletedReps((r) => Math.max(0, r - 1))}
              className="h-11 w-11 rounded-full border-white/20 bg-transparent text-white hover:bg-white/10"
              aria-label="Undo last repetition"
            >
              <Minus className="h-4 w-4" />
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setCompletedReps(0)}
              className="text-xs text-[#A7AAA2] hover:bg-white/10 hover:text-white"
            >
              Reset
            </Button>
            <Button
              type="button"
              variant="accent"
              onClick={handleRepIncrement}
              className="h-11 rounded-full px-5 font-semibold"
            >
              <Plus className="h-4 w-4" />
              Count Rep
            </Button>
          </div>
        </div>

        {/* Rest Timer */}
        <div className="space-y-2.5 rounded-xl border border-white/10 bg-[#212320] p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Timer className="h-4 w-4 text-[#D5F16A]" />
              <span className="text-xs font-medium text-white">Rest Timer</span>
              <span className="font-heading text-lg font-semibold tabular-nums text-[#D5F16A]">
                {restSeconds}s
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setRestRunning((v) => !v)}
                className="border-white/20 bg-transparent text-white hover:bg-white/10"
              >
                {restRunning ? (
                  <>
                    <Pause className="h-3.5 w-3.5" /> Pause
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" /> Start
                  </>
                )}
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => {
                  const def = parseInt(currentExercise.rest, 10) || 60;
                  setRestRunning(false);
                  setRestTotal(def);
                  setRestSeconds(def);
                }}
                className="text-[#A7AAA2] hover:bg-white/10 hover:text-white"
                aria-label="Reset rest timer"
              >
                <RotateCcw className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <ProgressBar
            value={restTotal - restSeconds}
            max={Math.max(1, restTotal)}
            className="h-1.5 bg-white/10"
            indicatorClassName="bg-[#D5F16A]"
          />
        </div>

        {/* Audio Coach Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#212320] p-4 text-xs">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => speech.setMuted((m) => !m)}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 text-white hover:bg-white/10 cursor-pointer"
              aria-label={speech.muted ? "Unmute voice coach" : "Mute voice coach"}
            >
              {speech.muted || !speech.enabled ? (
                <VolumeX className="h-4 w-4 text-[#A7AAA2]" />
              ) : (
                <Volume2 className="h-4 w-4 text-[#D5F16A]" />
              )}
            </button>
            <div>
              <p className="font-medium text-white">Voice Coach</p>
              <p className="text-[11px] text-[#A7AAA2]">
                {speech.supported
                  ? speech.muted
                    ? "Muted"
                    : "Spoken reps & rest cues active"
                  : "Speech synthesis unavailable in this browser"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={speech.volume}
              onChange={(e) => speech.setVolume(parseFloat(e.target.value))}
              aria-label="Speech volume"
              className="w-20 accent-[#D5F16A]"
            />
            {speech.voices.length > 0 && (
              <Select
                value={speech.selectedVoiceURI}
                onChange={(e) => speech.setSelectedVoiceURI(e.target.value)}
                className="h-8 w-40 border-white/15 bg-[#171917] text-xs text-white"
                aria-label="Select voice"
              >
                {speech.voices.slice(0, 6).map((v) => (
                  <option key={v.voiceURI} value={v.voiceURI}>
                    {v.name}
                  </option>
                ))}
              </Select>
            )}
          </div>
        </div>

        {/* Voice Commands */}
        <VoiceRepCounter
          onCommand={(cmd) => {
            if (cmd === "start") setSessionPaused(false);
            else if (cmd === "pause") setSessionPaused(true);
            else if (cmd === "rest") setRestRunning(true);
            else if (cmd === "next") handleNextSetOrExercise();
            else if (cmd === "skip") handleSkipExercise();
            else if (cmd === "finish") handleFinishWorkout();
            else if (cmd === "rep") handleRepIncrement();
          }}
        />

        {/* MediaPipe Pose Rep Tracker */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-[#A7AAA2]">Pose Detection Exercise Mode:</span>
            <Select
              value={poseMode}
              onChange={(e) =>
                setPoseMode(e.target.value as SupportedPoseExercise)
              }
              className="h-8 w-44 border-white/15 bg-[#212320] text-xs text-white"
              aria-label="Pose tracking exercise"
            >
              <option value="bicep_curl">Bicep Curls</option>
              <option value="squat">Bodyweight Squats</option>
            </Select>
          </div>
          <PoseRepTracker
            exerciseType={poseMode}
            onRepDetected={handleRepIncrement}
          />
        </div>

        {/* Primary Set / Finish Controls */}
        <div className="flex flex-col gap-3 pt-2 sm:flex-row">
          <Button
            type="button"
            variant="accent"
            size="lg"
            className="flex-1 font-semibold"
            onClick={handleNextSetOrExercise}
            disabled={finishing}
          >
            {currentSet < totalSets
              ? "Complete Set & Rest"
              : currentIdx < exercises.length - 1
                ? "Next Exercise"
                : "Finish Workout"}
            <ChevronRight className="h-4 w-4" />
          </Button>
          <Button
            type="button"
            variant="outline"
            size="lg"
            onClick={handleSkipExercise}
            disabled={finishing}
            className="border-white/20 bg-transparent text-white hover:bg-white/10"
          >
            Skip Exercise
          </Button>
          <Button
            type="button"
            variant="outline"
            size="lg"
            onClick={handleFinishWorkout}
            disabled={finishing}
            className="border-white/20 bg-transparent text-white hover:bg-white/10"
          >
            Save & End
          </Button>
        </div>

        {nextExercise && (
          <p className="border-t border-white/10 pt-3 text-xs text-[#A7AAA2]">
            Up next:{" "}
            <span className="font-medium text-white">{nextExercise.name}</span>
          </p>
        )}
      </div>
    </div>
  );
}

export default function ActiveWorkoutPage() {
  return (
    <Suspense
      fallback={
        <div className="p-8 text-xs text-[#777A73]">
          Loading Live Workout Assistant...
        </div>
      }
    >
      <ActiveWorkoutInner />
    </Suspense>
  );
}
