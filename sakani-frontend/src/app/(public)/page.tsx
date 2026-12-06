import { PublicListingsSection } from "@/features/property-management/components/PublicListingsSection";
import { DualRoleValueSection } from "@/shared/components/DualRoleValueSection";
import { PublicFooter } from "@/shared/components/PublicFooter";
import { PublicNavbar } from "@/shared/components/PublicNavbar";

/**
 * Sakani public Homepage combining Server layout sections with interactive listing discovery.
 * @returns Full Homepage view.
 * @example <HomePage />
 */
export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <PublicNavbar />
      <main className="flex-1">
        <PublicListingsSection />
        <DualRoleValueSection />
      </main>
      <PublicFooter />
    </div>
  );
}
