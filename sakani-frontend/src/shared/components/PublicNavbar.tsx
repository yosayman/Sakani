"use client";

import { useState } from "react";
import Link from "next/link";
import { LayoutDashboard, LogOut, Menu, X } from "lucide-react";
import { useAuth } from "@/features/identity/hooks/useAuth";
import { SakaniLogo } from "@/shared/components/SakaniLogo";

const NAV_LINKS = [
  { href: "#listings", label: "Explore Properties" },
  { href: "#for-owners", label: "For Owners" },
  { href: "#how-it-works", label: "How It Works" },
];

/**
 * Sticky glassmorphic top navigation bar for the public Homepage.
 * Hydrates auth actions safely to switch between Sign In / Get Started and Dashboard / Logout.
 * @returns Header navigation bar element.
 * @example <PublicNavbar />
 */
export function PublicNavbar() {
  const { isHydrated, isAuthenticated, user, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const canAccessDashboard = user?.role === "OWNER" || user?.role === "ADMIN";

  return (
    <header className="sticky top-0 z-30 bg-surface-container/85 backdrop-blur-md border-b border-outline">
      <div className="max-w-[1240px] mx-auto px-page-margin py-gutter-lg flex items-center justify-between gap-gutter-lg">
        <SakaniLogo href="/" />

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-gutter-xl">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-label text-label-lg text-on-surface-variant hover:text-on-surface transition-colors duration-state-change"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden sm:flex items-center gap-gutter-md shrink-0">
          {!isHydrated ? (
            <div className="w-40 h-9 rounded-full bg-surface-container-low animate-pulse" />
          ) : isAuthenticated && user ? (
            <>
              {canAccessDashboard ? (
                <Link
                  href="/dashboard/properties"
                  className="inline-flex items-center gap-gutter-sm bg-primary text-on-primary font-label text-label-lg px-gutter-lg py-2 rounded-full hover:opacity-90 transition-opacity duration-state-change"
                >
                  <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
                  <span>Dashboard</span>
                </Link>
              ) : (
                <span className="font-label text-label-lg text-on-surface px-gutter-md py-1.5 rounded-full bg-surface-container-low border border-outline">
                  {user.firstName} {user.lastName}
                </span>
              )}
              <button
                type="button"
                onClick={logout}
                className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-on-surface-variant hover:text-on-surface px-gutter-md py-2 rounded-full border border-outline bg-surface-container transition-colors duration-state-change"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                <span>Sign Out</span>
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="font-label text-label-lg text-on-surface hover:text-primary px-gutter-md py-gutter-sm transition-colors duration-state-change"
              >
                Sign In
              </Link>
              <Link
                href="/register"
                className="inline-flex items-center justify-center bg-primary text-on-primary font-label text-label-lg px-gutter-xl py-2.5 rounded-full hover:opacity-90 transition-opacity duration-state-change"
              >
                Get Started
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="sm:hidden rounded-full border border-outline p-2 text-on-surface"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen ? (
        <div className="sm:hidden border-t border-outline bg-surface-container px-page-margin py-gutter-lg flex flex-col gap-gutter-md">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="font-label text-label-lg text-on-surface-variant hover:text-on-surface"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-gutter-sm border-t border-outline flex flex-wrap items-center gap-gutter-sm">
            {isHydrated && isAuthenticated && user ? (
              <>
                {canAccessDashboard ? (
                  <Link
                    href="/dashboard/properties"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex items-center gap-gutter-xs bg-primary text-on-primary font-label text-label-lg px-gutter-lg py-2 rounded-full"
                  >
                    <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
                    <span>Dashboard</span>
                  </Link>
                ) : null}
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    setMobileOpen(false);
                  }}
                  className="inline-flex items-center gap-gutter-xs border border-outline font-label text-label-lg px-gutter-lg py-2 rounded-full text-on-surface"
                >
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                  <span>Sign Out</span>
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="font-label text-label-lg text-on-surface px-gutter-md py-2"
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMobileOpen(false)}
                  className="bg-primary text-on-primary font-label text-label-lg px-gutter-xl py-2 rounded-full"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      ) : null}
    </header>
  );
}
