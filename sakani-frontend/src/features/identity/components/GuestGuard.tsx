"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/features/identity/hooks/useAuth";
import { getPostAuthRoute } from "@/features/identity/utils/auth-validation";

/**
 * Redirects already-authenticated users away from /login and /register to their role home.
 * @param props Auth form children.
 * @returns Children when unauthenticated or hydrating.
 * @example <GuestGuard><LoginForm /></GuestGuard>
 */
export function GuestGuard({ children }: { children: ReactNode }) {
  const router = useRouter();
  const { isHydrated, isAuthenticated, user } = useAuth();

  useEffect(() => {
    if (isHydrated && isAuthenticated && user) {
      router.replace(getPostAuthRoute(user.role));
    }
  }, [isHydrated, isAuthenticated, user, router]);

  if (isHydrated && isAuthenticated) {
    return null;
  }

  return <>{children}</>;
}
