"use client";

import React, { useEffect, useState } from "react";
import { toast } from "sonner";
import { Loader2, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";

const SECTIONS = [
  { id: "profile", label: "Personal Profile" },
  { id: "body", label: "Body Metrics" },
  { id: "goals", label: "Fitness & Training" },
  { id: "health", label: "Health Considerations" },
] as const;

type SectionId = (typeof SECTIONS)[number]["id"];

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState<SectionId>("profile");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    firstName: "",
    secondName: "",
    username: "",
    email: "",
    age: "",
    gender: "",
    weight: "",
    height: "",
    fitnessGoal: "Muscle Growth",
    experienceLevel: "Intermediate",
    injuries: "",
  });

  useEffect(() => {
    fetch("/api/v1/profile")
      .then((r) => r.json())
      .then((json) => {
        if (json.success && json.data) {
          const d = json.data;
          setForm({
            firstName: d.firstName || "",
            secondName: d.secondName || "",
            username: d.username || "",
            email: d.email || "",
            age: d.age || "",
            gender: d.gender || "",
            weight: d.weight || "",
            height: d.height || "",
            fitnessGoal: d.fitnessGoal || "Muscle Growth",
            experienceLevel: d.experienceLevel || "Intermediate",
            injuries: d.injuries || "",
          });
        }
      })
      .catch(() => toast.error("Failed to load profile"))
      .finally(() => setLoading(false));
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/v1/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = await res.json();
      if (res.ok && json.success) {
        toast.success("Preferences saved");
      } else {
        toast.error(json.message || "Could not update profile");
      }
    } catch {
      toast.error("Error updating profile");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-semibold tracking-tight text-[#191A18]">
          Settings &amp; Preferences
        </h1>
        <p className="mt-1 text-sm text-[#777A73]">
          Manage your profile, body metrics, training goals, and health notes.
        </p>
      </div>

      {loading ? (
        <Skeleton className="h-80" />
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Section Tabs */}
          <aside className="space-y-1 lg:col-span-3">
            {SECTIONS.map((sec) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => setActiveSection(sec.id)}
                className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-xs font-medium transition-colors cursor-pointer ${
                  activeSection === sec.id
                    ? "bg-white text-[#191A18] border border-[#E8E9E3]"
                    : "text-[#777A73] hover:text-[#191A18]"
                }`}
              >
                <span>{sec.label}</span>
                {activeSection === sec.id && (
                  <span className="h-1.5 w-1.5 rounded-full bg-[#D5F36A]" />
                )}
              </button>
            ))}
          </aside>

          {/* Right Form Panel */}
          <form onSubmit={handleSubmit} className="space-y-4 lg:col-span-9">
            {activeSection === "profile" && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Personal Profile</CardTitle>
                  <CardDescription>
                    Your identity and account contact details.
                  </CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label>First name</Label>
                    <Input
                      value={form.firstName}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, firstName: e.target.value }))
                      }
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Last name</Label>
                    <Input
                      value={form.secondName}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, secondName: e.target.value }))
                      }
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Username</Label>
                    <Input
                      value={form.username}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, username: e.target.value }))
                      }
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Email</Label>
                    <Input
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, email: e.target.value }))
                      }
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Age</Label>
                    <Input
                      type="number"
                      value={form.age}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, age: e.target.value }))
                      }
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Gender (optional)</Label>
                    <Select
                      value={form.gender}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, gender: e.target.value }))
                      }
                    >
                      <option value="">Prefer not to say</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </Select>
                  </div>
                </CardContent>
              </Card>
            )}

            {activeSection === "body" && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Body Metrics</CardTitle>
                  <CardDescription>
                    Baseline anthropometric measurements for calculations.
                  </CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label>Current Weight (kg)</Label>
                    <Input
                      type="number"
                      step="0.1"
                      value={form.weight}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, weight: e.target.value }))
                      }
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Height (cm)</Label>
                    <Input
                      type="number"
                      value={form.height}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, height: e.target.value }))
                      }
                    />
                  </div>
                </CardContent>
              </Card>
            )}

            {activeSection === "goals" && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">
                    Fitness Goals &amp; Training
                  </CardTitle>
                  <CardDescription>
                    Used by the workout generator and AI Coach.
                  </CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label>Primary Fitness Goal</Label>
                    <Select
                      value={form.fitnessGoal}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, fitnessGoal: e.target.value }))
                      }
                    >
                      <option value="Strength Training">Strength Training</option>
                      <option value="Muscle Growth">Muscle Growth</option>
                      <option value="Fat Loss">Fat Loss</option>
                      <option value="Endurance">Endurance</option>
                      <option value="General Fitness">General Fitness</option>
                    </Select>
                  </div>
                  <div className="space-y-1.5">
                    <Label>Experience Level</Label>
                    <Select
                      value={form.experienceLevel}
                      onChange={(e) =>
                        setForm((f) => ({
                          ...f,
                          experienceLevel: e.target.value,
                        }))
                      }
                    >
                      <option value="Beginner">Beginner</option>
                      <option value="Intermediate">Intermediate</option>
                      <option value="Advanced">Advanced</option>
                    </Select>
                  </div>
                </CardContent>
              </Card>
            )}

            {activeSection === "health" && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">
                    Health Considerations
                  </CardTitle>
                  <CardDescription>
                    Injuries or mobility limitations to respect when generating
                    plans.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-1.5">
                    <Label>Injuries or Limitations</Label>
                    <Textarea
                      placeholder="e.g., Mild lower back sensitivity, avoid heavy conventional deadlifts"
                      value={form.injuries}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, injuries: e.target.value }))
                      }
                    />
                  </div>
                </CardContent>
              </Card>
            )}

            <div className="flex justify-end">
              <Button type="submit" disabled={saving}>
                {saving ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Save className="h-4 w-4" />
                )}
                {saving ? "Saving..." : "Save Preferences"}
              </Button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
