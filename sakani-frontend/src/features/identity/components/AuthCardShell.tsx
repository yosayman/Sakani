import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SakaniLogo } from "@/shared/components/SakaniLogo";

interface AuthCardShellProps {
  title: string;
  subtitle: string;
  footerPrompt: string;
  footerLinkLabel: string;
  footerHref: string;
  children: ReactNode;
}

/**
 * Shared Editorial Light container framing the /login and /register pages.
 * @param props Heading, subtitle, footer CTA link, and form body.
 * @returns Centered auth page layout matching Stitch design tokens.
 * @example <AuthCardShell title="Welcome back" ...>{form}</AuthCardShell>
 */
export function AuthCardShell({
  title,
  subtitle,
  footerPrompt,
  footerLinkLabel,
  footerHref,
  children,
}: AuthCardShellProps) {
  return (
    <div className="min-h-screen bg-surface flex flex-col justify-between px-gutter-lg py-gutter-xl">
      <div className="max-w-[1240px] w-full mx-auto flex items-center justify-between">
        <SakaniLogo href="/" />
        <Link
          href="/"
          className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-on-surface-variant hover:text-on-surface transition-colors duration-state-change"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to listings</span>
        </Link>
      </div>

      <main className="w-full max-w-lg mx-auto my-8">
        <div className="bg-surface-container border border-outline rounded-lg p-gutter-xl sm:p-8 editorial-shadow-lg">
          <header className="mb-gutter-xl">
            <h1 className="font-headline text-headline-lg text-on-surface">{title}</h1>
            <p className="mt-gutter-xs font-body text-body-md text-on-surface-variant">
              {subtitle}
            </p>
          </header>

          {children}

          <p className="mt-gutter-xl pt-gutter-lg border-t border-outline text-center font-body text-body-sm text-on-surface-variant">
            {footerPrompt}{" "}
            <Link
              href={footerHref}
              className="font-label text-label-lg text-primary hover:underline"
            >
              {footerLinkLabel}
            </Link>
          </p>
        </div>
      </main>

      <p className="text-center font-body text-body-sm text-on-surface-variant">
        Sakani © 2026 — Built for Modern Moroccan Real Estate
      </p>
    </div>
  );
}
