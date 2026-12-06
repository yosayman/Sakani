import type { PropertyStatus } from "@/features/property-management/types/property.types";
import { cn } from "@/shared/utils/formatters";

interface StatusBadgeProps {
  status: PropertyStatus;
  className?: string;
}

interface StatusStyle {
  container: string;
  dot: string;
  label: string;
}

function getStatusStyle(status: PropertyStatus): StatusStyle {
  switch (status) {
    case "AVAILABLE":
      return {
        container: "bg-primary-container/95 text-on-primary-container",
        dot: "bg-primary",
        label: "AVAILABLE",
      };
    case "RENTED":
      return {
        container: "bg-warning-container/95 text-on-warning-container",
        dot: "bg-warning",
        label: "RENTED",
      };
    case "UNDER_MAINTENANCE":
      return {
        container: "bg-warning-container/95 text-on-warning-container",
        dot: "bg-warning",
        label: "MAINTENANCE",
      };
    case "UNAVAILABLE":
      return {
        container: "bg-surface-container-low/95 text-on-surface-variant",
        dot: "bg-on-surface-variant",
        label: "UNAVAILABLE",
      };
    default: {
      const exhaustiveCheck: never = status;
      return exhaustiveCheck;
    }
  }
}

/**
 * Editorial Light pill badge displaying a property's live availability status.
 * @param props PropertyStatus enum value and optional extra classes.
 * @returns Styled status pill with indicator dot.
 * @example <StatusBadge status="AVAILABLE" />
 */
export function StatusBadge({ status, className }: StatusBadgeProps) {
  const style = getStatusStyle(status);

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 backdrop-blur-md font-label text-label-sm px-3 py-1 rounded-full uppercase",
        style.container,
        className
      )}
    >
      <span className={cn("w-1.5 h-1.5 rounded-full", style.dot)} aria-hidden="true" />
      <span>{style.label}</span>
    </span>
  );
}
