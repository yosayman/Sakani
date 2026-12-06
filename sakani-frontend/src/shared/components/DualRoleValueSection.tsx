import Link from "next/link";
import { CheckCircle2, Home, ShieldCheck } from "lucide-react";

/**
 * Dual Role Value Proposition bento cards ("For Property Owners" & "For Tenants").
 * Server Component matching the Editorial Light Homepage layout.
 * @returns Value proposition section element.
 * @example <DualRoleValueSection />
 */
export function DualRoleValueSection() {
  return (
    <section
      id="for-owners"
      className="max-w-[1240px] mx-auto px-page-margin py-14 border-t border-outline"
    >
      <div id="how-it-works" className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl items-stretch">
        <article className="bg-surface-container border border-outline rounded-lg p-8 editorial-shadow flex flex-col justify-between gap-gutter-xl h-full">
          <div className="flex flex-col gap-gutter-md">
            <div className="w-11 h-11 rounded-sm bg-primary-container border border-primary/20 flex items-center justify-center text-primary">
              <Home className="h-[22px] w-[22px]" aria-hidden="true" />
            </div>
            <h3 className="font-headline text-headline-md text-on-surface">
              For Property Owners
            </h3>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Track your entire real estate portfolio in one place, toggle unit
              availability between Available and Rented in one click, and monitor
              estimated monthly MAD revenue in real time.
            </p>
            <ul className="flex flex-col gap-gutter-sm pt-gutter-sm">
              <li className="flex items-center gap-gutter-sm font-body text-body-sm text-on-surface">
                <CheckCircle2 className="h-[18px] w-[18px] text-primary shrink-0" aria-hidden="true" />
                <span>Instant Available / Rented status updates</span>
              </li>
              <li className="flex items-center gap-gutter-sm font-body text-body-sm text-on-surface">
                <CheckCircle2 className="h-[18px] w-[18px] text-primary shrink-0" aria-hidden="true" />
                <span>Live portfolio &amp; monthly revenue overview</span>
              </li>
            </ul>
          </div>
          <div>
            <Link
              href="/register?role=OWNER"
              className="inline-flex items-center justify-center gap-gutter-sm bg-secondary text-on-secondary font-label text-label-lg px-gutter-xl py-2.5 rounded-full hover:opacity-90 transition-opacity duration-state-change"
            >
              List Your Property
            </Link>
          </div>
        </article>

        <article className="bg-surface-container border border-outline rounded-lg p-8 editorial-shadow flex flex-col justify-between gap-gutter-xl h-full">
          <div className="flex flex-col gap-gutter-md">
            <div className="w-11 h-11 rounded-sm bg-primary-container border border-primary/20 flex items-center justify-center text-primary">
              <ShieldCheck className="h-[22px] w-[22px]" aria-hidden="true" />
            </div>
            <h3 className="font-headline text-headline-md text-on-surface">
              For Tenants
            </h3>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Discover verified Moroccan homes with transparent monthly MAD pricing,
              accurate surface measurements, and real-time availability across
              Errachidia, Marrakech, and Meknès.
            </p>
            <ul className="flex flex-col gap-gutter-sm pt-gutter-sm">
              <li className="flex items-center gap-gutter-sm font-body text-body-sm text-on-surface">
                <CheckCircle2 className="h-[18px] w-[18px] text-primary shrink-0" aria-hidden="true" />
                <span>Verified listings with real-time availability</span>
              </li>
              <li className="flex items-center gap-gutter-sm font-body text-body-sm text-on-surface">
                <CheckCircle2 className="h-[18px] w-[18px] text-primary shrink-0" aria-hidden="true" />
                <span>Transparent MAD pricing &amp; direct discovery</span>
              </li>
            </ul>
          </div>
          <div>
            <a
              href="#listings"
              className="inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary font-label text-label-lg px-gutter-xl py-2.5 rounded-full hover:opacity-90 transition-opacity duration-state-change"
            >
              Browse Homes
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}
