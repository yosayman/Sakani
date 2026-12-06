import type { PropertyType } from "@/features/property-management/types/property.types";

const TYPE_IMAGE_VARIANTS: Record<PropertyType, readonly string[]> = {
  APARTMENT: [
    "/images/properties/apartment-1.jpg",
    "/images/properties/apartment-2.jpg",
  ],
  VILLA: ["/images/properties/villa-1.jpg"],
  STUDIO: ["/images/properties/studio-1.jpg"],
  HOUSE: ["/images/properties/house-1.jpg"],
  ROOM: ["/images/properties/room-1.jpg"],
};

export const FALLBACK_PROPERTY_IMAGE = "/images/properties/apartment-1.jpg";

function getVariantsByType(type: PropertyType): readonly string[] {
  switch (type) {
    case "APARTMENT":
      return TYPE_IMAGE_VARIANTS.APARTMENT;
    case "VILLA":
      return TYPE_IMAGE_VARIANTS.VILLA;
    case "STUDIO":
      return TYPE_IMAGE_VARIANTS.STUDIO;
    case "HOUSE":
      return TYPE_IMAGE_VARIANTS.HOUSE;
    case "ROOM":
      return TYPE_IMAGE_VARIANTS.ROOM;
    default: {
      const exhaustiveCheck: never = type;
      return exhaustiveCheck;
    }
  }
}

/**
 * Resolves a deterministic architectural fallback image URL for a property based on its type and ID.
 * @param property Property type, ID, and optional backend imageUrl.
 * @returns Local static asset path (or backend URL when supplied in future versions).
 * @example resolvePropertyImage({ id: 6, type: "APARTMENT" })
 */
export function resolvePropertyImage(property: {
  id: number;
  type: PropertyType;
  imageUrl?: string | null;
}): string {
  if (property.imageUrl && property.imageUrl.trim().length > 0) {
    return property.imageUrl;
  }
  const variants = getVariantsByType(property.type);
  const index = Math.abs(property.id) % variants.length;
  return variants[index] ?? FALLBACK_PROPERTY_IMAGE;
}
