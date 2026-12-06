"use client";

import { useContext } from "react";
import {
  ToastContext,
  type ToastContextValue,
} from "@/shared/context/ToastContext";

/**
 * Returns the global toast notification dispatcher.
 * @throws Error when called outside of ToastProvider.
 * @returns Toast context value with showToast and dismissToast.
 * @example const { showToast } = useToast();
 */
export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error("useToast must be used within a ToastProvider.");
  }
  return ctx;
}
