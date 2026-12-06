"use client";

import { MapPin, Pencil, Ruler, Trash2 } from "lucide-react";
import { PropertyImage } from "@/features/property-management/components/PropertyImage";
import type { PropertyResponse } from "@/features/property-management/types/property.types";
import { StatusBadge } from "@/shared/components/StatusBadge";
import { formatArea, formatMAD } from "@/shared/utils/formatters";

interface OwnerActionsProps {
  property: PropertyResponse;
  isUpdatingStatus: boolean;
  onToggleStatus: (property: PropertyResponse) => void;
  onEdit: (property: PropertyResponse) => void;
  onDelete: (property: PropertyResponse) => void;
}

function getToggleLabel(status: PropertyResponse["status"]): string {
  return status === "AVAILABLE" ? "Mark Rented" : "Mark Available";
}

function OwnerCardActions({
  property,
  isUpdatingStatus,
  onToggleStatus,
  onEdit,
  onDelete,
}: OwnerActionsProps) {
  return (
    <div className="flex items-center justify-between gap-gutter-sm w-full">
      <button
        type="button"
        disabled={isUpdatingStatus}
        onClick={() => onToggleStatus(property)}
        className="bg-surface-container border border-outline text-on-surface font-label text-label-sm px-3 py-1.5 rounded-full hover:border-outline-variant disabled:opacity-60 transition-colors duration-state-change"
      >
        {isUpdatingStatus ? "Updating..." : getToggleLabel(property.status)}
      </button>
      <div className="flex items-center gap-gutter-xs">
        <button
          type="button"
          onClick={() => onEdit(property)}
          aria-label={`Edit ${property.title}`}
          className="w-8 h-8 rounded-full bg-surface-container border border-outline text-on-surface-variant hover:text-on-surface flex items-center justify-center transition-colors duration-state-change"
        >
          <Pencil className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => onDelete(property)}
          aria-label={`Delete ${property.title}`}
          className="w-8 h-8 rounded-full bg-surface-container border border-outline text-on-surface-variant hover:text-error hover:border-error/40 flex items-center justify-center transition-colors duration-state-change"
        >
          <Trash2 className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

/**
 * Public Homepage property card matching the Editorial Light listing design.
 * @param props PropertyResponse record to display.
 * @returns Elevated property card article.
 * @example <PublicPropertyCard property={item} />
 */
export function PublicPropertyCard({ property }: { property: PropertyResponse }) {
  return (
    <article className="bg-surface-container border border-outline rounded-lg overflow-hidden editorial-shadow hover:border-outline-variant transition-colors duration-state-change flex flex-col h-full">
      <div className="relative h-56 bg-surface-container-low overflow-hidden">
        <PropertyImage
          propertyId={property.id}
          type={property.type}
          alt={`${property.title} — ${property.city}`}
        />
        <span className="absolute top-3 left-3 bg-surface-container/90 backdrop-blur-md border border-outline text-on-surface font-label text-label-sm px-3 py-1 rounded-full uppercase">
          {property.type}
        </span>
        <StatusBadge status={property.status} className="absolute top-3 right-3" />
      </div>

      <div className="p-gutter-xl flex flex-col justify-between gap-gutter-md flex-1">
        <header className="flex flex-col gap-gutter-xs">
          <h3 className="font-title text-title-md text-on-surface text-balance">
            {property.title} &mdash; {property.city}
          </h3>
          <p className="flex items-center gap-gutter-xs font-body text-body-sm text-on-surface-variant">
            <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              {property.address}, {property.city}
            </span>
          </p>
        </header>

        <div className="flex items-center justify-between pt-gutter-md border-t border-outline">
          <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
            {formatArea(property.area)}
          </span>
          <span className="font-title text-title-md text-on-surface tabular-nums">
            {formatMAD(property.monthlyPrice)} / month
          </span>
        </div>
      </div>
    </article>
  );
}

/**
 * Owner dashboard property card supporting both grid and horizontal list layouts.
 * @param props Property record, view mode, updating flag, and CRUD callbacks.
 * @returns Grid card or horizontal list row matching Editorial Light specifications.
 * @example <OwnerPropertyCard property={item} viewMode="grid" ... />
 */
export function OwnerPropertyCard({
  property,
  viewMode,
  isUpdatingStatus,
  onToggleStatus,
  onEdit,
  onDelete,
}: OwnerActionsProps & { viewMode: "grid" | "list" }) {
  if (viewMode === "list") {
    return (
      <article className="bg-surface-container border border-outline rounded-lg overflow-hidden editorial-shadow flex flex-col sm:flex-row items-stretch hover:border-outline-variant transition-colors duration-state-change">
        <div className="relative w-full sm:w-52 h-40 sm:h-auto shrink-0 bg-surface-container-low overflow-hidden">
          <PropertyImage
            propertyId={property.id}
            type={property.type}
            alt={property.title}
            sizes="(max-width: 640px) 100vw, 208px"
          />
          <span className="absolute top-3 left-3 bg-surface-container/90 backdrop-blur-md border border-outline text-on-surface font-label text-label-sm px-2.5 py-0.5 rounded-full uppercase">
            {property.type}
          </span>
        </div>
        <div className="flex-1 p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <div className="flex items-center gap-gutter-sm flex-wrap">
              <h3 className="font-title text-title-md text-on-surface">{property.title}</h3>
              <StatusBadge status={property.status} className="px-2.5 py-0.5" />
            </div>
            <p className="flex items-center gap-gutter-xs font-body text-body-sm text-on-surface-variant">
              <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>
                {property.address}, {property.city}
              </span>
            </p>
          </div>
          <div className="flex items-center gap-gutter-lg flex-wrap">
            <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
              {formatArea(property.area)}
            </span>
            <span className="font-title text-title-md text-on-surface tabular-nums">
              {formatMAD(property.monthlyPrice)} /mo
            </span>
            <div className="sm:w-auto">
              <OwnerCardActions
                property={property}
                isUpdatingStatus={isUpdatingStatus}
                onToggleStatus={onToggleStatus}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="bg-surface-container border border-outline rounded-lg overflow-hidden editorial-shadow hover:border-outline-variant transition-colors duration-state-change flex flex-col h-full">
      <div className="relative h-48 bg-surface-container-low overflow-hidden">
        <PropertyImage propertyId={property.id} type={property.type} alt={property.title} />
        <span className="absolute top-3 left-3 bg-surface-container/90 backdrop-blur-md border border-outline text-on-surface font-label text-label-sm px-3 py-1 rounded-full uppercase">
          {property.type}
        </span>
        <StatusBadge status={property.status} className="absolute top-3 right-3" />
      </div>

      <div className="p-gutter-xl flex flex-col justify-between gap-gutter-md flex-1">
        <header className="flex flex-col gap-gutter-xs">
          <h3 className="font-title text-body-md font-semibold text-on-surface">
            {property.title}
          </h3>
          <p className="flex items-center gap-gutter-xs font-body text-body-sm text-on-surface-variant">
            <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>
              {property.address}, {property.city}
            </span>
          </p>
        </header>

        <div className="flex items-center justify-between pt-gutter-md border-t border-outline">
          <span className="flex items-center gap-gutter-xs font-body text-body-sm text-on-surface-variant tabular-nums">
            <Ruler className="h-4 w-4" aria-hidden="true" />
            <span>{formatArea(property.area)}</span>
          </span>
          <span className="font-title text-title-md text-on-surface tabular-nums">
            {formatMAD(property.monthlyPrice)} /mo
          </span>
        </div>
      </div>

      <footer className="px-gutter-xl py-gutter-md bg-surface-container-high border-t border-outline flex items-center">
        <OwnerCardActions
          property={property}
          isUpdatingStatus={isUpdatingStatus}
          onToggleStatus={onToggleStatus}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      </footer>
    </article>
  );
}
