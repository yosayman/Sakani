import type {
  PortfolioMetrics,
  PropertyResponse,
} from "@/features/property-management/types/property.types";

/**
 * Computes real-time KPI card summary values from an owner's property list.
 * Estimated monthly revenue sums monthlyPrice of RENTED units.
 * @param properties Owner property list returned by the backend.
 * @returns Aggregated portfolio KPI metrics.
 * @example const metrics = calculatePortfolioMetrics(properties);
 */
export function calculatePortfolioMetrics(
  properties: readonly PropertyResponse[]
): PortfolioMetrics {
  const totalCount = properties.length;
  const distinctCities = new Set(properties.map((p) => p.city.trim().toLowerCase()));
  const availableCount = properties.filter((p) => p.status === "AVAILABLE").length;
  const rentedProperties = properties.filter((p) => p.status === "RENTED");
  const rentedCount = rentedProperties.length;

  const occupancyPercent =
    totalCount === 0 ? 0 : Math.round((rentedCount / totalCount) * 100);
  const estimatedMonthlyRevenue = rentedProperties.reduce(
    (sum, item) => sum + item.monthlyPrice,
    0
  );

  return {
    totalCount,
    cityCount: distinctCities.size,
    availableCount,
    rentedCount,
    occupancyPercent,
    estimatedMonthlyRevenue,
  };
}
