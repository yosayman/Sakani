"use client";

import { useState, type ReactNode } from "react";
import { AuthGuard } from "@/features/identity/components/AuthGuard";
import { DashboardSidebar } from "@/shared/components/DashboardSidebar";
import { DashboardNavProvider } from "@/shared/context/DashboardNavContext";

/**
 * Shared protected layout for /dashboard/* routes enforcing OWNER or ADMIN access.
 * @param props Dashboard route page children.
 * @returns Guarded dashboard shell with responsive sidebar.
 * @example <DashboardLayout>{children}</DashboardLayout>
 */
export default function DashboardLayout({ children }: { children: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <AuthGuard allowedRoles={["OWNER", "ADMIN"]}>
      <DashboardNavProvider onOpenMobile={() => setMobileOpen(true)}>
        <div className="min-h-screen flex bg-surface">
          <DashboardSidebar
            mobileOpen={mobileOpen}
            onCloseMobile={() => setMobileOpen(false)}
          />
          <div className="flex-1 flex flex-col min-w-0">{children}</div>
        </div>
      </DashboardNavProvider>
    </AuthGuard>
  );
}
