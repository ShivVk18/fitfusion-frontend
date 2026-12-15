"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { AtSign, Mail, User } from "lucide-react";
import { AuthCard } from "@/components/auth/AuthCard";
import { FormError, IconInput, PasswordInput, StrengthMeter } from "@/components/auth/fields";
import { ArrowDot, Button } from "@/components/ui/button";
import { Field } from "@/components/ui/label";
import { api, errorText } from "@/lib/api-client";

export function RegisterForm() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [password, setPassword] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const body = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    setBusy(true);
    setError(null);
    try {
      await api("/auth/signup", { method: "POST", body });
    } catch (err) {
      setError(errorText(err));
      setBusy(false);
      return;
    }
    try {
      await api("/auth/login", {
        method: "POST",
        body: { signInType: 1, email: body.email, password: body.password },
      });
      router.push("/settings");
      router.refresh();
    } catch {
      toast("Account made. Please log in.");
      router.push("/login");
    }
  }

  return (
    <AuthCard
      title="Start free"
      text="No card, no trial. It just stays free."
      footer={
        <p>
          Already have one?{" "}
          <Link href="/login" className="text-ink inline-flex min-h-11 items-center font-semibold underline decoration-line underline-offset-4 hover:decoration-current">
            Log in
          </Link>
        </p>
      }
    >
      <form onSubmit={submit} className="mt-7 space-y-4">
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="First name">
            <IconInput icon={User} name="firstName" autoComplete="given-name" placeholder="Aarav" required />
          </Field>
          <Field label="Last name">
            <IconInput icon={User} name="secondName" autoComplete="family-name" placeholder="Sharma" />
          </Field>
        </div>
        <Field label="Username">
          <IconInput icon={AtSign} name="username" autoComplete="username" minLength={3} placeholder="aarav_lifts" required />
        </Field>
        <Field label="Email">
          <IconInput icon={Mail} name="email" type="email" autoComplete="email" placeholder="you@college.in" required />
        </Field>
        <label className="block space-y-1.5">
          <span className="label block text-muted">Password</span>
          <PasswordInput name="password" autoComplete="new-password" minLength={6} placeholder="At least 6 characters" onValue={setPassword} required />
          <StrengthMeter password={password} />
        </label>
        <FormError message={error} />
        <Button type="submit" variant="lime" className="w-full pr-2" disabled={busy}>
          <span className="flex-1 pl-9">{busy ? "Making your account..." : "Make my account"}</span>
          <ArrowDot />
        </Button>
        <p className="text-center text-sm text-muted">No ads. No paywall. Your data stays yours.</p>
      </form>
    </AuthCard>
  );
}
