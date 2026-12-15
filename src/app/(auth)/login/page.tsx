import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/auth/LoginForm";
import { getAuthUser } from "@/lib/auth";

export const metadata: Metadata = { title: "Log in" };

/** Only paths on this site, so ?next= cannot send anyone to another domain. */
function safeNext(value: string | string[] | undefined) {
  const path = Array.isArray(value) ? value[0] : value;
  return path && path.startsWith("/") && !path.startsWith("//") && !path.startsWith("/\\")
    ? path
    : "/dashboard";
}

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const next = safeNext((await searchParams).next);
  // Already logged in: skip the form and go where the link was heading.
  if (await getAuthUser()) redirect(next);
  return <LoginForm next={next} />;
}
