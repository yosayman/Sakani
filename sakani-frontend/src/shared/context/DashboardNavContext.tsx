"use client";

import { createContext, useContext, type ReactNode } from "react";

interface DashboardNavContextValue {
  openMobileSidebar: () => void;
}

const DashboardNavContext = createContext<DashboardNavContextValue | null>(null);

/**
 * Provides mobile sidebar open callback to dashboard pages rendered inside DashboardLayout.
 * @param props Open callback and child routes.
 * @returns Context provider element.
 * @example <DashboardNavProvider onOpenMobile={...}>{children}</DashboardNavProvider>
 */
export function DashboardNavProvider({
  onOpenMobile,
  children,
}: {
  onOpenMobile: () => void;
  children: ReactNode;
}) {
  return (
    <DashboardNavContext.Provider value={{ openMobileSidebar: onOpenMobile }}>
      {children}
    </DashboardNavContext.Provider>
  );
}

/**
 * Retrieves optional dashboard mobile sidebar trigger hook.
 * @returns openMobileSidebar callback or null outside DashboardLayout.
 * @example const nav = useDashboardNav();
 */
export function useDashboardNav(): DashboardNavContextValue | null {
  return useContext(DashboardNavContext);
}
