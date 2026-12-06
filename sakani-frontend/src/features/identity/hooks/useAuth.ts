"use client";

import { useContext } from "react";
import {
  AuthContext,
  type AuthContextValue,
} from "@/features/identity/context/AuthContext";

/**
 * Accesses the active authentication session, hydration flag, and auth actions.
 * @throws Error if called outside of AuthProvider.
 * @returns AuthContextValue instance.
 * @example const { user, isAuthenticated, logout } = useAuth();
 */
export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider.");
  }
  return ctx;
}
