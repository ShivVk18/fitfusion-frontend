"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AtSign } from "lucide-react";
import { AuthCard } from "@/components/auth/AuthCard";
import { FormError, IconInput, PasswordInput } from "@/components/auth/fields";
import { ArrowDot, Button } from "@/components/ui/button";
import { Field } from "@/components/ui/label";
import { api, errorText } from "@/lib/api-client";

export function LoginForm({ next = "/dashboard" }: { next?: string }) {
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
      router.push(next);
      router.refresh();
    } catch (err) {
      setError(errorText(err));
      setBusy(false);
    }
  }

  return (
    <AuthCard
      title="Welcome back"
      text="Log in to pick up your plan, your meals and your streak."
      footer={
        <p>
          New here?{" "}
          <Link href="/register" className="text-ink inline-flex min-h-11 items-center font-semibold underline decoration-line underline-offset-4 hover:decoration-current">
            Make a free account
          </Link>
        </p>
      }
    >
      <form onSubmit={submit} className="mt-7 space-y-4">
        <Field label="Email or username">
          <IconInput icon={AtSign} name="identifier" autoComplete="username" placeholder="you@college.in" required />
        </Field>
        <Field label="Password">
          <PasswordInput name="password" autoComplete="current-password" placeholder="Your password" required />
        </Field>
        <div className="-mt-1 flex justify-end">
          <Link href="/forgot-password" className="inline-flex min-h-11 items-center text-sm text-muted underline decoration-line underline-offset-4 hover:text-ink hover:decoration-current">
            Forgot password?
          </Link>
        </div>
        <FormError message={error} />
        <Button type="submit" variant="lime" className="w-full pr-2" disabled={busy}>
          <span className="flex-1 pl-9">{busy ? "Logging in..." : "Log in"}</span>
          <ArrowDot />
        </Button>
      </form>
    </AuthCard>
  );
}
