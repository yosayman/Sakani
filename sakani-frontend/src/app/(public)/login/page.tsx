import type { Metadata } from "next";
import { LoginForm } from "@/features/identity/components/LoginForm";

export const metadata: Metadata = {
  title: "Sign In — Sakani",
  description: "Sign in to manage your Sakani properties or find your next Moroccan home.",
};

/**
 * Public login route page.
 * @returns LoginForm wrapped view.
 * @example <LoginPage />
 */
export default function LoginPage() {
  return <LoginForm />;
}
