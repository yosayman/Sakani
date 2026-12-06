import { Suspense } from "react";
import type { Metadata } from "next";
import { RegisterForm } from "@/features/identity/components/RegisterForm";

export const metadata: Metadata = {
  title: "Create Account — Sakani",
  description: "Register on Sakani as a property owner or tenant.",
};

/**
 * Public registration route page with Suspense boundary for query params.
 * @returns RegisterForm wrapped in Suspense.
 * @example <RegisterPage />
 */
export default function RegisterPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-surface" />}>
      <RegisterForm />
    </Suspense>
  );
}
