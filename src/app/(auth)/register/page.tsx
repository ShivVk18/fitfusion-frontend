import type { Metadata } from "next";
import { RegisterForm } from "@/components/auth/RegisterForm";

export const metadata: Metadata = {
  title: "Start free",
  description: "Make a free FitFusion account. No card, no trial, no ads.",
};

export default function RegisterPage() {
  return <RegisterForm />;
}
