import type { PropertyType } from "@/features/property-management/types/property.types";

export interface PropertyFormValues {
  title: string;
  description: string;
  address: string;
  city: string;
  monthlyPrice: string;
  area: string;
  type: PropertyType;
}

/**
 * Validates create/update property inputs matching Spring Boot bean and domain constraints.
 * @param values Current drawer form values.
 * @returns Map of field name to validation message (empty when valid).
 * @example const errors = validatePropertyForm(values);
 */
export function validatePropertyForm(
  values: PropertyFormValues
): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!values.title.trim()) {
    errors.title = "Title is required.";
  }
  if (!values.address.trim()) {
    errors.address = "Address is required.";
  }
  if (!values.city.trim()) {
    errors.city = "City is required.";
  }

  const price = Number(values.monthlyPrice);
  if (!values.monthlyPrice.trim() || Number.isNaN(price) || price <= 0) {
    errors.monthlyPrice = "Monthly price must be greater than zero.";
  }

  const area = Number(values.area);
  if (!values.area.trim() || Number.isNaN(area) || area <= 0) {
    errors.area = "Area must be greater than zero.";
  }

  return errors;
}
