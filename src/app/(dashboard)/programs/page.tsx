"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { toast } from "sonner";
import { Check, Loader2 } from "lucide-react";
import { PROGRAMS_CATALOG, type ProgramTemplate } from "@/lib/programs-catalog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select } from "@/components/ui/select";

export default function DashboardProgramsPage() {
  const router = useRouter();
  const [adoptingSlug, setAdoptingSlug] = useState<string | null>(null);
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [levelFilter, setLevelFilter] = useState("All");

  const filtered = useMemo(() => {
    return PROGRAMS_CATALOG.filter((p) => {
      const matchCat =
        categoryFilter === "All" || p.category === categoryFilter;
      const matchLvl =
        levelFilter === "All" || p.difficulty === levelFilter;
      return matchCat && matchLvl;
    });
  }, [categoryFilter, levelFilter]);

  async function handleAdopt(program: ProgramTemplate) {
    setAdoptingSlug(program.slug);
    try {
      const res = await fetch("/api/v1/workout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          planName: program.name,
          splitType: program.splitType,
          duration: program.duration,
          createdByAI: false,
          days: program.days,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        toast.error(json.message || "Could not add program");
        return;
      }
      toast.success(`${program.name} added to your workouts`);
      router.push(`/workouts/${json.data.id}`);
    } catch {
      toast.error("Failed to adopt program");
    } finally {
      setAdoptingSlug(null);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-heading text-2xl font-semibold tracking-tight text-[#171916]">
            Program Library
          </h1>
          <p className="mt-1 text-sm text-[#858780]">
            Filter by goal or experience level and adopt a structured split.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="w-36">
            <Select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              aria-label="Filter by goal"
            >
              <option value="All">All Goals</option>
              <option value="Strength">Strength</option>
              <option value="Hypertrophy">Hypertrophy</option>
              <option value="Metabolic">Fat Loss</option>
              <option value="Foundation">Beginner</option>
              <option value="Mobility">Mobility</option>
            </Select>
          </div>
          <div className="w-36">
            <Select
              value={levelFilter}
              onChange={(e) => setLevelFilter(e.target.value)}
              aria-label="Filter by level"
            >
              <option value="All">All Levels</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="All Levels">Open</option>
            </Select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((program) => (
          <Card key={program.slug} className="flex flex-col overflow-hidden">
            <div className="relative aspect-[16/10] w-full bg-[#F0F1EB]">
              <Image
                src={program.image}
                alt={program.name}
                fill
                className="object-cover"
              />
            </div>
            <CardContent className="flex flex-1 flex-col justify-between p-5">
              <div>
                <div className="flex items-center justify-between text-xs">
                  <Badge variant="secondary">{program.difficulty}</Badge>
                  <span className="text-[#858780]">{program.duration}</span>
                </div>
                <h2 className="mt-3 font-heading text-base font-semibold text-[#171916]">
                  {program.name}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[#858780]">
                  {program.description}
                </p>
                <p className="mt-3 text-[11px] text-[#858780]">
                  {program.days.length} template day
                  {program.days.length > 1 ? "s" : ""} · {program.splitType}
                </p>
              </div>
              <Button
                className="mt-4 w-full"
                size="sm"
                onClick={() => handleAdopt(program)}
                disabled={adoptingSlug === program.slug}
              >
                {adoptingSlug === program.slug ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Check className="h-3.5 w-3.5 text-[#D5F36A]" />
                )}
                Add to My Workouts
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
