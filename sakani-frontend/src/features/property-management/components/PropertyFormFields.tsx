"use client";

import type { PropertyType } from "@/features/property-management/types/property.types";
import type { PropertyFormValues } from "@/features/property-management/utils/property-validation";
import { FormField } from "@/shared/components/FormField";
import { cn } from "@/shared/utils/formatters";

interface PropertyFormFieldsProps {
  values: PropertyFormValues;
  fieldErrors: Record<string, string>;
  onChange: <K extends keyof PropertyFormValues>(
    field: K,
    value: PropertyFormValues[K]
  ) => void;
}

const PROPERTY_TYPES: readonly PropertyType[] = [
  "APARTMENT",
  "VILLA",
  "STUDIO",
  "HOUSE",
  "ROOM",
];

/**
 * Modular form field set used inside PropertyFormDrawer for create & edit modes.
 * @param props Form values, field-level errors, and change handler.
 * @returns Controlled input fields matching CreatePropertyCommand & UpdatePropertyCommand.
 * @example <PropertyFormFields values={values} fieldErrors={errors} onChange={updateField} />
 */
export function PropertyFormFields({
  values,
  fieldErrors,
  onChange,
}: PropertyFormFieldsProps) {
  return (
    <div className="flex flex-col gap-gutter-md">
      <FormField
        id="prop-title"
        label="Property Title *"
        placeholder="e.g. Appartement moderne centre-ville"
        value={values.title}
        error={fieldErrors.title}
        onChange={(e) => onChange("title", e.target.value)}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <label htmlFor="prop-type" className="font-label text-label-sm text-on-surface">
            Property Type *
          </label>
          <select
            id="prop-type"
            value={values.type}
            onChange={(e) => onChange("type", e.target.value as PropertyType)}
            className={cn(
              "w-full rounded-card border bg-surface-container-high px-gutter-md py-2.5 font-body text-body-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/20",
              fieldErrors.type ? "border-error" : "border-outline focus:border-primary"
            )}
          >
            {PROPERTY_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <FormField
          id="prop-city"
          label="City *"
          placeholder="Errachidia, Marrakech, Meknès..."
          value={values.city}
          error={fieldErrors.city}
          onChange={(e) => onChange("city", e.target.value)}
        />
      </div>

      <FormField
        id="prop-address"
        label="Street Address *"
        placeholder="12 Avenue Hassan II"
        value={values.address}
        error={fieldErrors.address}
        onChange={(e) => onChange("address", e.target.value)}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
        <FormField
          id="prop-price"
          label="Monthly Price (MAD) *"
          type="number"
          min={1}
          step="100"
          placeholder="2500"
          value={values.monthlyPrice}
          error={fieldErrors.monthlyPrice}
          onChange={(e) => onChange("monthlyPrice", e.target.value)}
        />
        <FormField
          id="prop-area"
          label="Surface Area (m²) *"
          type="number"
          min={1}
          step="1"
          placeholder="75"
          value={values.area}
          error={fieldErrors.area}
          onChange={(e) => onChange("area", e.target.value)}
        />
      </div>

      <div className="flex flex-col gap-gutter-xs">
        <label htmlFor="prop-description" className="font-label text-label-sm text-on-surface">
          Description
        </label>
        <textarea
          id="prop-description"
          rows={3}
          placeholder="Bright apartment near city center amenities..."
          value={values.description}
          onChange={(e) => onChange("description", e.target.value)}
          className="w-full rounded-card border border-outline bg-surface-container-high px-gutter-md py-2.5 font-body text-body-sm text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
      </div>
    </div>
  );
}
