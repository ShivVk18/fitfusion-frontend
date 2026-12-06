"use client";

import React, { useEffect, useState } from "react";
import { toast } from "sonner";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Loader2, Plus, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";

interface ProgressRecord {
  id: string;
  weight: string;
  bodyFat: string | null;
  chest: string | null;
  waist: string | null;
  biceps: string | null;
  date: string;
}

interface ProgressStats {
  totalEntries: number;
  weightTrend: string;
  weeklyChange: number;
  plateau: boolean;
  recommendations: string[];
}

export default function ProgressPage() {
  const [records, setRecords] = useState<ProgressRecord[]>([]);
  const [stats, setStats] = useState<ProgressStats | null>(null);
  const [aiAnalysis, setAiAnalysis] = useState<{
    summary?: string;
    plateauAnalysis?: string;
    actionableTips?: string[];
  } | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [range, setRange] = useState<"7d" | "30d" | "3m" | "6m" | "1y">("3m");

  const [form, setForm] = useState({
    weight: "",
    bodyFat: "",
    chest: "",
    waist: "",
    biceps: "",
    date: new Date().toISOString().split("T")[0],
  });

  async function fetchProgress() {
    try {
      const [recRes, statRes] = await Promise.all([
        fetch("/api/v1/progress"),
        fetch("/api/v1/progress/stats"),
      ]);
      const recJson = await recRes.json();
      const statJson = await statRes.json();
      if (recJson.success) setRecords(recJson.data || []);
      if (statJson.success) setStats(statJson.data);
    } catch {
      toast.error("Failed to load progress data");
    }
  }

  useEffect(() => {
    fetchProgress();
  }, []);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!form.weight) {
      toast.error("Please enter your weight");
      return;
    }
    setSaving(true);
    try {
      const res = await fetch("/api/v1/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          weight: form.weight,
          bodyFat: form.bodyFat || undefined,
          chest: form.chest || undefined,
          waist: form.waist || undefined,
          biceps: form.biceps || undefined,
          date: form.date,
        }),
      });
      const json = await res.json();
      if (res.ok && json.success) {
        toast.success("Progress logged");
        setForm((f) => ({ ...f, weight: "", bodyFat: "", chest: "", waist: "", biceps: "" }));
        await fetchProgress();
      } else {
        toast.error(json.message || "Could not log progress");
      }
    } catch {
      toast.error("Error saving progress");
    } finally {
      setSaving(false);
    }
  }

  async function handleAnalyze() {
    setAnalyzing(true);
    try {
      const res = await fetch("/api/v1/ai/progress-analysis", { method: "POST" });
      const json = await res.json();
      if (res.ok && json.success) {
        setAiAnalysis(json.data);
        toast.success("Progress analysis updated");
      }
    } catch {
      toast.error("Failed to run AI analysis");
    } finally {
      setAnalyzing(false);
    }
  }

  const rangeDays =
    range === "7d" ? 7 : range === "30d" ? 30 : range === "3m" ? 90 : range === "6m" ? 180 : 365;
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - rangeDays);

  const chartData = records
    .filter((r) => new Date(r.date) >= cutoff)
    .map((r) => ({
      date: r.date,
      weight: parseFloat(r.weight) || 0,
      waist: parseFloat(r.waist || "0") || null,
    }));

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-heading text-2xl font-semibold tracking-tight text-[#171717]">
            Progress & Analytics
          </h1>
          <p className="mt-1 text-sm text-[#555555]">
            Track weight trends, body measurements, and plateau detection.
          </p>
        </div>
        <Button onClick={handleAnalyze} disabled={analyzing}>
          {analyzing ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Sparkles className="h-4 w-4 text-[#C9F45B]" />
          )}
          Analyze with AI
        </Button>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#858585]">
              Weight Trend
            </p>
            <p className="mt-1.5 font-heading text-xl font-semibold text-[#171717]">
              {stats?.weightTrend || "No data"}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#858585]">
              Weekly Change
            </p>
            <p className="mt-1.5 font-heading text-xl font-semibold tabular-nums text-[#171717]">
              {stats ? `${stats.weeklyChange} kg/wk` : "—"}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#858585]">
              Plateau Status
            </p>
            <div className="mt-2">
              <Badge variant={stats?.plateau ? "danger" : "success"}>
                {stats?.plateau ? "Plateau Detected" : "Progressing"}
              </Badge>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#858585]">
              Total Check-ins
            </p>
            <p className="mt-1.5 font-heading text-xl font-semibold tabular-nums text-[#171717]">
              {stats?.totalEntries ?? 0}
            </p>
          </CardContent>
        </Card>
      </div>

      {aiAnalysis && (
        <Card className="border-[#171717]/20 bg-[#F5F5F3]/50">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">AI Progress Interpretation</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-xs text-[#555555]">
            <p className="text-sm text-[#171717]">{aiAnalysis.summary}</p>
            {aiAnalysis.plateauAnalysis && <p>{aiAnalysis.plateauAnalysis}</p>}
            {Array.isArray(aiAnalysis.actionableTips) && (
              <ul className="space-y-1 pt-1">
                {aiAnalysis.actionableTips.map((tip, i) => (
                  <li key={i}>• {tip}</li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {/* Chart */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-base">Weight History (kg)</CardTitle>
            <div className="inline-flex rounded-lg border border-[#E8E9E3] bg-[#F7F7F3] p-0.5 text-[11px]">
              {(["7d", "30d", "3m", "6m", "1y"] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRange(r)}
                  className={`rounded-md px-2 py-1 font-medium transition-colors cursor-pointer ${
                    range === r
                      ? "bg-white text-[#191A18]"
                      : "text-[#777A73] hover:text-[#191A18]"
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </CardHeader>
          <CardContent>
            {chartData.length < 1 ? (
              <div className="flex h-60 items-center justify-center rounded-lg border border-dashed border-[#E8E8E5] text-xs text-[#858585]">
                Log your weight on the right to start plotting your history.
              </div>
            ) : (
              <div className="h-60 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid stroke="#E8E8E5" strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="date" tick={{ fontSize: 11, fill: "#858585" }} axisLine={false} tickLine={false} />
                    <YAxis domain={["auto", "auto"]} tick={{ fontSize: 11, fill: "#858585" }} axisLine={false} tickLine={false} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#171717",
                        border: "none",
                        borderRadius: "8px",
                        color: "#FFFFFF",
                        fontSize: "12px",
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="weight"
                      stroke="#171717"
                      strokeWidth={2}
                      dot={{ r: 3, fill: "#C9F45B", stroke: "#171717", strokeWidth: 1.5 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Log Form */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Log Check-in</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleAdd} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <Label>Weight (kg) *</Label>
                  <Input
                    type="number"
                    step="0.1"
                    placeholder="74.5"
                    value={form.weight}
                    onChange={(e) => setForm((f) => ({ ...f, weight: e.target.value }))}
                    required
                  />
                </div>
                <div className="space-y-1">
                  <Label>Body Fat (%)</Label>
                  <Input
                    type="number"
                    step="0.1"
                    placeholder="16.0"
                    value={form.bodyFat}
                    onChange={(e) => setForm((f) => ({ ...f, bodyFat: e.target.value }))}
                  />
                </div>
                <div className="space-y-1">
                  <Label>Chest (cm)</Label>
                  <Input
                    type="number"
                    step="0.1"
                    value={form.chest}
                    onChange={(e) => setForm((f) => ({ ...f, chest: e.target.value }))}
                  />
                </div>
                <div className="space-y-1">
                  <Label>Waist (cm)</Label>
                  <Input
                    type="number"
                    step="0.1"
                    value={form.waist}
                    onChange={(e) => setForm((f) => ({ ...f, waist: e.target.value }))}
                  />
                </div>
              </div>
              <div className="space-y-1">
                <Label>Date</Label>
                <Input
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
                />
              </div>
              <Button type="submit" className="w-full" disabled={saving}>
                <Plus className="h-4 w-4" />
                {saving ? "Saving..." : "Record Progress"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
