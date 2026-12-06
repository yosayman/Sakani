"use client";

import Image from "next/image";
import { AlertCircle, RefreshCw } from "lucide-react";
import { HeroSearchPill } from "@/features/property-management/components/HeroSearchPill";
import { PublicPropertyCard } from "@/features/property-management/components/PropertyCard";
import { usePublicProperties } from "@/features/property-management/hooks/usePublicProperties";
import type { PublicPropertyFilters } from "@/features/property-management/types/property.types";

function ListingsSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-xl">
      {[1, 2, 3].map((item) => (
        <div
          key={item}
          className="bg-surface-container border border-outline rounded-lg overflow-hidden editorial-shadow h-96 animate-pulse"
        >
          <div className="h-56 bg-surface-container-low" />
          <div className="p-gutter-xl space-y-3">
            <div className="h-5 w-3/4 rounded-sm bg-surface-container-low" />
            <div className="h-4 w-1/2 rounded-sm bg-surface-container-low" />
            <div className="pt-4 border-t border-outline flex justify-between">
              <div className="h-4 w-16 rounded-sm bg-surface-container-low" />
              <div className="h-5 w-28 rounded-sm bg-surface-container-low" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/**
 * Interactive Homepage Hero + Live Available Listings discovery workflow.
 * @returns Hero section and dynamically filtered available listings grid.
 * @example <PublicListingsSection />
 */
export function PublicListingsSection() {
  const {
    totalAvailable,
    filteredProperties,
    cities,
    filters,
    isLoading,
    errorMessage,
    applyFilters,
    resetFilters,
    retry,
  } = usePublicProperties();

  const handleSearch = (nextFilters: PublicPropertyFilters) => {
    applyFilters(nextFilters);
    document.getElementById("listings")?.scrollIntoView({ behavior: "smooth" });
  };

  const badgeText =
    totalAvailable > 0
      ? `${totalAvailable} Verified ${totalAvailable === 1 ? "Listing" : "Listings"} • Real-Time Availability`
      : "Verified Moroccan Listings • Real-Time Availability";

  return (
    <>
      <section className="max-w-[1240px] mx-auto px-page-margin pt-12 pb-16 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-xl">
            <div className="flex flex-col gap-gutter-lg">
              <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
                Find &amp; Manage Moroccan Properties Effortlessly.
              </h1>
              <p className="font-body text-body-md text-on-surface-variant max-w-xl text-pretty">
                Whether you are searching for your next home or managing your rental
                portfolio, Sakani brings clarity to real estate.
              </p>
            </div>

            <HeroSearchPill
              key={`${filters.city}-${filters.type}-${filters.maxBudget ?? "none"}`}
              cities={cities}
              initialFilters={filters}
              onSearch={handleSearch}
            />
          </div>

          <div className="lg:col-span-5 relative">
            <div className="grid grid-cols-12 gap-gutter-lg items-center">
              <div className="col-span-7 relative h-80 rounded-xl border border-outline editorial-shadow overflow-hidden">
                <Image
                  src="/images/properties/hero-villa.jpg"
                  alt="Sunlit modern Moroccan villa courtyard"
                  fill
                  priority
                  sizes="(max-width: 1024px) 58vw, 24vw"
                  className="object-cover"
                />
              </div>
              <div className="col-span-5 pt-8">
                <div className="relative h-64 rounded-xl border border-outline editorial-shadow overflow-hidden">
                  <Image
                    src="/images/properties/hero-interior.jpg"
                    alt="Contemporary Moroccan apartment interior"
                    fill
                    priority
                    sizes="(max-width: 1024px) 42vw, 18vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="mt-gutter-lg lg:mt-0 lg:absolute lg:-bottom-5 lg:left-6 bg-surface-container/90 backdrop-blur-md border border-outline rounded-lg px-gutter-lg py-gutter-md editorial-shadow-lg inline-flex items-center gap-gutter-md">
              <span className="w-2.5 h-2.5 rounded-full bg-primary shrink-0" aria-hidden="true" />
              <span className="font-label text-label-lg text-on-surface tabular-nums">
                {badgeText}
              </span>
            </div>
          </div>
        </div>
      </section>

      <section id="listings" className="max-w-[1240px] mx-auto px-page-margin py-14 border-t border-outline">
        <div className="flex flex-wrap items-end justify-between gap-gutter-lg mb-10">
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-lg text-on-surface">
              Latest Available Listings
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Handpicked, verified Moroccan residences ready for immediate move-in.
            </p>
          </div>
          <button
            type="button"
            onClick={resetFilters}
            className="font-label text-label-lg text-primary hover:underline transition-colors duration-state-change"
          >
            View all properties &rarr;
          </button>
        </div>

        {isLoading ? (
          <ListingsSkeleton />
        ) : errorMessage ? (
          <div className="bg-surface-container border border-outline rounded-lg p-12 text-center editorial-shadow flex flex-col items-center gap-gutter-md">
            <AlertCircle className="h-8 w-8 text-error" aria-hidden="true" />
            <p className="font-title text-title-md text-on-surface">{errorMessage}</p>
            <button
              type="button"
              onClick={retry}
              className="inline-flex items-center gap-gutter-sm rounded-full border border-outline bg-surface-container-low px-gutter-lg py-2 font-label text-label-lg text-on-surface hover:border-outline-variant"
            >
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              <span>Retry</span>
            </button>
          </div>
        ) : filteredProperties.length === 0 ? (
          <div className="bg-surface-container border border-outline rounded-lg p-12 text-center editorial-shadow">
            <p className="font-title text-title-md text-on-surface mb-2">
              {totalAvailable === 0
                ? "No available properties listed yet"
                : "No properties match your search criteria"}
            </p>
            <p className="font-body text-body-sm text-on-surface-variant">
              {totalAvailable === 0
                ? "Property owners can sign in and publish available residences in seconds."
                : "Try increasing your max budget or selecting All Cities."}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-xl items-stretch">
            {filteredProperties.map((property) => (
              <PublicPropertyCard key={property.id} property={property} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
