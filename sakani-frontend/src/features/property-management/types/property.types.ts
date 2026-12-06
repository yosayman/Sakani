/**
 * Mirrors com.sakani.propertymanagement.domain.model.PropertyType.
 */
export type PropertyType = "APARTMENT" | "HOUSE" | "STUDIO" | "VILLA" | "ROOM";

/**
 * Mirrors com.sakani.propertymanagement.domain.model.PropertyStatus.
 */
export type PropertyStatus =
  | "AVAILABLE"
  | "RENTED"
  | "UNDER_MAINTENANCE"
  | "UNAVAILABLE";

/**
 * Mirrors com.sakani.propertymanagement.application.dto.CreatePropertyCommand.
 */
export interface CreatePropertyCommand {
  title: string;
  description?: string;
  address: string;
  city: string;
  monthlyPrice: number;
  area: number;
  type: PropertyType;
  ownerId: number;
}

/**
 * Mirrors com.sakani.propertymanagement.application.dto.UpdatePropertyCommand.
 */
export interface UpdatePropertyCommand {
  title: string;
  description?: string;
  address: string;
  city: string;
  monthlyPrice: number;
  area: number;
  type: PropertyType;
}

/**
 * Mirrors com.sakani.propertymanagement.application.dto.UpdatePropertyStatusCommand.
 */
export interface UpdatePropertyStatusCommand {
  status: PropertyStatus;
}

/**
 * Mirrors com.sakani.propertymanagement.application.dto.PropertyResponse.
 */
export interface PropertyResponse {
  id: number;
  title: string;
  description: string | null;
  address: string;
  city: string;
  monthlyPrice: number;
  area: number;
  status: PropertyStatus;
  type: PropertyType;
  ownerId: number;
}

/**
 * Public Homepage hero search filter values.
 */
export interface PublicPropertyFilters {
  city: string | "ALL";
  type: PropertyType | "ALL";
  maxBudget: number | null;
}

/**
 * Owner portfolio dashboard filter and view mode state.
 */
export interface OwnerPortfolioFilters {
  search: string;
  status: "ALL" | "AVAILABLE" | "RENTED";
  type: PropertyType | "ALL";
  city: string | "ALL";
  viewMode: "grid" | "list";
}

/**
 * Aggregated owner portfolio KPI summary values.
 */
export interface PortfolioMetrics {
  totalCount: number;
  cityCount: number;
  availableCount: number;
  rentedCount: number;
  occupancyPercent: number;
  estimatedMonthlyRevenue: number;
}
