import type { InputHTMLAttributes } from "react";
import { cn } from "@/shared/utils/formatters";

interface FormFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  error?: string;
}

/**
 * Reusable Editorial Light form input with accessible label and inline validation message.
 * @param props Standard input props plus label and optional error text.
 * @returns Labeled input block.
 * @example <FormField id="email" label="Email" type="email" value={...} onChange={...} />
 */
export function FormField({
  id,
  label,
  error,
  className,
  ...inputProps
}: FormFieldProps) {
  return (
    <div className="flex flex-col gap-gutter-xs">
      <label htmlFor={id} className="font-label text-label-sm text-on-surface">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(
          "w-full rounded-card border bg-surface-container-high px-gutter-md py-2.5 font-body text-body-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:ring-2 focus:ring-primary/20 transition-colors duration-state-change",
          error ? "border-error focus:border-error" : "border-outline focus:border-primary",
          className
        )}
        {...inputProps}
      />
      {error ? (
        <p id={`${id}-error`} className="font-body text-label-sm text-error">
          {error}
        </p>
      ) : null}
    </div>
  );
}
