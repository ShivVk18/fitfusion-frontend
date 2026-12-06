"use client";

import React, { useEffect, useState } from "react";
import { toast } from "sonner";
import { Activity, Loader2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";

interface RecoveryEntry {
  id: string;
  sleepHours: number;
  soreness: number;
  fatigue: number;
  stress: number;
  hydration: number;
  recoveryScore: number;
  date: string;
}

export default function RecoveryPage() {
  const [history, setHistory] = useState<RecoveryEntry[]>([]);
  const [stats, setStats] = useState<{
    latestScore: number;
    avgSleep: number;
    status: string;
    recommendation: string;
  } | null>(null);
  const [advice, setAdvice] = useState<{
    readinessStatus?: string;
    sleepAdvice?: string;
    nutritionAdvice?: string;
    recommendations?: string[];
  } | null>(null);
  const [saving, setSaving] = useState(false);
  const [loadingAdvice, setLoadingAdvice] = useState(false);

  const [form, setForm] = useState({
    sleepHours: "7.5",
    soreness: "3",
    fatigue: "3",
    stress: "3",
    hydration: "2.5",
  });

  async function fetchRecovery() {
    try {
      const [hRes, sRes] = await Promise.all([
        fetch("/api/v1/recovery"),
        fetch("/api/v1/recovery/stats"),
      ]);
      const hJson = await hRes.json();
      const sJson = await sRes.json();
      if (hJson.success) setHistory(hJson.data || []);
      if (sJson.success) setStats(sJson.data);
    } catch {
      toast.error("Failed to load recovery data");
    }
  }

  useEffect(() => {
    fetchRecovery();
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/v1/recovery", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = await res.json();
      if (res.ok && json.success) {
        toast.success("Recovery metrics logged");
        await fetchRecovery();
      } else {
        toast.error(json.message || "Could not log recovery");
      }
    } catch {
      toast.error("Error logging recovery");
    } finally {
      setSaving(false);
    }
  }

  async function handleAdvice() {
    setLoadingAdvice(true);
    try {
      const res = await fetch("/api/v1/ai/recovery-advice", { method: "POST" });
      const json = await res.json();
      if (res.ok && json.success) {
        setAdvice(json.data);
        toast.success("Recovery guidance generated");
      }
    } catch {
      toast.error("Failed to generate recovery advice");
    } finally {
      setLoadingAdvice(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-heading text-2xl font-semibold tracking-tight text-[#171717]">
            Recovery & Readiness
          </h1>
          <p className="mt-1 text-sm text-[#555555]">
            Monitor sleep, soreness, stress, and hydration to train sustainably.
          </p>
        </div>
        <Button onClick={handleAdvice} disabled={loadingAdvice}>
          {loadingAdvice ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Sparkles className="h-4 w-4 text-[#C9F45B]" />
          )}
          Get AI Recovery Advice
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="p-4">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#858585]">
              Readiness Score
            </p>
            <div className="mt-1.5 flex items-center justify-between">
              <span className="font-heading text-2xl font-semibold tabular-nums text-[#171717]">
                {stats?.latestScore ?? 85}/100
              </span>
              <Badge variant={stats?.status === "Poor" ? "danger" : "accent"}>
                {stats?.status || "Optimal"}
              </Badge>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#858585]">
              Average Sleep
            </p>
            <p className="mt-1.5 font-heading text-2xl font-semibold tabular-nums text-[#171717]">
              {stats?.avgSleep ?? 7.5} hrs
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#858585]">
              Guidance
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-[#555555]">
              {stats?.recommendation}
            </p>
          </CardContent>
        </Card>
      </div>

      {advice && (
        <Card className="bg-[#F5F5F3]/60">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">{advice.readinessStatus}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-xs text-[#555555]">
            <p><strong className="text-[#171717]">Sleep:</strong> {advice.sleepAdvice}</p>
            <p><strong className="text-[#171717]">Hydration & Nutrition:</strong> {advice.nutritionAdvice}</p>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Log Today&apos;s Recovery</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <Label>Sleep (hours)</Label>
                  <Input
                    type="number"
                    step="0.5"
                    value={form.sleepHours}
                    onChange={(e) => setForm((f) => ({ ...f, sleepHours: e.target.value }))}
                  />
                </div>
                <div className="space-y-1">
                  <Label>Hydration (L)</Label>
                  <Input
                    type="number"
                    step="0.1"
                    value={form.hydration}
                    onChange={(e) => setForm((f) => ({ ...f, hydration: e.target.value }))}
                  />
                </div>
                <div className="space-y-1">
                  <Label>Soreness (1-10)</Label>
                  <Input
                    type="number"
                    min="1"
                    max="10"
                    value={form.soreness}
                    onChange={(e) => setForm((f) => ({ ...f, soreness: e.target.value }))}
                  />
                </div>
                <div className="space-y-1">
                  <Label>Fatigue (1-10)</Label>
                  <Input
                    type="number"
                    min="1"
                    max="10"
                    value={form.fatigue}
                    onChange={(e) => setForm((f) => ({ ...f, fatigue: e.target.value }))}
                  />
                </div>
              </div>
              <div className="space-y-1">
                <Label>Stress (1-10)</Label>
                <Input
                  type="number"
                  min="1"
                  max="10"
                  value={form.stress}
                  onChange={(e) => setForm((f) => ({ ...f, stress: e.target.value }))}
                />
              </div>
              <Button type="submit" className="w-full" disabled={saving}>
                <Activity className="h-4 w-4" />
                {saving ? "Saving..." : "Log Recovery"}
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Recent Check-ins</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {history.length === 0 ? (
              <p className="py-8 text-center text-xs text-[#858585]">
                No recovery entries recorded yet.
              </p>
            ) : (
              history.slice(0, 5).map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between rounded-lg border border-[#E8E8E5] px-3.5 py-2.5 text-xs"
                >
                  <div>
                    <p className="font-medium text-[#171717]">{item.date}</p>
                    <p className="text-[#858585]">
                      {item.sleepHours}h sleep · {item.hydration}L water
                    </p>
                  </div>
                  <Badge variant="secondary">{item.recoveryScore}/100</Badge>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
