"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { propertyApi } from "@/features/property-management/api/property.api";
import type {
  CreatePropertyCommand,
  OwnerPortfolioFilters,
  PropertyResponse,
  PropertyStatus,
  UpdatePropertyCommand,
} from "@/features/property-management/types/property.types";
import {
  extractDistinctCities,
  filterOwnerProperties,
} from "@/features/property-management/utils/property-filters";
import { calculatePortfolioMetrics } from "@/features/property-management/utils/property-metrics";
import { ApiClientError } from "@/shared/api/api-error.types";
import { useToast } from "@/shared/hooks/useToast";

const INITIAL_FILTERS: OwnerPortfolioFilters = {
  search: "",
  status: "ALL",
  type: "ALL",
  city: "ALL",
  viewMode: "grid",
};

const SEED_CITIES = ["Errachidia", "Marrakech", "Meknès"];

function toPortfolioErrorMessage(error: unknown, fallback: string): string {
  return error instanceof ApiClientError ? error.message : fallback;
}

/**
 * Manages Owner Dashboard property data fetching, KPI computation, filtering, and CRUD mutations.
 * @param ownerId Authenticated owner's numeric user ID.
 * @returns Portfolio state, derived metrics/filters, and CRUD handlers.
 * @example const portfolio = useOwnerProperties(user.id);
 */
export function useOwnerProperties(ownerId: number | undefined) {
  const { showToast } = useToast();

  const [properties, setProperties] = useState<PropertyResponse[]>([]);
  const [filters, setFilters] = useState<OwnerPortfolioFilters>(INITIAL_FILTERS);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [updatingStatusId, setUpdatingStatusId] = useState<number | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!ownerId) {
      return;
    }
    const controller = new AbortController();
    propertyApi
      .getByOwner(ownerId, controller.signal)
      .then((data) => {
        setProperties(data);
        setErrorMessage(null);
        setIsLoading(false);
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) {
          return;
        }
        setErrorMessage(
          toPortfolioErrorMessage(error, "Unable to load your property portfolio.")
        );
        setIsLoading(false);
      });
    return () => controller.abort();
  }, [ownerId]);

  const retry = useCallback(async () => {
    if (!ownerId) {
      return;
    }
    setIsLoading(true);
    setErrorMessage(null);
    try {
      const data = await propertyApi.getByOwner(ownerId);
      setProperties(data);
    } catch (error: unknown) {
      setErrorMessage(
        toPortfolioErrorMessage(error, "Unable to load your property portfolio.")
      );
    } finally {
      setIsLoading(false);
    }
  }, [ownerId]);

  const metrics = useMemo(() => calculatePortfolioMetrics(properties), [properties]);
  const cities = useMemo(
    () => extractDistinctCities(properties, SEED_CITIES),
    [properties]
  );
  const filteredProperties = useMemo(
    () => filterOwnerProperties(properties, filters),
    [properties, filters]
  );

  const updateFilter = useCallback(
    <K extends keyof OwnerPortfolioFilters>(key: K, value: OwnerPortfolioFilters[K]) => {
      setFilters((prev) => ({ ...prev, [key]: value }));
    },
    []
  );

  const createProperty = useCallback(
    async (command: CreatePropertyCommand): Promise<PropertyResponse> => {
      setIsSaving(true);
      try {
        const created = await propertyApi.create(command);
        setProperties((prev) => [created, ...prev]);
        showToast("Property added to your portfolio.", "success");
        return created;
      } finally {
        setIsSaving(false);
      }
    },
    [showToast]
  );

  const updateProperty = useCallback(
    async (id: number, command: UpdatePropertyCommand): Promise<PropertyResponse> => {
      setIsSaving(true);
      try {
        const updated = await propertyApi.update(id, command);
        setProperties((prev) => prev.map((item) => (item.id === id ? updated : item)));
        showToast("Property details updated.", "success");
        return updated;
      } finally {
        setIsSaving(false);
      }
    },
    [showToast]
  );

  const toggleStatus = useCallback(
    async (property: PropertyResponse): Promise<void> => {
      const nextStatus: PropertyStatus =
        property.status === "AVAILABLE" ? "RENTED" : "AVAILABLE";
      setUpdatingStatusId(property.id);
      try {
        const updated = await propertyApi.updateStatus(property.id, {
          status: nextStatus,
        });
        setProperties((prev) =>
          prev.map((item) => (item.id === property.id ? updated : item))
        );
        showToast(`Status changed to ${nextStatus}.`, "success");
      } catch (error: unknown) {
        showToast(
          toPortfolioErrorMessage(error, "Failed to update property status."),
          "error"
        );
      } finally {
        setUpdatingStatusId(null);
      }
    },
    [showToast]
  );

  const deleteProperty = useCallback(
    async (id: number): Promise<void> => {
      setIsDeleting(true);
      try {
        await propertyApi.remove(id);
        setProperties((prev) => prev.filter((item) => item.id !== id));
        showToast("Property deleted.", "info");
      } catch (error: unknown) {
        showToast(
          toPortfolioErrorMessage(error, "Failed to delete property."),
          "error"
        );
      } finally {
        setIsDeleting(false);
      }
    },
    [showToast]
  );

  return {
    properties,
    filteredProperties,
    metrics,
    cities,
    filters,
    isLoading,
    errorMessage,
    updatingStatusId,
    isSaving,
    isDeleting,
    updateFilter,
    createProperty,
    updateProperty,
    toggleStatus,
    deleteProperty,
    retry: () => void retry(),
  };
}
