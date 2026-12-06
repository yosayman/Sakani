"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Building2,
  FileText,
  LayoutDashboard,
  LogOut,
  Settings,
  Users,
  X,
} from "lucide-react";
import { useAuth } from "@/features/identity/hooks/useAuth";
import { SakaniLogo } from "@/shared/components/SakaniLogo";
import { useToast } from "@/shared/hooks/useToast";
import { cn, getInitials } from "@/shared/utils/formatters";

interface DashboardSidebarProps {
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const SOON_ITEMS = [
  { label: "Tenants", icon: Users },
  { label: "Contracts", icon: FileText },
];

function SidebarContent({ onCloseMobile }: { onCloseMobile: () => void }) {
  const router = useRouter();
  const { user, logout } = useAuth();
  const { showToast } = useToast();

  const handleLogout = () => {
    logout();
    showToast("Signed out of Sakani.", "info");
    router.replace("/login");
  };

  const fullName = user ? `${user.firstName} ${user.lastName}` : "Sakani Owner";
  const initials = user ? getInitials(user.firstName, user.lastName) : "SO";
  const roleLabel = user?.role ?? "OWNER";

  return (
    <div className="flex h-full flex-col justify-between bg-surface-container">
      <div className="flex flex-col">
        <div className="h-16 px-gutter-lg flex items-center justify-between border-b border-outline">
          <SakaniLogo href="/" />
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close sidebar"
            className="lg:hidden rounded-full p-1 text-on-surface-variant hover:text-on-surface"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Owner navigation" className="p-gutter-md flex flex-col gap-gutter-xs">
          <Link
            href="/"
            onClick={onCloseMobile}
            className="flex items-center gap-gutter-md px-gutter-md py-2.5 rounded-sm text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors duration-state-change"
          >
            <LayoutDashboard className="h-[18px] w-[18px]" aria-hidden="true" />
            <span className="font-label text-label-lg">Overview</span>
          </Link>

          <Link
            href="/dashboard/properties"
            aria-current="page"
            onClick={onCloseMobile}
            className="flex items-center justify-between px-gutter-md py-2.5 rounded-full bg-primary-container text-on-primary-container transition-colors duration-state-change"
          >
            <span className="flex items-center gap-gutter-md">
              <Building2 className="h-[18px] w-[18px] text-primary" aria-hidden="true" />
              <span className="font-label text-label-lg">Properties</span>
            </span>
            <span className="w-2 h-2 rounded-full bg-primary" aria-hidden="true" />
          </Link>

          {SOON_ITEMS.map(({ label, icon: Icon }) => (
            <div
              key={label}
              aria-disabled="true"
              className="flex items-center justify-between px-gutter-md py-2.5 rounded-sm text-on-surface-variant cursor-not-allowed"
            >
              <span className="flex items-center gap-gutter-md">
                <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                <span className="font-label text-label-lg">{label}</span>
              </span>
              <span className="inline-flex items-center bg-surface-container border border-outline text-on-surface-variant font-label text-label-sm px-2 py-0.5 rounded-full uppercase">
                Soon
              </span>
            </div>
          ))}

          <button
            type="button"
            onClick={() => showToast("Account settings will be available soon.", "info")}
            className="flex items-center gap-gutter-md px-gutter-md py-2.5 rounded-sm text-left text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors duration-state-change"
          >
            <Settings className="h-[18px] w-[18px]" aria-hidden="true" />
            <span className="font-label text-label-lg">Settings</span>
          </button>
        </nav>
      </div>

      <div className="p-gutter-md border-t border-outline">
        <div className="bg-surface-container-high border border-outline rounded-card p-gutter-md flex items-center justify-between gap-gutter-sm">
          <div className="flex items-center gap-gutter-md min-w-0">
            <div className="w-9 h-9 shrink-0 rounded-full bg-primary-container border border-primary/20 flex items-center justify-center text-on-primary-container">
              <span className="font-label text-label-lg">{initials}</span>
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-label text-label-lg text-on-surface truncate">
                {fullName}
              </span>
              <span className="font-label text-label-sm text-on-surface-variant uppercase">
                {roleLabel}
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            aria-label="Log out"
            title="Sign out"
            className="w-7 h-7 shrink-0 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors duration-state-change"
          >
            <LogOut className="h-[17px] w-[17px]" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * Editorial Light 240px dashboard sidebar with responsive mobile slide-in drawer.
 * @param props Mobile visibility flag and close handler.
 * @returns Desktop fixed aside and mobile drawer overlay.
 * @example <DashboardSidebar mobileOpen={open} onCloseMobile={() => setOpen(false)} />
 */
export function DashboardSidebar({
  mobileOpen,
  onCloseMobile,
}: DashboardSidebarProps) {
  return (
    <>
      <aside className="hidden lg:block w-60 shrink-0 border-r border-outline bg-surface-container sticky top-0 h-screen">
        <SidebarContent onCloseMobile={onCloseMobile} />
      </aside>

      <div
        className={cn(
          "lg:hidden fixed inset-0 z-40 transition-opacity duration-surface-enter",
          mobileOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        )}
      >
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 bg-secondary/40 backdrop-blur-xs"
          aria-hidden="true"
        />
        <aside className="relative z-10 h-full w-64 border-r border-outline bg-surface-container editorial-shadow-lg">
          <SidebarContent onCloseMobile={onCloseMobile} />
        </aside>
      </div>
    </>
  );
}
