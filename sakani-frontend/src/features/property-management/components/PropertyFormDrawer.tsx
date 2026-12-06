"use client";

import { useEffect, useState, type FormEvent } from "react";
import { AlertCircle, Save, X } from "lucide-react";
import { PropertyFormFields } from "@/features/property-management/components/PropertyFormFields";
import type {
  CreatePropertyCommand,
  PropertyResponse,
  UpdatePropertyCommand,
} from "@/features/property-management/types/property.types";
import {
  validatePropertyForm,
  type PropertyFormValues,
} from "@/features/property-management/utils/property-validation";
import { ApiClientError } from "@/shared/api/api-error.types";

interface PropertyFormDrawerProps {
  open: boolean;
  editingProperty: PropertyResponse | null;
  ownerId: number;
  isSaving: boolean;
  onClose: () => void;
  onCreate: (command: CreatePropertyCommand) => Promise<PropertyResponse>;
  onUpdate: (id: number, command: UpdatePropertyCommand) => Promise<PropertyResponse>;
}

function toInitialValues(property: PropertyResponse | null): PropertyFormValues {
  if (!property) {
    return {
      title: "",
      description: "",
      address: "",
      city: "",
      monthlyPrice: "",
      area: "",
      type: "APARTMENT",
    };
  }
  return {
    title: property.title,
    description: property.description ?? "",
    address: property.address,
    city: property.city,
    monthlyPrice: String(property.monthlyPrice),
    area: String(property.area),
    type: property.type,
  };
}

function DrawerFormContent({
  editingProperty,
  ownerId,
  isSaving,
  onClose,
  onCreate,
  onUpdate,
}: Omit<PropertyFormDrawerProps, "open">) {
  const [values, setValues] = useState<PropertyFormValues>(() =>
    toInitialValues(editingProperty)
  );
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const isEditing = editingProperty !== null;

  const updateField = <K extends keyof PropertyFormValues>(
    field: K,
    value: PropertyFormValues[K]
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setFieldErrors((prev) => ({ ...prev, [field]: "" }));
    setServerError(null);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const errors = validatePropertyForm(values);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    const basePayload: UpdatePropertyCommand = {
      title: values.title.trim(),
      description: values.description.trim() || undefined,
      address: values.address.trim(),
      city: values.city.trim(),
      monthlyPrice: Number(values.monthlyPrice),
      area: Number(values.area),
      type: values.type,
    };

    try {
      if (isEditing && editingProperty) {
        await onUpdate(editingProperty.id, basePayload);
      } else {
        await onCreate({ ...basePayload, ownerId });
      }
      onClose();
    } catch (error: unknown) {
      if (error instanceof ApiClientError) {
        if (error.fieldErrors) {
          setFieldErrors(error.fieldErrors);
        }
        setServerError(error.message);
      } else {
        setServerError("Failed to save property. Please try again.");
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex h-full flex-col justify-between">
      <div className="flex-1 overflow-y-auto p-gutter-xl space-y-gutter-lg">
        {serverError ? (
          <div
            role="alert"
            className="flex items-start gap-gutter-sm rounded-card border border-error/30 bg-error/5 px-gutter-md py-gutter-md text-error"
          >
            <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" aria-hidden="true" />
            <p className="font-body text-body-sm">{serverError}</p>
          </div>
        ) : null}

        <PropertyFormFields
          values={values}
          fieldErrors={fieldErrors}
          onChange={updateField}
        />
      </div>

      <div className="border-t border-outline bg-surface-container-high px-gutter-xl py-gutter-lg flex items-center justify-end gap-gutter-sm">
        <button
          type="button"
          disabled={isSaving}
          onClick={onClose}
          className="rounded-full border border-outline bg-surface-container px-gutter-lg py-2 font-label text-label-lg text-on-surface hover:border-outline-variant transition-colors duration-state-change"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isSaving}
          className="inline-flex items-center gap-gutter-sm rounded-full bg-primary px-gutter-xl py-2 font-label text-label-lg text-on-primary hover:opacity-90 disabled:opacity-60 transition-opacity duration-state-change"
        >
          <Save className="h-4 w-4" aria-hidden="true" />
          <span>
            {isSaving
              ? "Saving..."
              : isEditing
                ? "Save Changes"
                : "Publish Property"}
          </span>
        </button>
      </div>
    </form>
  );
}

/**
 * Editorial Light slide-over drawer supporting both adding and editing a property.
 * @param props Open flag, optional editingProperty, ownerId, saving state, and handlers.
 * @returns Slide-over drawer dialog or null when closed.
 * @example <PropertyFormDrawer open={open} editingProperty={selected} ownerId={user.id} ... />
 */
export function PropertyFormDrawer({
  open,
  editingProperty,
  ownerId,
  isSaving,
  onClose,
  onCreate,
  onUpdate,
}: PropertyFormDrawerProps) {
  useEffect(() => {
    if (!open) {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !isSaving) {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, isSaving, onClose]);

  if (!open) {
    return null;
  }

  return (
    <div role="dialog" aria-modal="true" aria-labelledby="drawer-title" className="fixed inset-0 z-50 flex justify-end">
      <div
        onClick={() => !isSaving && onClose()}
        className="fixed inset-0 bg-secondary/40 backdrop-blur-xs transition-opacity duration-surface-enter"
        aria-hidden="true"
      />
      <section className="relative z-10 flex h-full w-full max-w-lg flex-col border-l border-outline bg-surface-container editorial-shadow-lg transition-transform duration-surface-enter">
        <header className="flex items-center justify-between border-b border-outline px-gutter-xl py-gutter-lg">
          <div>
            <h2 id="drawer-title" className="font-headline text-headline-md text-on-surface">
              {editingProperty ? "Edit Property" : "Add New Property"}
            </h2>
            <p className="font-body text-body-sm text-on-surface-variant">
              {editingProperty
                ? "Update pricing, details, or location for this unit."
                : "Publish a new Moroccan residence to your Sakani portfolio."}
            </p>
          </div>
          <button
            type="button"
            disabled={isSaving}
            onClick={onClose}
            aria-label="Close drawer"
            className="rounded-full border border-outline p-2 text-on-surface-variant hover:text-on-surface transition-colors duration-state-change"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </header>

        <div className="flex-1 min-h-0">
          <DrawerFormContent
            key={editingProperty ? `edit-${editingProperty.id}` : "create-new"}
            editingProperty={editingProperty}
            ownerId={ownerId}
            isSaving={isSaving}
            onClose={onClose}
            onCreate={onCreate}
            onUpdate={onUpdate}
          />
        </div>
      </section>
    </div>
  );
}
