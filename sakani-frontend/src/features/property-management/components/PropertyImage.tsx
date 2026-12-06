"use client";

import { useState } from "react";
import Image from "next/image";
import type { PropertyType } from "@/features/property-management/types/property.types";
import {
  FALLBACK_PROPERTY_IMAGE,
  resolvePropertyImage,
} from "@/features/property-management/utils/property-image";
import { cn } from "@/shared/utils/formatters";

interface PropertyImageProps {
  propertyId: number;
  type: PropertyType;
  alt: string;
  sizes?: string;
  className?: string;
}

/**
 * Renders a deterministic property photograph using next/image with automatic fallback on load error.
 * @param props Property ID, PropertyType, accessible alt text, and optional styling.
 * @returns Optimized responsive image filling its relative parent container.
 * @example <PropertyImage propertyId={p.id} type={p.type} alt={p.title} />
 */
export function PropertyImage({
  propertyId,
  type,
  alt,
  sizes = "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw",
  className,
}: PropertyImageProps) {
  const resolvedSrc = resolvePropertyImage({ id: propertyId, type });
  const [hasError, setHasError] = useState(false);

  return (
    <Image
      src={hasError ? FALLBACK_PROPERTY_IMAGE : resolvedSrc}
      alt={alt}
      fill
      sizes={sizes}
      className={cn("object-cover", className)}
      onError={() => setHasError(true)}
    />
  );
}
