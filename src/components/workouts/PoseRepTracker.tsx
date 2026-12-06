"use client";

import React, { useEffect, useRef, useState } from "react";
import { Camera, CameraOff, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export type SupportedPoseExercise = "bicep_curl" | "squat";

interface PoseRepTrackerProps {
  exerciseType: SupportedPoseExercise;
  onRepDetected: () => void;
}

function calculateAngle(
  a: { x: number; y: number },
  b: { x: number; y: number },
  c: { x: number; y: number }
) {
  const radians =
    Math.atan2(c.y - b.y, c.x - b.x) - Math.atan2(a.y - b.y, a.x - b.x);
  let angle = Math.abs((radians * 180.0) / Math.PI);
  if (angle > 180.0) angle = 360 - angle;
  return angle;
}

export function PoseRepTracker({
  exerciseType,
  onRepDetected,
}: PoseRepTrackerProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number | null>(null);
  const stageRef = useRef<"down" | "up">("down");
  const lastRepTimeRef = useRef<number>(0);

  const [active, setActive] = useState(false);
  const [initializing, setInitializing] = useState(false);
  const [confidence, setConfidence] = useState<number | null>(null);
  const [stageLabel, setStageLabel] = useState<string>("Waiting");
  const [error, setError] = useState<string | null>(null);

  const stopCamera = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = null;
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setActive(false);
    setConfidence(null);
    setStageLabel("Off");
  };

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  async function startCamera() {
    setError(null);
    setInitializing(true);
    try {
      if (!navigator.mediaDevices?.getUserMedia) {
        throw new Error("Camera API is not available in this browser.");
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user", width: 640, height: 480 },
        audio: false,
      });
      streamRef.current = stream;

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }

      const vision = await import("@mediapipe/tasks-vision");
      const fileset = await vision.FilesetResolver.forVisionTasks(
        "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm"
      );
      const landmarker = await vision.PoseLandmarker.createFromOptions(fileset, {
        baseOptions: {
          modelAssetPath:
            "https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task",
          delegate: "GPU",
        },
        runningMode: "VIDEO",
        numPoses: 1,
      });

      setActive(true);
      setInitializing(false);

      const detectLoop = () => {
        const video = videoRef.current;
        if (!video || !streamRef.current) return;

        if (video.readyState >= 2) {
          const result = landmarker.detectForVideo(video, performance.now());
          const landmarks = result.landmarks?.[0];

          if (landmarks && landmarks.length >= 29) {
            if (exerciseType === "bicep_curl") {
              // Right shoulder (12), elbow (14), wrist (16)
              const shoulder = landmarks[12];
              const elbow = landmarks[14];
              const wrist = landmarks[16];
              const vis = Math.min(
                shoulder.visibility ?? 0.8,
                elbow.visibility ?? 0.8,
                wrist.visibility ?? 0.8
              );
              setConfidence(Math.round(vis * 100));

              if (vis > 0.5) {
                const angle = calculateAngle(shoulder, elbow, wrist);
                if (angle > 145) {
                  stageRef.current = "down";
                  setStageLabel("Extended");
                } else if (angle < 55 && stageRef.current === "down") {
                  const now = Date.now();
                  if (now - lastRepTimeRef.current > 700) {
                    stageRef.current = "up";
                    lastRepTimeRef.current = now;
                    setStageLabel("Rep counted");
                    onRepDetected();
                  }
                }
              }
            } else {
              // Squat: Right hip (24), knee (26), ankle (28)
              const hip = landmarks[24];
              const knee = landmarks[26];
              const ankle = landmarks[28];
              const vis = Math.min(
                hip.visibility ?? 0.8,
                knee.visibility ?? 0.8,
                ankle.visibility ?? 0.8
              );
              setConfidence(Math.round(vis * 100));

              if (vis > 0.5) {
                const angle = calculateAngle(hip, knee, ankle);
                if (angle < 105) {
                  stageRef.current = "down";
                  setStageLabel("Bottom");
                } else if (angle > 160 && stageRef.current === "down") {
                  const now = Date.now();
                  if (now - lastRepTimeRef.current > 800) {
                    stageRef.current = "up";
                    lastRepTimeRef.current = now;
                    setStageLabel("Rep counted");
                    onRepDetected();
                  }
                }
              }
            }
          } else {
            setConfidence(0);
            setStageLabel("No pose");
          }
        }

        rafRef.current = requestAnimationFrame(detectLoop);
      };

      rafRef.current = requestAnimationFrame(detectLoop);
    } catch (err) {
      stopCamera();
      setInitializing(false);
      setError(
        err instanceof Error
          ? err.message
          : "Camera pose tracking unavailable. Use manual rep tracking."
      );
    }
  }

  return (
    <div className="rounded-xl border border-white/10 bg-[#212320] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-xs font-medium text-white">
            Camera Pose Tracking (Local Only)
          </p>
          <p className="text-[11px] text-[#A7AAA2]">
            Supports Bicep Curls & Bodyweight Squats. Video never leaves your
            device.
          </p>
        </div>

        {active ? (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={stopCamera}
            className="border-white/20 bg-transparent text-white hover:bg-white/10"
          >
            <CameraOff className="h-3.5 w-3.5" />
            Stop Camera
          </Button>
        ) : (
          <Button
            type="button"
            variant="accent"
            size="sm"
            onClick={startCamera}
            disabled={initializing}
          >
            {initializing ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Camera className="h-3.5 w-3.5" />
            )}
            {initializing ? "Loading Pose Model..." : "Enable Camera Tracking"}
          </Button>
        )}
      </div>

      {error && (
        <p className="rounded-lg bg-[#E45C5C]/15 px-3 py-2 text-xs text-[#f59d9d]">
          {error}
        </p>
      )}

      <div className={active ? "grid grid-cols-1 gap-3 sm:grid-cols-3" : "hidden"}>
        <video
          ref={videoRef}
          playsInline
          muted
          className="h-36 w-full rounded-lg bg-black object-cover sm:col-span-2"
        />
        <div className="flex flex-col justify-between rounded-lg border border-white/10 bg-[#171917] p-3 text-xs">
          <div>
            <p className="text-[#A7AAA2]">Confidence</p>
            <p className="mt-1 font-heading text-lg font-semibold tabular-nums text-[#D5F16A]">
              {confidence !== null ? `${confidence}%` : "—"}
            </p>
          </div>
          <div>
            <p className="text-[#A7AAA2]">State</p>
            <p className="mt-0.5 font-medium text-white">{stageLabel}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
