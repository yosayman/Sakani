"use client";

import { useEffect } from "react";
import { AlertTriangle, X } from "lucide-react";

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  isLoading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

/**
 * Accessible confirmation modal for destructive property actions.
 * @param props Open state, copy, loading indicator, and confirm/cancel handlers.
 * @returns Modal dialog or null when closed.
 * @example <ConfirmDialog open={!!target} title="Delete property?" description="..." onConfirm={...} onCancel={...} />
 */
export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = "Delete",
  isLoading = false,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  useEffect(() => {
    if (!open) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !isLoading) {
        onCancel();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, isLoading, onCancel]);

  if (!open) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-dialog-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-secondary/40 backdrop-blur-xs p-gutter-lg"
    >
      <div className="editorial-shadow-lg w-full max-w-md rounded-lg border border-outline bg-surface-container p-gutter-xl">
        <div className="flex items-start justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-md">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-error/25 bg-error/10 text-error">
              <AlertTriangle className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 id="confirm-dialog-title" className="font-headline text-title-md text-on-surface">
              {title}
            </h2>
          </div>
          <button
            type="button"
            disabled={isLoading}
            onClick={onCancel}
            aria-label="Close confirmation dialog"
            className="rounded-full p-1 text-on-surface-variant hover:text-on-surface transition-colors duration-state-change"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-gutter-md font-body text-body-sm text-on-surface-variant">
          {description}
        </p>

        <div className="mt-gutter-xl flex items-center justify-end gap-gutter-sm">
          <button
            type="button"
            disabled={isLoading}
            onClick={onCancel}
            className="rounded-full border border-outline bg-surface-container px-gutter-lg py-2 font-label text-label-lg text-on-surface hover:border-outline-variant transition-colors duration-state-change"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={isLoading}
            onClick={onConfirm}
            className="rounded-full bg-error px-gutter-xl py-2 font-label text-label-lg text-on-error hover:opacity-90 disabled:opacity-60 transition-opacity duration-state-change"
          >
            {isLoading ? "Deleting..." : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
