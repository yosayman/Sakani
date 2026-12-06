"use client";

import { AlertCircle, CheckCircle2, Info, X } from "lucide-react";
import type { ToastItem, ToastVariant } from "@/shared/context/ToastContext";
import { cn } from "@/shared/utils/formatters";

interface ToastViewportProps {
  toasts: ToastItem[];
  onDismiss: (id: string) => void;
}

function getToastStyles(variant: ToastVariant): string {
  switch (variant) {
    case "success":
      return "bg-primary-container border-primary/25 text-on-primary-container";
    case "error":
      return "bg-surface-container border-error/40 text-error";
    case "info":
      return "bg-surface-container border-outline text-on-surface";
    default: {
      const exhaustiveCheck: never = variant;
      return exhaustiveCheck;
    }
  }
}

function ToastIcon({ variant }: { variant: ToastVariant }) {
  switch (variant) {
    case "success":
      return <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />;
    case "error":
      return <AlertCircle className="h-4 w-4 shrink-0 text-error" aria-hidden="true" />;
    case "info":
      return <Info className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />;
    default: {
      const exhaustiveCheck: never = variant;
      return exhaustiveCheck;
    }
  }
}

/**
 * Renders floating toast notifications in the bottom-right viewport corner.
 * @param props Active toasts and dismiss handler.
 * @returns Toast container element or null when empty.
 * @example <ToastViewport toasts={toasts} onDismiss={dismissToast} />
 */
export function ToastViewport({ toasts, onDismiss }: ToastViewportProps) {
  if (toasts.length === 0) {
    return null;
  }

  return (
    <div
      aria-live="polite"
      className="fixed bottom-6 right-6 z-50 flex w-full max-w-sm flex-col gap-gutter-sm px-4 sm:px-0"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          role="status"
          className={cn(
            "editorial-shadow-lg flex items-center justify-between gap-gutter-md rounded-lg border px-gutter-lg py-gutter-md transition-all duration-surface-enter",
            getToastStyles(toast.variant)
          )}
        >
          <div className="flex items-center gap-gutter-sm">
            <ToastIcon variant={toast.variant} />
            <p className="font-label text-label-lg">{toast.message}</p>
          </div>
          <button
            type="button"
            onClick={() => onDismiss(toast.id)}
            aria-label="Dismiss notification"
            className="rounded-full p-1 text-on-surface-variant hover:text-on-surface transition-colors duration-state-change"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      ))}
    </div>
  );
}
