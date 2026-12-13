"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Field } from "@/components/ui/label";
import { api, errorText } from "@/lib/api-client";

export function LoginForm() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const who = String(form.get("identifier")).trim();
    const isEmail = who.includes("@");
    setBusy(true);
    setError(null);
    try {
      await api("/auth/login", {
        method: "POST",
        body: {
          signInType: isEmail ? 1 : 2,
          ...(isEmail ? { email: who } : { username: who }),
          password: form.get("password"),
        },
      });
      router.push("/dashboard");
      router.refresh();
    } catch (err) {
      setError(errorText(err));
      setBusy(false);
    }
  }

  return (
    <Card className="hover:translate-none sm:p-8">
      <h1 className="text-4xl">Welcome back</h1>
      <form onSubmit={submit} className="mt-8 space-y-4">
        <Field label="Email or username">
          <Input name="identifier" autoComplete="username" required />
        </Field>
        <Field label="Password">
          <Input name="password" type="password" autoComplete="current-password" required />
        </Field>
        {error && (
          <p role="alert" className="tile p-4 font-semibold">
            {error}
          </p>
        )}
        <Button type="submit" className="w-full" disabled={busy}>
          {busy ? "Logging in..." : "Log in"}
        </Button>
      </form>
      <div className="mt-4 flex flex-wrap justify-between gap-x-4">
        <Link href="/register" className="inline-flex min-h-11 items-center font-semibold underline decoration-line underline-offset-4 hover:decoration-current">
          Make a free account
        </Link>
        <Link href="/forgot-password" className="inline-flex min-h-11 items-center underline decoration-line underline-offset-4 hover:decoration-current">
          Forgot password?
        </Link>
      </div>
    </Card>
  );
}
