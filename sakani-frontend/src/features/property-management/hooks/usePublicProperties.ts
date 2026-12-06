"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { propertyApi } from "@/features/property-management/api/property.api";
import type {
  PropertyResponse,
  PublicPropertyFilters,
} from "@/features/property-management/types/property.types";
import {
  extractDistinctCities,
  filterPublicProperties,
} from "@/features/property-management/utils/property-filters";
import { ApiClientError } from "@/shared/api/api-error.types";

const DEFAULT_PUBLIC_FILTERS: PublicPropertyFilters = {
  city: "ALL",
  type: "ALL",
  maxBudget: null,
};

const SEED_CITIES = ["Errachidia", "Marrakech", "Meknès"];

function toLoadErrorMessage(error: unknown): string {
  return error instanceof ApiClientError
    ? error.message
    : "Unable to load available properties right now.";
}

/**
 * Fetches live AVAILABLE properties and manages Homepage Hero Search Pill filtering.
 * @returns Properties, loading/error states, distinct cities, and filter handlers.
 * @example const { filteredProperties, applyFilters, resetFilters } = usePublicProperties();
 */
export function usePublicProperties() {
  const [properties, setProperties] = useState<PropertyResponse[]>([]);
  const [filters, setFilters] = useState<PublicPropertyFilters>(DEFAULT_PUBLIC_FILTERS);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    propertyApi
      .getAvailableProperties(controller.signal)
      .then((data) => {
        setProperties(data);
        setErrorMessage(null);
        setIsLoading(false);
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) {
          return;
        }
        setErrorMessage(toLoadErrorMessage(error));
        setIsLoading(false);
      });
    return () => controller.abort();
  }, []);

  const retry = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage(null);
    try {
      const data = await propertyApi.getAvailableProperties();
      setProperties(data);
    } catch (error: unknown) {
      setErrorMessage(toLoadErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  }, []);

  const cities = useMemo(
    () => extractDistinctCities(properties, SEED_CITIES),
    [properties]
  );

  const filteredProperties = useMemo(
    () => filterPublicProperties(properties, filters),
    [properties, filters]
  );

  const resetFilters = useCallback(() => {
    setFilters(DEFAULT_PUBLIC_FILTERS);
  }, []);

  return {
    totalAvailable: properties.length,
    filteredProperties,
    cities,
    filters,
    isLoading,
    errorMessage,
    applyFilters: setFilters,
    resetFilters,
    retry: () => void retry(),
  };
}
