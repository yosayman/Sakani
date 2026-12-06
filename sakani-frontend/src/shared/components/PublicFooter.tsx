import { SakaniLogo } from "@/shared/components/SakaniLogo";

/**
 * Minimal Editorial Light Homepage footer.
 * @returns Footer element matching the Stitch specification.
 * @example <PublicFooter />
 */
export function PublicFooter() {
  return (
    <footer className="bg-surface-container border-t border-outline mt-8">
      <div className="max-w-[1240px] mx-auto px-page-margin py-gutter-xl flex flex-col sm:flex-row items-center justify-between gap-gutter-lg">
        <SakaniLogo href="/" compact />

        <nav aria-label="Footer navigation" className="flex items-center gap-gutter-xl">
          <a
            href="#listings"
            className="font-body text-body-sm text-on-surface-variant hover:text-on-surface transition-colors duration-state-change"
          >
            Explore Properties
          </a>
          <a
            href="#for-owners"
            className="font-body text-body-sm text-on-surface-variant hover:text-on-surface transition-colors duration-state-change"
          >
            For Owners
          </a>
          <a
            href="#how-it-works"
            className="font-body text-body-sm text-on-surface-variant hover:text-on-surface transition-colors duration-state-change"
          >
            How It Works
          </a>
        </nav>

        <p className="font-body text-body-sm text-on-surface-variant">
          Sakani © 2026 — Built for Modern Real Estate
        </p>
      </div>
    </footer>
  );
}
