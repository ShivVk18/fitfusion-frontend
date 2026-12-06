"use client";

import React, { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    toast.success("If an account exists for that email, reset instructions are ready.");
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F5F5F3] px-4 py-12">
      <Link
        href="/"
        className="mb-8 flex items-center gap-2 font-heading text-base font-bold tracking-tight text-[#171717]"
      >
        <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-[#171717] text-xs font-bold text-[#C9F45B]">
          F
        </span>
        <span>FitFusion</span>
      </Link>

      <Card className="w-full max-w-md shadow-none">
        <CardHeader className="space-y-1 pb-4">
          <CardTitle className="text-xl">Reset password</CardTitle>
          <CardDescription>
            Enter the email address associated with your FitFusion account.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {submitted ? (
            <div className="space-y-4">
              <p className="rounded-lg border border-[#E8E8E5] bg-[#F5F5F3] p-4 text-xs leading-relaxed text-[#555555]">
                If an account exists for <strong className="text-[#171717]">{email}</strong>,
                password reset instructions have been queued. Contact your
                workspace administrator if you need immediate access.
              </p>
              <Link href="/login">
                <Button variant="outline" className="w-full">
                  Back to Sign In
                </Button>
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="email">Email address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <Button type="submit" className="w-full">
                Send Reset Link
              </Button>
              <p className="text-center text-xs text-[#555555]">
                Remembered your password?{" "}
                <Link
                  href="/login"
                  className="font-medium text-[#171717] hover:underline"
                >
                  Sign in
                </Link>
              </p>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
