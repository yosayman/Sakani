import type {
  CreatePropertyCommand,
  PropertyResponse,
  PropertyStatus,
  UpdatePropertyCommand,
  UpdatePropertyStatusCommand,
} from "@/features/property-management/types/property.types";
import { apiClient } from "@/shared/api/api-client";

/**
 * Property Management REST API client wrapping /api/v1/properties endpoints.
 * @example const items = await propertyApi.getAvailableProperties();
 */
export const propertyApi = {
  /** Fetches all AVAILABLE properties for public discovery. */
  getAvailableProperties: (signal?: AbortSignal): Promise<PropertyResponse[]> =>
    propertyApi.getByStatus("AVAILABLE", signal),

  /** Fetches properties filtered by a given PropertyStatus. */
  getByStatus: (
    status: PropertyStatus,
    signal?: AbortSignal
  ): Promise<PropertyResponse[]> =>
    apiClient.get<PropertyResponse[]>(
      `/properties?status=${encodeURIComponent(status)}`,
      { signal }
    ),

  /** Fetches all properties regardless of status. */
  getAllProperties: (signal?: AbortSignal): Promise<PropertyResponse[]> =>
    apiClient.get<PropertyResponse[]>("/properties", { signal }),

  /** Fetches all properties owned by a specific owner ID. */
  getByOwner: (
    ownerId: number,
    signal?: AbortSignal
  ): Promise<PropertyResponse[]> =>
    apiClient.get<PropertyResponse[]>(`/properties/owner/${ownerId}`, { signal }),

  /** Fetches a single property by numeric ID. */
  getById: (id: number, signal?: AbortSignal): Promise<PropertyResponse> =>
    apiClient.get<PropertyResponse>(`/properties/${id}`, { signal }),

  /** Creates a new property via POST /api/v1/properties. */
  create: (command: CreatePropertyCommand): Promise<PropertyResponse> =>
    apiClient.post<PropertyResponse>("/properties", command),

  /** Updates mutable details of an existing property via PUT /api/v1/properties/{id}. */
  update: (id: number, command: UpdatePropertyCommand): Promise<PropertyResponse> =>
    apiClient.put<PropertyResponse>(`/properties/${id}`, command),

  /** Changes a property's availability status via PATCH /api/v1/properties/{id}/status. */
  updateStatus: (
    id: number,
    command: UpdatePropertyStatusCommand
  ): Promise<PropertyResponse> =>
    apiClient.patch<PropertyResponse>(`/properties/${id}/status`, command),

  /** Deletes a property permanently via DELETE /api/v1/properties/{id}. */
  remove: (id: number): Promise<void> =>
    apiClient.delete(`/properties/${id}`),
};
