import type {
  OwnerPortfolioFilters,
  PropertyResponse,
  PublicPropertyFilters,
} from "@/features/property-management/types/property.types";

/**
 * Filters public AVAILABLE listings by city, property type, and maximum monthly MAD budget.
 * @param properties Available properties fetched from backend.
 * @param filters Active hero search filter state.
 * @returns Filtered list of matching properties.
 * @example filterPublicProperties(items, { city: "Marrakech", type: "ALL", maxBudget: 5000 })
 */
export function filterPublicProperties(
  properties: readonly PropertyResponse[],
  filters: PublicPropertyFilters
): PropertyResponse[] {
  return properties.filter((item) => {
    const matchCity = filters.city === "ALL" || item.city === filters.city;
    const matchType = filters.type === "ALL" || item.type === filters.type;
    const matchBudget =
      filters.maxBudget === null ||
      filters.maxBudget <= 0 ||
      item.monthlyPrice <= filters.maxBudget;
    return matchCity && matchType && matchBudget;
  });
}

/**
 * Filters an owner's property portfolio by search query, status tab, type, and city.
 * @param properties Owner properties fetched from backend.
 * @param filters Active dashboard filter state.
 * @returns Filtered list matching all criteria.
 * @example filterOwnerProperties(items, state)
 */
export function filterOwnerProperties(
  properties: readonly PropertyResponse[],
  filters: OwnerPortfolioFilters
): PropertyResponse[] {
  const query = filters.search.trim().toLowerCase();
  return properties.filter((item) => {
    const matchSearch =
      !query ||
      item.title.toLowerCase().includes(query) ||
      item.city.toLowerCase().includes(query) ||
      item.address.toLowerCase().includes(query);
    const matchStatus = filters.status === "ALL" || item.status === filters.status;
    const matchType = filters.type === "ALL" || item.type === filters.type;
    const matchCity = filters.city === "ALL" || item.city === filters.city;
    return matchSearch && matchStatus && matchType && matchCity;
  });
}

/**
 * Builds a sorted list of unique cities merged with baseline Moroccan cities.
 * @param properties Loaded property list.
 * @param seedCities Default cities shown in dropdowns.
 * @returns Sorted deduplicated array of city names.
 * @example extractDistinctCities(items, ["Errachidia", "Marrakech", "Meknès"])
 */
export function extractDistinctCities(
  properties: readonly PropertyResponse[],
  seedCities: readonly string[] = []
): string[] {
  const set = new Set<string>(seedCities);
  for (const prop of properties) {
    const trimmed = prop.city.trim();
    if (trimmed) {
      set.add(trimmed);
    }
  }
  return Array.from(set).sort((a, b) => a.localeCompare(b));
}
