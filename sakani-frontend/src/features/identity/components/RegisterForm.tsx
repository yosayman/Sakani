"use client";

import { AlertCircle, Building2, UserCheck, UserPlus } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { AuthCardShell } from "@/features/identity/components/AuthCardShell";
import { GuestGuard } from "@/features/identity/components/GuestGuard";
import { useRegisterForm } from "@/features/identity/hooks/useAuthForms";
import type { Role } from "@/features/identity/types/auth.types";
import { FormField } from "@/shared/components/FormField";
import { cn } from "@/shared/utils/formatters";

interface RoleOption {
  value: Extract<Role, "TENANT" | "OWNER">;
  label: string;
  hint: string;
}

const ROLE_OPTIONS: readonly RoleOption[] = [
  { value: "TENANT", label: "Tenant", hint: "Explore verified rentals" },
  { value: "OWNER", label: "Property Owner", hint: "Manage units & revenue" },
];

function RoleSelector({
  selected,
  onSelect,
}: {
  selected: Role;
  onSelect: (role: Role) => void;
}) {
  return (
    <div className="flex flex-col gap-gutter-xs">
      <span className="font-label text-label-sm text-on-surface">I am joining as</span>
      <div className="grid grid-cols-2 gap-gutter-sm">
        {ROLE_OPTIONS.map((option) => {
          const active = selected === option.value;
          const Icon = option.value === "OWNER" ? Building2 : UserCheck;
          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={active}
              onClick={() => onSelect(option.value)}
              className={cn(
                "flex items-center gap-gutter-sm rounded-card border p-gutter-md text-left transition-colors duration-state-change",
                active
                  ? "border-primary bg-primary-container text-on-primary-container"
                  : "border-outline bg-surface-container-high text-on-surface hover:border-outline-variant"
              )}
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <div className="min-w-0">
                <p className="font-label text-label-lg leading-tight">{option.label}</p>
                <p className="font-body text-label-sm text-on-surface-variant truncate">
                  {option.hint}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Interactive Editorial Light registration form connected to POST /api/v1/auth/register.
 * @returns Guarded registration view supporting all RegisterRequest fields.
 * @example <RegisterForm />
 */
export function RegisterForm() {
  const searchParams = useSearchParams();
  const initialRole: Role =
    searchParams.get("role") === "OWNER" ? "OWNER" : "TENANT";

  const {
    values,
    fieldErrors,
    serverError,
    isSubmitting,
    updateField,
    handleSubmit,
  } = useRegisterForm(initialRole);

  return (
    <GuestGuard>
      <AuthCardShell
        title="Create your Sakani account"
        subtitle="Start finding verified Moroccan homes or managing your rental portfolio."
        footerPrompt="Already have an account?"
        footerLinkLabel="Sign in"
        footerHref="/login"
      >
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-gutter-md">
          {serverError ? (
            <div
              role="alert"
              className="flex items-start gap-gutter-sm rounded-card border border-error/30 bg-error/5 px-gutter-md py-gutter-md text-error"
            >
              <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" aria-hidden="true" />
              <p className="font-body text-body-sm">{serverError}</p>
            </div>
          ) : null}

          <RoleSelector
            selected={values.role}
            onSelect={(role) => updateField("role", role)}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <FormField
              id="register-firstName"
              label="First Name *"
              placeholder="Aymane"
              value={values.firstName}
              error={fieldErrors.firstName}
              onChange={(e) => updateField("firstName", e.target.value)}
            />
            <FormField
              id="register-lastName"
              label="Last Name *"
              placeholder="Youssfi"
              value={values.lastName}
              error={fieldErrors.lastName}
              onChange={(e) => updateField("lastName", e.target.value)}
            />
          </div>

          <FormField
            id="register-username"
            label="Username * (3–30 chars)"
            placeholder="aymane.youssfi"
            value={values.username}
            error={fieldErrors.username}
            onChange={(e) => updateField("username", e.target.value)}
          />

          <FormField
            id="register-email"
            label="Email Address *"
            type="email"
            autoComplete="email"
            placeholder="aymane@sakani.ma"
            value={values.email}
            error={fieldErrors.email}
            onChange={(e) => updateField("email", e.target.value)}
          />

          <FormField
            id="register-password"
            label="Password * (min 6 chars)"
            type="password"
            autoComplete="new-password"
            placeholder="Minimum 6 characters"
            value={values.password}
            error={fieldErrors.password}
            onChange={(e) => updateField("password", e.target.value)}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <FormField
              id="register-phoneNumber"
              label="Phone Number"
              type="tel"
              placeholder="+212 6 00 00 00 00"
              value={values.phoneNumber ?? ""}
              error={fieldErrors.phoneNumber}
              onChange={(e) => updateField("phoneNumber", e.target.value)}
            />
            <FormField
              id="register-address"
              label="Address"
              placeholder="Errachidia, Morocco"
              value={values.address ?? ""}
              error={fieldErrors.address}
              onChange={(e) => updateField("address", e.target.value)}
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-gutter-sm inline-flex items-center justify-center gap-gutter-sm rounded-full bg-primary px-gutter-xl py-3 font-label text-label-lg text-on-primary hover:opacity-90 disabled:opacity-60 transition-opacity duration-state-change"
          >
            <UserPlus className="h-4 w-4" aria-hidden="true" />
            <span>{isSubmitting ? "Creating account..." : "Create Account"}</span>
          </button>
        </form>
      </AuthCardShell>
    </GuestGuard>
  );
}
