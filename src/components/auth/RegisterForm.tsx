"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Field } from "@/components/ui/label";
import { api, errorText } from "@/lib/api-client";

export function RegisterForm() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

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
    <Card className="hover:translate-none sm:p-8">
      <h1 className="text-4xl">Start free</h1>
      <p className="mt-3 text-muted">No card, no trial. It just stays free.</p>
      <form onSubmit={submit} className="mt-8 space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <Field label="First name">
            <Input name="firstName" autoComplete="given-name" required />
          </Field>
          <Field label="Last name">
            <Input name="secondName" autoComplete="family-name" />
          </Field>
        </div>
        <Field label="Username">
          <Input name="username" autoComplete="username" minLength={3} required />
        </Field>
        <Field label="Email">
          <Input name="email" type="email" autoComplete="email" required />
        </Field>
        <Field label="Password" hint="At least 6 characters.">
          <Input name="password" type="password" autoComplete="new-password" minLength={6} required />
        </Field>
        {error && (
          <p role="alert" className="tile p-4 font-semibold">
            {error}
          </p>
        )}
        <Button type="submit" className="w-full" disabled={busy}>
          {busy ? "Making your account..." : "Make my account"}
        </Button>
      </form>
      <p className="mt-4">
        Already have one?{" "}
        <Link href="/login" className="inline-flex min-h-11 min-w-11 items-center font-semibold underline decoration-line underline-offset-4 hover:decoration-current">
          Log in
        </Link>
      </p>
    </Card>
  );
}
