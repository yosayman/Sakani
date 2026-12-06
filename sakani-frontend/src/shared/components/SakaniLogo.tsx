import Link from "next/link";
import { cn } from "@/shared/utils/formatters";

interface SakaniLogoProps {
  href?: string;
  compact?: boolean;
}

/**
 * Renders the minimalist geometric Sakani house emblem and wordmark.
 * @param props Optional link destination and compact sizing mode.
 * @returns Brand link element matching Editorial Light header/sidebar/footer specs.
 * @example <SakaniLogo href="/" />
 */
export function SakaniLogo({ href = "/", compact = false }: SakaniLogoProps) {
  return (
    <Link href={href} className="flex items-center gap-gutter-sm shrink-0">
      <div
        className={cn(
          "rounded-sm bg-primary-container border border-primary/20 flex items-center justify-center text-primary",
          compact ? "w-7 h-7" : "w-9 h-9"
        )}
      >
        <svg
          width={compact ? 15 : 20}
          height={compact ? 15 : 20}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M3 11L12 3l9 8" />
          <path d="M5 10v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V10" />
          <path d="M9 21v-7h6v7" />
        </svg>
      </div>
      <span
        className={cn(
          "font-headline text-on-surface tracking-tight",
          compact ? "text-title-md" : "text-headline-md"
        )}
      >
        Sakani
      </span>
    </Link>
  );
}
