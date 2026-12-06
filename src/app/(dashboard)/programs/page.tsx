"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { toast } from "sonner";
import { Check, Loader2 } from "lucide-react";
import { PROGRAMS_CATALOG, type ProgramTemplate } from "@/lib/programs-catalog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function DashboardProgramsPage() {
  const router = useRouter();
  const [adoptingSlug, setAdoptingSlug] = useState<string | null>(null);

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
      <div>
        <h1 className="font-heading text-2xl font-semibold tracking-tight text-[#171917]">
          Program Library
        </h1>
        <p className="mt-1 text-sm text-[#777A73]">
          Adopt a structured training program into your active workouts.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {PROGRAMS_CATALOG.map((program) => (
          <Card key={program.slug} className="flex flex-col overflow-hidden">
            <div className="relative aspect-[16/10] w-full bg-[#F0F1EC]">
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
                  <span className="text-[#777A73]">{program.duration}</span>
                </div>
                <h2 className="mt-3 font-heading text-base font-semibold text-[#171917]">
                  {program.name}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[#777A73]">
                  {program.description}
                </p>
                <p className="mt-3 text-[11px] text-[#777A73]">
                  {program.days.length} template day{program.days.length > 1 ? "s" : ""} ·{" "}
                  {program.splitType}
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
                  <Check className="h-3.5 w-3.5 text-[#D5F16A]" />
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
