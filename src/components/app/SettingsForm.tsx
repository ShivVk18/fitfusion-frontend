"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Field } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { api, errorText } from "@/lib/api-client";

type ProfileForm = Record<
  | "firstName"
  | "secondName"
  | "username"
  | "email"
  | "age"
  | "gender"
  | "weight"
  | "height"
  | "fitnessGoal"
  | "experienceLevel"
  | "injuries",
  string
>;

export function SettingsForm({ initial }: { initial: ProfileForm }) {
  const router = useRouter();
  const [form, setForm] = useState(initial);
  const [saving, setSaving] = useState(false);

  const bind = (key: keyof ProfileForm) => ({
    value: form[key],
    onChange: (e: { target: { value: string } }) => setForm({ ...form, [key]: e.target.value }),
  });

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      await api("/profile", { method: "PUT", body: form });
      toast.success("Saved");
      router.refresh();
    } catch (error) {
      toast.error(errorText(error));
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={save} className="space-y-5">
      <Card as="section" className="hover:translate-none">
        <CardTitle>Your training</CardTitle>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <Field label="Goal">
            <Select {...bind("fitnessGoal")}>
              <option value="">Pick one</option>
              <option value="Muscle Growth">Build muscle</option>
              <option value="Fat Loss">Lose fat</option>
              <option value="Strength Training">Get stronger</option>
              <option value="Endurance">Better stamina</option>
              <option value="General Fitness">Stay fit</option>
            </Select>
          </Field>
          <Field label="Experience">
            <Select {...bind("experienceLevel")}>
              <option value="">Pick one</option>
              <option value="Beginner">New to the gym</option>
              <option value="Intermediate">6 months or more</option>
              <option value="Advanced">2 years or more</option>
            </Select>
          </Field>
          <Field label="Weight (kg)">
            <Input type="number" inputMode="decimal" step="0.1" min={20} max={300} className="num" {...bind("weight")} />
          </Field>
          <Field label="Height (cm)">
            <Input type="number" inputMode="decimal" min={90} max={250} className="num" {...bind("height")} />
          </Field>
          <Field
            label="Injuries or limits"
            hint="Plans will avoid these areas. For pain, see a doctor first."
            className="sm:col-span-2"
          >
            <Textarea maxLength={500} placeholder="Bad left knee" {...bind("injuries")} />
          </Field>
        </div>
        <p className="mt-5">
          <Link href="/programs" className="inline-flex min-h-11 items-center font-semibold underline decoration-line underline-offset-4 hover:decoration-current">
            Change your gym equipment
          </Link>
        </p>
      </Card>

      <Card as="section" className="hover:translate-none">
        <CardTitle>About you</CardTitle>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <Field label="First name">
            <Input autoComplete="given-name" {...bind("firstName")} />
          </Field>
          <Field label="Last name">
            <Input autoComplete="family-name" {...bind("secondName")} />
          </Field>
          <Field label="Username">
            <Input required minLength={3} autoComplete="username" {...bind("username")} />
          </Field>
          <Field label="Email">
            <Input required type="email" autoComplete="email" {...bind("email")} />
          </Field>
          <Field label="Age">
            <Input type="number" inputMode="numeric" min={13} max={100} className="num" {...bind("age")} />
          </Field>
          <Field label="Gender (optional)">
            <Select {...bind("gender")}>
              <option value="">Prefer not to say</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </Select>
          </Field>
        </div>
      </Card>

      <Button type="submit" disabled={saving}>
        {saving ? "Saving..." : "Save changes"}
      </Button>
    </form>
  );
}
