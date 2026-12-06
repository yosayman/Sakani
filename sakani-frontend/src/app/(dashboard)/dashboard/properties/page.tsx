import type { Metadata } from "next";
import { OwnerPropertiesWorkspace } from "@/features/property-management/components/OwnerPropertiesWorkspace";

export const metadata: Metadata = {
  title: "Properties Portfolio — Sakani Dashboard",
  description: "Manage your Moroccan property listings, availability, and revenue.",
};

/**
 * Protected Owner Properties Portfolio page route.
 * @returns OwnerPropertiesWorkspace component.
 * @example <OwnerPropertiesPage />
 */
export default function OwnerPropertiesPage() {
  return <OwnerPropertiesWorkspace />;
}
