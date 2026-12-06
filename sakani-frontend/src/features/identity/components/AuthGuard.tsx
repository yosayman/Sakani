"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/features/identity/hooks/useAuth";
import type { Role } from "@/features/identity/types/auth.types";
import { getPostAuthRoute } from "@/features/identity/utils/auth-validation";

interface AuthGuardProps {
  allowedRoles: readonly Role[];
  children: ReactNode;
}

function DashboardLoadingSkeleton() {
  return (
    <div className="min-h-screen flex bg-surface">
      <div className="hidden md:block w-60 shrink-0 border-r border-outline bg-surface-container p-gutter-lg">
        <div className="h-9 w-32 rounded-sm bg-surface-container-low animate-pulse" />
        <div className="mt-8 space-y-3">
          <div className="h-10 rounded-full bg-surface-container-low animate-pulse" />
          <div className="h-10 rounded-sm bg-surface-container-low animate-pulse" />
        </div>
      </div>
      <div className="flex-1 p-page-margin space-y-6">
        <div className="h-12 w-64 rounded-lg bg-surface-container-low animate-pulse" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
          {[1, 2, 3, 4].map((idx) => (
            <div key={idx} className="h-28 rounded-lg border border-outline bg-surface-container animate-pulse" />
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * Protects private routes by verifying SSR hydration, session presence, and allowed role.
 * Unauthenticated users redirect to /login; disallowed roles (e.g. TENANT) redirect via getPostAuthRoute.
 * @param props Allowed roles array and guarded child content.
 * @returns Guarded children when authorized, or loading skeleton during hydration/redirect.
 * @example <AuthGuard allowedRoles={["OWNER", "ADMIN"]}>{children}</AuthGuard>
 */
export function AuthGuard({ allowedRoles, children }: AuthGuardProps) {
  const router = useRouter();
  const { isHydrated, isAuthenticated, user } = useAuth();

  const isAuthorized =
    isHydrated && isAuthenticated && user !== null && allowedRoles.includes(user.role);

  useEffect(() => {
    if (!isHydrated) {
      return;
    }
    if (!isAuthenticated || !user) {
      router.replace("/login");
      return;
    }
    if (!allowedRoles.includes(user.role)) {
      router.replace(getPostAuthRoute(user.role));
    }
  }, [isHydrated, isAuthenticated, user, allowedRoles, router]);

  if (!isAuthorized) {
    return <DashboardLoadingSkeleton />;
  }

  return <>{children}</>;
}
