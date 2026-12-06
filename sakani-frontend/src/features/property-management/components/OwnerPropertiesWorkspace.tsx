"use client";

import { useState } from "react";
import { AlertCircle, Menu, Plus, RefreshCw, Search } from "lucide-react";
import { useAuth } from "@/features/identity/hooks/useAuth";
import { PortfolioFilterBar } from "@/features/property-management/components/PortfolioFilterBar";
import { PortfolioKpiGrid } from "@/features/property-management/components/PortfolioKpiGrid";
import { OwnerPropertyCard } from "@/features/property-management/components/PropertyCard";
import { PropertyFormDrawer } from "@/features/property-management/components/PropertyFormDrawer";
import { useOwnerProperties } from "@/features/property-management/hooks/useOwnerProperties";
import type { PropertyResponse } from "@/features/property-management/types/property.types";
import { ConfirmDialog } from "@/shared/components/ConfirmDialog";
import { useDashboardNav } from "@/shared/context/DashboardNavContext";

function PortfolioLoadingSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-gutter-xl">
      {[1, 2, 3].map((item) => (
        <div
          key={item}
          className="h-80 rounded-lg border border-outline bg-surface-container editorial-shadow animate-pulse"
        />
      ))}
    </div>
  );
}

/**
 * Full Owner Properties Portfolio workspace integrating header, KPIs, filters, grid/list, and CRUD modals.
 * @param props Optional callback to open mobile sidebar on small screens.
 * @returns Complete Properties Portfolio workspace.
 * @example <OwnerPropertiesWorkspace onOpenMobileSidebar={...} />
 */
export function OwnerPropertiesWorkspace() {
  const { user } = useAuth();
  const dashboardNav = useDashboardNav();
  const {
    properties,
    filteredProperties,
    metrics,
    cities,
    filters,
    isLoading,
    errorMessage,
    updatingStatusId,
    isSaving,
    isDeleting,
    updateFilter,
    createProperty,
    updateProperty,
    toggleStatus,
    deleteProperty,
    retry,
  } = useOwnerProperties(user?.id);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingProperty, setEditingProperty] = useState<PropertyResponse | null>(null);
  const [deletingProperty, setDeletingProperty] = useState<PropertyResponse | null>(null);

  const openCreateDrawer = () => {
    setEditingProperty(null);
    setDrawerOpen(true);
  };

  const openEditDrawer = (property: PropertyResponse) => {
    setEditingProperty(property);
    setDrawerOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!deletingProperty) {
      return;
    }
    await deleteProperty(deletingProperty.id);
    setDeletingProperty(null);
  };

  return (
    <div className="flex-1 flex flex-col min-w-0">
      <header className="sticky top-0 z-20 bg-surface-container/85 backdrop-blur-md border-b border-outline px-page-margin py-gutter-lg flex flex-wrap items-center justify-between gap-gutter-lg">
        <div className="flex items-center gap-gutter-md">
          {dashboardNav ? (
            <button
              type="button"
              onClick={dashboardNav.openMobileSidebar}
              aria-label="Open navigation menu"
              className="lg:hidden rounded-full border border-outline p-2 text-on-surface"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          ) : null}
          <div className="flex flex-col gap-gutter-xs">
            <h1 className="font-headline text-headline-lg text-on-surface">
              Properties Portfolio
            </h1>
            <p className="font-body text-body-sm text-on-surface-variant">
              Track unit availability, monthly MAD revenue, and active Moroccan listings.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-md">
          <div className="relative flex items-center w-72 lg:w-80 bg-surface-container-high border border-outline rounded-full focus-within:border-primary transition-colors duration-state-change">
            <Search
              className="h-[18px] w-[18px] text-on-surface-variant ml-gutter-lg shrink-0 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              aria-label="Search by title, city, or address"
              placeholder="Search by title, city, or address..."
              value={filters.search}
              onChange={(e) => updateFilter("search", e.target.value)}
              className="w-full bg-transparent border-0 text-body-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:ring-0 py-2 px-gutter-sm"
            />
          </div>

          <button
            type="button"
            onClick={openCreateDrawer}
            className="inline-flex items-center justify-center gap-gutter-xs bg-primary text-on-primary font-label text-label-lg px-gutter-xl py-2.5 rounded-full hover:opacity-90 transition-opacity duration-state-change"
          >
            <Plus className="h-[18px] w-[18px]" aria-hidden="true" />
            <span>Add Property</span>
          </button>
        </div>
      </header>

      <main className="flex-1 px-page-margin py-gutter-xl flex flex-col gap-gutter-xl max-w-[1400px] w-full mx-auto">
        <PortfolioKpiGrid metrics={metrics} />

        <PortfolioFilterBar
          filters={filters}
          cities={cities}
          visibleCount={filteredProperties.length}
          onUpdateFilter={updateFilter}
        />

        <section aria-label="Properties grid">
          {isLoading ? (
            <PortfolioLoadingSkeleton />
          ) : errorMessage ? (
            <div className="bg-surface-container border border-outline rounded-lg p-12 text-center editorial-shadow flex flex-col items-center gap-gutter-md">
              <AlertCircle className="h-8 w-8 text-error" aria-hidden="true" />
              <p className="font-title text-title-md text-on-surface">{errorMessage}</p>
              <button
                type="button"
                onClick={retry}
                className="inline-flex items-center gap-gutter-sm rounded-full border border-outline bg-surface-container-low px-gutter-lg py-2 font-label text-label-lg text-on-surface"
              >
                <RefreshCw className="h-4 w-4" aria-hidden="true" />
                <span>Retry</span>
              </button>
            </div>
          ) : filteredProperties.length === 0 ? (
            <div className="bg-surface-container border border-outline rounded-lg p-12 text-center editorial-shadow flex flex-col items-center gap-gutter-md">
              <p className="font-title text-title-md text-on-surface">
                {properties.length === 0
                  ? "Your portfolio has no properties yet"
                  : "No matching properties"}
              </p>
              <p className="font-body text-body-sm text-on-surface-variant">
                {properties.length === 0
                  ? "Click \"Add Property\" to publish your first Moroccan unit."
                  : "Adjust your search or reset your status, type, and city filters."}
              </p>
              {properties.length === 0 ? (
                <button
                  type="button"
                  onClick={openCreateDrawer}
                  className="inline-flex items-center gap-gutter-xs rounded-full bg-primary px-gutter-xl py-2.5 font-label text-label-lg text-on-primary hover:opacity-90"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span>Add Property</span>
                </button>
              ) : null}
            </div>
          ) : (
            <div
              className={
                filters.viewMode === "list"
                  ? "grid grid-cols-1 gap-gutter-md"
                  : "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-gutter-xl items-stretch"
              }
            >
              {filteredProperties.map((property) => (
                <OwnerPropertyCard
                  key={property.id}
                  property={property}
                  viewMode={filters.viewMode}
                  isUpdatingStatus={updatingStatusId === property.id}
                  onToggleStatus={toggleStatus}
                  onEdit={openEditDrawer}
                  onDelete={setDeletingProperty}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      {user ? (
        <PropertyFormDrawer
          open={drawerOpen}
          editingProperty={editingProperty}
          ownerId={user.id}
          isSaving={isSaving}
          onClose={() => setDrawerOpen(false)}
          onCreate={createProperty}
          onUpdate={updateProperty}
        />
      ) : null}

      <ConfirmDialog
        open={deletingProperty !== null}
        title="Delete property?"
        description={
          deletingProperty
            ? `Are you sure you want to permanently delete "${deletingProperty.title}"? This action cannot be undone.`
            : ""
        }
        isLoading={isDeleting}
        onConfirm={() => void handleConfirmDelete()}
        onCancel={() => setDeletingProperty(null)}
      />
    </div>
  );
}
