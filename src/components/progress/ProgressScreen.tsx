"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { Share2 } from "lucide-react";
import { toast } from "sonner";
import { Segmented } from "@/components/app/Segmented";
import { Button } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Field } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { api, errorText, fetchSignedIn } from "@/lib/api-client";
import { istDay } from "@/lib/dates";

const WeightChart = dynamic(
  () => import("@/components/progress/WeightChart").then((m) => m.WeightChart),
  { ssr: false, loading: () => <Skeleton className="h-64" /> }
);

const RANGES = [
  { id: "30", label: "1 month" },
  { id: "90", label: "3 months" },
  { id: "365", label: "1 year" },
] as const;

export function ShareButton() {
  const [busy, setBusy] = useState(false);

  async function share() {
    setBusy(true);
    try {
      const res = await fetchSignedIn("/api/v1/share/progress");
      if (!res.ok) throw new Error("Could not make your card. Please try again.");
      const file = new File([await res.blob()], "fitfusion-progress.png", { type: "image/png" });
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file], title: "My FitFusion streak" });
      } else {
        const url = URL.createObjectURL(file);
        Object.assign(document.createElement("a"), { href: url, download: file.name }).click();
        window.setTimeout(() => URL.revokeObjectURL(url), 10_000);
        toast.success("Card downloaded");
      }
    } catch (error) {
      // Closing the share sheet is not an error.
      if (!(error instanceof DOMException && error.name === "AbortError")) {
        toast.error(errorText(error));
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <Button disabled={busy} onClick={() => void share()}>
      <Share2 aria-hidden /> {busy ? "Making card..." : "Share my card"}
    </Button>
  );
}

export function WeightSection({ weights }: { weights: Array<{ date: string; weight: number }> }) {
  const router = useRouter();
  const [range, setRange] = useState<(typeof RANGES)[number]["id"]>("90");
  const [saving, setSaving] = useState(false);
  const since = istDay(Number(range));
  const points = weights.filter((w) => w.date >= since);

  async function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const body = Object.fromEntries(
      [...new FormData(form)].filter(([, value]) => String(value).trim() !== "")
    );
    setSaving(true);
    try {
      await api("/progress", { method: "POST", body });
      toast.success("Saved");
      form.reset();
      router.refresh();
    } catch (error) {
      toast.error(errorText(error));
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="grid items-start gap-4 bento:grid-cols-[1fr_340px]">
      <Card className="min-w-0 hover:translate-none">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <CardTitle>Your weight</CardTitle>
          <Segmented label="Time range" options={RANGES} value={range} onChange={setRange} className="bg-chip" />
        </div>
        {points.length === 0 ? (
          <p className="grid h-64 place-items-center text-center text-muted">
            No weigh-ins in this time. Add one and the line starts here.
          </p>
        ) : (
          <WeightChart points={points} />
        )}
      </Card>
      <Card className="hover:translate-none">
        <CardTitle>Weigh in</CardTitle>
        <form onSubmit={save} className="mt-5 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <Field label="Weight (kg)">
              <Input name="weight" type="number" inputMode="decimal" step="0.1" min={20} max={300} required className="num" />
            </Field>
            <Field label="Waist (cm)">
              <Input name="waist" type="number" inputMode="decimal" step="0.1" min={30} max={250} className="num" />
            </Field>
            <Field label="Chest (cm)">
              <Input name="chest" type="number" inputMode="decimal" step="0.1" min={30} max={250} className="num" />
            </Field>
            <Field label="Biceps (cm)">
              <Input name="biceps" type="number" inputMode="decimal" step="0.1" min={10} max={100} className="num" />
            </Field>
          </div>
          <Field label="Date">
            <Input name="date" type="date" defaultValue={istDay()} max={istDay()} required className="num" />
          </Field>
          <Button type="submit" variant="outline" className="w-full" disabled={saving}>
            {saving ? "Saving..." : "Save"}
          </Button>
          <p className="text-sm text-muted">Only weight is needed. Same time of day works best.</p>
        </form>
      </Card>
    </section>
  );
}

interface Analysis {
  summary?: string;
  plateauAnalysis?: string;
  actionableTips?: string[];
}

export function AnalysisSection({ enabled }: { enabled: boolean }) {
  const [busy, setBusy] = useState(false);
  const [analysis, setAnalysis] = useState<Analysis | null>(null);

  async function analyse() {
    setBusy(true);
    try {
      setAnalysis(await api<Analysis>("/ai/progress-analysis", { method: "POST" }));
    } catch (error) {
      toast.error(errorText(error));
    } finally {
      setBusy(false);
    }
  }

  return (
    <Card as="section">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <CardTitle>What does it mean?</CardTitle>
          <p className="mt-2 text-muted">
            {enabled ? "Let the coach read your weigh-ins." : "Weigh in twice first, then the coach can read the trend."}
          </p>
        </div>
        <Button variant="outline" disabled={busy || !enabled} onClick={() => void analyse()}>
          {busy ? "Reading..." : "Explain my progress"}
        </Button>
      </div>
      {analysis && (
        <div role="status" className="mt-5 space-y-3 border-t border-line pt-5">
          <p className="text-lg font-semibold">{analysis.summary}</p>
          {analysis.plateauAnalysis && <p>{analysis.plateauAnalysis}</p>}
          {Array.isArray(analysis.actionableTips) && (
            <ul className="list-disc space-y-1 pl-5">
              {analysis.actionableTips.map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
          )}
        </div>
      )}
    </Card>
  );
}
