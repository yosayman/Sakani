"use client";

import { useState, type FormEvent } from "react";
import { Banknote, Building2, MapPin, Search } from "lucide-react";
import type {
  PropertyType,
  PublicPropertyFilters,
} from "@/features/property-management/types/property.types";

interface HeroSearchPillProps {
  cities: readonly string[];
  initialFilters: PublicPropertyFilters;
  onSearch: (filters: PublicPropertyFilters) => void;
}

/**
 * Floating Editorial Light search pill filtering listings by City, Property Type, and Max Budget.
 * @param props Available cities list, initial filter values, and submit callback.
 * @returns Responsive pill search bar form.
 * @example <HeroSearchPill cities={cities} initialFilters={filters} onSearch={handleSearch} />
 */
export function HeroSearchPill({
  cities,
  initialFilters,
  onSearch,
}: HeroSearchPillProps) {
  const [city, setCity] = useState<string>(initialFilters.city);
  const [type, setType] = useState<PropertyType | "ALL">(initialFilters.type);
  const [budgetInput, setBudgetInput] = useState<string>(
    initialFilters.maxBudget ? String(initialFilters.maxBudget) : ""
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parsedBudget = Number(budgetInput);
    onSearch({
      city,
      type,
      maxBudget:
        budgetInput.trim() && !Number.isNaN(parsedBudget) && parsedBudget > 0
          ? parsedBudget
          : null,
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-surface-container border border-outline rounded-xl lg:rounded-full p-2 editorial-shadow-lg flex flex-col lg:flex-row items-stretch lg:items-center gap-1"
    >
      <div className="flex-1 flex items-center gap-gutter-sm px-gutter-md py-2 lg:border-r border-outline min-w-0">
        <MapPin className="h-[18px] w-[18px] text-primary shrink-0" aria-hidden="true" />
        <div className="flex flex-col min-w-0 flex-1">
          <label
            htmlFor="hero-city"
            className="font-label text-label-sm text-on-surface-variant whitespace-nowrap"
          >
            City
          </label>
          <select
            id="hero-city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="bg-transparent border-0 p-0 pr-6 text-body-sm font-medium text-on-surface focus:outline-none focus:ring-0 truncate"
          >
            <option value="ALL">Errachidia, Marrakech, Meknès...</option>
            {cities.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex-1 flex items-center gap-gutter-sm px-gutter-md py-2 lg:border-r border-outline min-w-0">
        <Building2 className="h-[18px] w-[18px] text-primary shrink-0" aria-hidden="true" />
        <div className="flex flex-col min-w-0 flex-1">
          <label
            htmlFor="hero-type"
            className="font-label text-label-sm text-on-surface-variant whitespace-nowrap"
          >
            Property Type
          </label>
          <select
            id="hero-type"
            value={type}
            onChange={(e) => setType(e.target.value as PropertyType | "ALL")}
            className="bg-transparent border-0 p-0 pr-6 text-body-sm font-medium text-on-surface focus:outline-none focus:ring-0"
          >
            <option value="ALL">All Types</option>
            <option value="APARTMENT">Apartment</option>
            <option value="VILLA">Villa</option>
            <option value="STUDIO">Studio</option>
            <option value="HOUSE">House</option>
            <option value="ROOM">Room</option>
          </select>
        </div>
      </div>

      <div className="flex-1 flex items-center gap-gutter-sm px-gutter-md py-2 min-w-0">
        <Banknote className="h-[18px] w-[18px] text-primary shrink-0" aria-hidden="true" />
        <div className="flex flex-col min-w-0 flex-1">
          <label
            htmlFor="hero-budget"
            className="font-label text-label-sm text-on-surface-variant whitespace-nowrap"
          >
            Max Budget (MAD)
          </label>
          <input
            id="hero-budget"
            type="number"
            min={500}
            step={500}
            placeholder="e.g. 5000 MAD"
            value={budgetInput}
            onChange={(e) => setBudgetInput(e.target.value)}
            className="bg-transparent border-0 p-0 text-body-sm font-medium text-on-surface placeholder:text-on-surface-variant tabular-nums focus:outline-none focus:ring-0 w-full"
          />
        </div>
      </div>

      <button
        type="submit"
        className="inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary font-label text-label-lg px-gutter-xl py-3 rounded-full hover:opacity-90 transition-opacity duration-state-change shrink-0"
      >
        <Search className="h-[18px] w-[18px]" aria-hidden="true" />
        <span>Search</span>
      </button>
    </form>
  );
}
