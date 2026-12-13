import type { Metadata } from "next";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = { title: "Forgot password" };

/** There is no reset email in the backend yet, so this page says so. */
export default function ForgotPasswordPage() {
  return (
    <Card className="sm:p-8">
      <h1 className="text-4xl">Forgot it?</h1>
      <p className="mt-5 text-lg">
        We can&apos;t send reset emails yet. Check the passwords saved in your
        browser or phone first.
      </p>
      <p className="mt-3 text-muted">
        If it is really gone, you can make a new free account with another email.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/login" className={buttonVariants()}>
          Try again
        </Link>
        <Link href="/register" className={buttonVariants({ variant: "outline" })}>
          New account
        </Link>
      </div>
    </Card>
  );
}
