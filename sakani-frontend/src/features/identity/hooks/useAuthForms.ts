"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { authApi } from "@/features/identity/api/auth.api";
import { useAuth } from "@/features/identity/hooks/useAuth";
import type {
  LoginRequest,
  RegisterRequest,
  Role,
} from "@/features/identity/types/auth.types";
import {
  getPostAuthRoute,
  validateLoginForm,
  validateRegisterForm,
} from "@/features/identity/utils/auth-validation";
import { ApiClientError } from "@/shared/api/api-error.types";
import { useToast } from "@/shared/hooks/useToast";

function applyServerError(
  error: unknown,
  setFieldErrors: (errors: Record<string, string>) => void,
  setServerError: (message: string | null) => void
): void {
  if (error instanceof ApiClientError) {
    if (error.fieldErrors) {
      setFieldErrors(error.fieldErrors);
    }
    setServerError(error.message);
    return;
  }
  setServerError("Unable to reach the server. Please verify the backend is running.");
}

/**
 * Manages login form state, validation, API submission, and role-based redirection.
 * @returns Bound form values, error state, loading flag, and change/submit handlers.
 * @example const loginForm = useLoginForm();
 */
export function useLoginForm() {
  const router = useRouter();
  const { setSession } = useAuth();
  const { showToast } = useToast();

  const [values, setValues] = useState<LoginRequest>({ email: "", password: "" });
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateField = (field: keyof LoginRequest, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setFieldErrors((prev) => ({ ...prev, [field]: "" }));
    setServerError(null);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const errors = validateLoginForm(values);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setIsSubmitting(true);
    setServerError(null);
    try {
      const response = await authApi.login({
        email: values.email.trim(),
        password: values.password,
      });
      setSession(response);
      showToast(`Welcome back, ${response.firstName}!`, "success");
      router.replace(getPostAuthRoute(response.role));
    } catch (error: unknown) {
      applyServerError(error, setFieldErrors, setServerError);
    } finally {
      setIsSubmitting(false);
    }
  };

  return { values, fieldErrors, serverError, isSubmitting, updateField, handleSubmit };
}

/**
 * Manages registration form state, validation, API submission, and role-based redirection.
 * @param initialRole Optional pre-selected role from URL query parameter (?role=OWNER).
 * @returns Bound form values, error state, loading flag, and change/submit handlers.
 * @example const registerForm = useRegisterForm("OWNER");
 */
export function useRegisterForm(initialRole: Role = "TENANT") {
  const router = useRouter();
  const { setSession } = useAuth();
  const { showToast } = useToast();

  const [values, setValues] = useState<RegisterRequest>({
    firstName: "",
    lastName: "",
    username: "",
    email: "",
    password: "",
    phoneNumber: "",
    address: "",
    role: initialRole,
  });
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateField = <K extends keyof RegisterRequest>(
    field: K,
    value: RegisterRequest[K]
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setFieldErrors((prev) => ({ ...prev, [field]: "" }));
    setServerError(null);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const errors = validateRegisterForm(values);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setIsSubmitting(true);
    setServerError(null);
    try {
      const payload: RegisterRequest = {
        ...values,
        firstName: values.firstName.trim(),
        lastName: values.lastName.trim(),
        username: values.username.trim(),
        email: values.email.trim(),
        phoneNumber: values.phoneNumber?.trim() || undefined,
        address: values.address?.trim() || undefined,
      };
      const response = await authApi.register(payload);
      setSession(response);
      showToast("Your Sakani account is ready!", "success");
      router.replace(getPostAuthRoute(response.role));
    } catch (error: unknown) {
      applyServerError(error, setFieldErrors, setServerError);
    } finally {
      setIsSubmitting(false);
    }
  };

  return { values, fieldErrors, serverError, isSubmitting, updateField, handleSubmit };
}
