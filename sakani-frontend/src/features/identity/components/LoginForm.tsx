"use client";

import { AlertCircle, LogIn } from "lucide-react";
import { AuthCardShell } from "@/features/identity/components/AuthCardShell";
import { GuestGuard } from "@/features/identity/components/GuestGuard";
import { useLoginForm } from "@/features/identity/hooks/useAuthForms";
import { FormField } from "@/shared/components/FormField";

/**
 * Interactive Editorial Light sign-in form connected to POST /api/v1/auth/login.
 * @returns Guarded login view.
 * @example <LoginForm />
 */
export function LoginForm() {
  const {
    values,
    fieldErrors,
    serverError,
    isSubmitting,
    updateField,
    handleSubmit,
  } = useLoginForm();

  return (
    <GuestGuard>
      <AuthCardShell
        title="Sign in to Sakani"
        subtitle="Access your Moroccan property portfolio or continue exploring verified rentals."
        footerPrompt="New to Sakani?"
        footerLinkLabel="Create an account"
        footerHref="/register"
      >
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-gutter-lg">
          {serverError ? (
            <div
              role="alert"
              className="flex items-start gap-gutter-sm rounded-card border border-error/30 bg-error/5 px-gutter-md py-gutter-md text-error"
            >
              <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" aria-hidden="true" />
              <p className="font-body text-body-sm">{serverError}</p>
            </div>
          ) : null}

          <FormField
            id="login-email"
            label="Email Address"
            type="email"
            autoComplete="email"
            placeholder="aymane@sakani.ma"
            value={values.email}
            error={fieldErrors.email}
            onChange={(e) => updateField("email", e.target.value)}
          />

          <FormField
            id="login-password"
            label="Password"
            type="password"
            autoComplete="current-password"
            placeholder="Enter your password"
            value={values.password}
            error={fieldErrors.password}
            onChange={(e) => updateField("password", e.target.value)}
          />

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-gutter-sm inline-flex items-center justify-center gap-gutter-sm rounded-full bg-primary px-gutter-xl py-3 font-label text-label-lg text-on-primary hover:opacity-90 disabled:opacity-60 transition-opacity duration-state-change"
          >
            <LogIn className="h-4 w-4" aria-hidden="true" />
            <span>{isSubmitting ? "Signing in..." : "Sign In"}</span>
          </button>
        </form>
      </AuthCardShell>
    </GuestGuard>
  );
}
