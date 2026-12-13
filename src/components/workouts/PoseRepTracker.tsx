"use client";

import { useEffect, useRef, useState } from "react";
import { Camera, CameraOff } from "lucide-react";
import { Button } from "@/components/ui/button";

export type PoseExercise = "bicep_curl" | "squat";

interface Point {
  x: number;
  y: number;
  visibility?: number;
}

/** Body points (MediaPipe numbering) for the joint we watch, and when a rep starts and ends. */
const JOINTS = {
  // Right shoulder, elbow, wrist. Arm straight, then curled.
  bicep_curl: { points: [12, 14, 16], begins: (a: number) => a > 145, ends: (a: number) => a < 55 },
  // Right hip, knee, ankle. Down low, then standing.
  squat: { points: [24, 26, 28], begins: (a: number) => a < 105, ends: (a: number) => a > 160 },
} as const;

/** Must match the installed @mediapipe/tasks-vision version. */
const WASM_URL = "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.3.0/wasm";
const MODEL_URL =
  "https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task";
const MIN_MS_BETWEEN_REPS = 700;

function angleAt(a: Point, b: Point, c: Point) {
  const radians = Math.atan2(c.y - b.y, c.x - b.x) - Math.atan2(a.y - b.y, a.x - b.x);
  const angle = Math.abs((radians * 180) / Math.PI);
  return angle > 180 ? 360 - angle : angle;
}

/** Counts curls and squats from the camera. Video stays on the device. */
export function PoseRepTracker({
  exercise,
  onRep,
}: {
  exercise: PoseExercise;
  onRep: () => void;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const stopRef = useRef<(() => void) | null>(null);
  const latest = useRef(onRep);
  const [status, setStatus] = useState<"off" | "starting" | "on">("off");
  const [seen, setSeen] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    latest.current = onRep;
  });
  useEffect(() => () => stopRef.current?.(), []);

  async function start() {
    setError(null);
    setStatus("starting");
    let stream: MediaStream | null = null;
    let frame = 0;
    let stopped = false;
    stopRef.current = () => {
      stopped = true;
      cancelAnimationFrame(frame);
      stream?.getTracks().forEach((t) => t.stop());
      stopRef.current = null;
    };

    try {
      stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user", width: 640, height: 480 },
      });
      const el = video.current;
      if (stopped || !el) {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }
      el.srcObject = stream;
      await el.play();

      const vision = await import("@mediapipe/tasks-vision");
      const landmarker = await vision.PoseLandmarker.createFromOptions(
        await vision.FilesetResolver.forVisionTasks(WASM_URL),
        {
          baseOptions: { modelAssetPath: MODEL_URL, delegate: "GPU" },
          runningMode: "VIDEO",
          numPoses: 1,
        }
      );
      if (stopped) return landmarker.close();
      setStatus("on");

      const { points, begins, ends } = JOINTS[exercise];
      let started = false;
      let lastRep = 0;
      const look = () => {
        if (stopped) return landmarker.close();
        if (el.readyState >= 2) {
          const body = landmarker.detectForVideo(el, performance.now()).landmarks?.[0];
          const joint = points.map((p) => body?.[p]);
          const visible = joint.every((p) => p && (p.visibility ?? 1) > 0.5);
          setSeen(visible);
          if (visible) {
            const angle = angleAt(joint[0]!, joint[1]!, joint[2]!);
            if (begins(angle)) started = true;
            else if (ends(angle) && started && Date.now() - lastRep > MIN_MS_BETWEEN_REPS) {
              started = false;
              lastRep = Date.now();
              latest.current();
            }
          }
        }
        frame = requestAnimationFrame(look);
      };
      look();
    } catch {
      stopRef.current?.();
      setStatus("off");
      setError("The camera could not start. Allow it in your browser, or count with the button.");
    }
  }

  return (
    <div className="space-y-3 border-t-2 border-dashed border-edge pt-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="min-w-52 flex-1">
          <span className="font-bold">Count with the camera.</span>{" "}
          <span className="text-muted">
            {status === "on"
              ? seen
                ? "I can see you. Go."
                : "Step back so I can see your right side."
              : "The video never leaves your phone."}
          </span>
        </p>
        <Button
          variant="outline"
          size="sm"
          disabled={status === "starting"}
          onClick={() => {
            if (status === "on") {
              stopRef.current?.();
              setStatus("off");
            } else {
              void start();
            }
          }}
        >
          {status === "on" ? <CameraOff aria-hidden /> : <Camera aria-hidden />}
          {status === "on" ? "Stop camera" : status === "starting" ? "Starting..." : "Use camera"}
        </Button>
      </div>
      {error && (
        <p role="alert" className="font-bold">
          {error}
        </p>
      )}
      <video
        ref={video}
        playsInline
        muted
        aria-label="Your camera"
        className={
          status === "off"
            ? "hidden"
            : "aspect-video w-full -scale-x-100 rounded-tile border-2 border-edge object-cover"
        }
      />
    </div>
  );
}
