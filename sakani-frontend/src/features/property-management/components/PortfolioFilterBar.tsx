"use client";

import { LayoutGrid, List } from "lucide-react";
import type {
  OwnerPortfolioFilters,
  PropertyType,
} from "@/features/property-management/types/property.types";
import { cn } from "@/shared/utils/formatters";

interface PortfolioFilterBarProps {
  filters: OwnerPortfolioFilters;
  cities: readonly string[];
  visibleCount: number;
  onUpdateFilter: <K extends keyof OwnerPortfolioFilters>(
    key: K,
    value: OwnerPortfolioFilters[K]
  ) => void;
}

const STATUS_TABS: ReadonlyArray<{
  value: OwnerPortfolioFilters["status"];
  label: string;
}> = [
  { value: "ALL", label: "All" },
  { value: "AVAILABLE", label: "AVAILABLE" },
  { value: "RENTED", label: "RENTED" },
];

/**
 * Interactive filter bar with Status pills, Type/City dropdowns, live count, and Grid/List toggle.
 * @param props Current filters, distinct cities, visible unit count, and filter update handler.
 * @returns Filter toolbar section.
 * @example <PortfolioFilterBar filters={filters} cities={cities} visibleCount={6} onUpdateFilter={...} />
 */
export function PortfolioFilterBar({
  filters,
  cities,
  visibleCount,
  onUpdateFilter,
}: PortfolioFilterBarProps) {
  const unitLabel = visibleCount === 1 ? "unit" : "units";

  return (
    <section
      aria-label="Portfolio filters"
      className="bg-surface-container border border-outline rounded-lg px-gutter-lg py-gutter-md editorial-shadow flex flex-wrap items-center justify-between gap-gutter-md"
    >
      <div className="flex flex-wrap items-center gap-gutter-md">
        <div
          role="group"
          aria-label="Filter by status"
          className="inline-flex items-center bg-surface-container-low border border-outline rounded-full p-1 gap-1"
        >
          {STATUS_TABS.map((tab) => {
            const active = filters.status === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                aria-pressed={active}
                onClick={() => onUpdateFilter("status", tab.value)}
                className={cn(
                  "rounded-full px-gutter-md py-1 font-label text-label-lg transition-colors duration-state-change",
                  active
                    ? "bg-surface-container text-on-surface border border-outline"
                    : "text-on-surface-variant hover:text-on-surface border border-transparent"
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <label className="inline-flex items-center">
          <span className="sr-only">Property Type</span>
          <select
            value={filters.type}
            onChange={(e) =>
              onUpdateFilter("type", e.target.value as PropertyType | "ALL")
            }
            className="w-36 bg-surface-container border border-outline text-on-surface font-label text-label-lg rounded-full py-1.5 px-gutter-lg focus:outline-none focus:border-primary"
          >
            <option value="ALL">All Types</option>
            <option value="APARTMENT">APARTMENT</option>
            <option value="VILLA">VILLA</option>
            <option value="HOUSE">HOUSE</option>
            <option value="STUDIO">STUDIO</option>
            <option value="ROOM">ROOM</option>
          </select>
        </label>

        <label className="inline-flex items-center">
          <span className="sr-only">City</span>
          <select
            value={filters.city}
            onChange={(e) => onUpdateFilter("city", e.target.value)}
            className="w-36 bg-surface-container border border-outline text-on-surface font-label text-label-lg rounded-full py-1.5 px-gutter-lg focus:outline-none focus:border-primary"
          >
            <option value="ALL">All Cities</option>
            {cities.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="flex items-center gap-gutter-md">
        <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
          Showing {visibleCount} {unitLabel}
        </span>
        <div
          role="group"
          aria-label="View mode"
          className="inline-flex items-center bg-surface-container-low border border-outline rounded-full p-1 gap-1"
        >
          <button
            type="button"
            aria-label="Grid view"
            aria-pressed={filters.viewMode === "grid"}
            onClick={() => onUpdateFilter("viewMode", "grid")}
            className={cn(
              "inline-flex items-center justify-center w-8 h-7 rounded-full transition-colors duration-state-change",
              filters.viewMode === "grid"
                ? "bg-surface-container text-on-surface border border-outline"
                : "text-on-surface-variant hover:text-on-surface border border-transparent"
            )}
          >
            <LayoutGrid className="h-[18px] w-[18px]" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="List view"
            aria-pressed={filters.viewMode === "list"}
            onClick={() => onUpdateFilter("viewMode", "list")}
            className={cn(
              "inline-flex items-center justify-center w-8 h-7 rounded-full transition-colors duration-state-change",
              filters.viewMode === "list"
                ? "bg-surface-container text-on-surface border border-outline"
                : "text-on-surface-variant hover:text-on-surface border border-transparent"
            )}
          >
            <List className="h-[18px] w-[18px]" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
