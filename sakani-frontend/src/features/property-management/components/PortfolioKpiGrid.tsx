import type { ReactNode } from "react";
import { Banknote, Building, CheckCircle2, KeyRound } from "lucide-react";
import type { PortfolioMetrics } from "@/features/property-management/types/property.types";
import { cn, formatMAD } from "@/shared/utils/formatters";

interface KpiCardProps {
  label: string;
  value: string;
  badgeText?: string;
  badgeTone?: string;
  iconBoxTone: string;
  icon: ReactNode;
}

function KpiCard({
  label,
  value,
  badgeText,
  badgeTone = "text-on-surface-variant",
  iconBoxTone,
  icon,
}: KpiCardProps) {
  return (
    <article className="bg-surface-container border border-outline rounded-lg p-gutter-lg editorial-shadow flex flex-col justify-between gap-gutter-md h-full">
      <header className="flex items-center justify-between gap-gutter-sm">
        <span className="font-label text-label-lg text-on-surface-variant">{label}</span>
        <span
          className={cn(
            "w-9 h-9 rounded-sm border flex items-center justify-center shrink-0",
            iconBoxTone
          )}
        >
          {icon}
        </span>
      </header>
      <div className="flex items-center justify-between gap-gutter-sm">
        <p className="font-headline text-headline-md text-on-surface tabular-nums">{value}</p>
        {badgeText ? (
          <span className={cn("font-label text-label-sm tabular-nums", badgeTone)}>
            {badgeText}
          </span>
        ) : null}
      </div>
    </article>
  );
}

/**
 * Renders the 4 dynamic portfolio summary KPI cards matching the Editorial Light dashboard.
 * @param props Calculated PortfolioMetrics object.
 * @returns Responsive 4-card KPI grid.
 * @example <PortfolioKpiGrid metrics={metrics} />
 */
export function PortfolioKpiGrid({ metrics }: { metrics: PortfolioMetrics }) {
  const cityLabel = metrics.cityCount === 1 ? "1 city" : `${metrics.cityCount} cities`;

  return (
    <section
      aria-label="Portfolio summary"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch"
    >
      <KpiCard
        label="Total Properties"
        value={String(metrics.totalCount)}
        badgeText={cityLabel}
        iconBoxTone="bg-surface-container-low border-outline text-on-surface"
        icon={<Building className="h-[18px] w-[18px]" aria-hidden="true" />}
      />
      <KpiCard
        label="Available Units"
        value={String(metrics.availableCount)}
        badgeText="Ready to lease"
        badgeTone="text-on-primary-container"
        iconBoxTone="bg-primary-container border-primary/20 text-primary"
        icon={<CheckCircle2 className="h-[18px] w-[18px]" aria-hidden="true" />}
      />
      <KpiCard
        label="Rented Units"
        value={String(metrics.rentedCount)}
        badgeText={`${metrics.occupancyPercent}% occupied`}
        badgeTone="text-on-warning-container"
        iconBoxTone="bg-warning-container border-warning/20 text-on-warning-container"
        icon={<KeyRound className="h-[18px] w-[18px]" aria-hidden="true" />}
      />
      <KpiCard
        label="Estimated Monthly Revenue"
        value={formatMAD(metrics.estimatedMonthlyRevenue)}
        iconBoxTone="bg-primary-container border-primary/20 text-primary"
        icon={<Banknote className="h-[18px] w-[18px]" aria-hidden="true" />}
      />
    </section>
  );
}
