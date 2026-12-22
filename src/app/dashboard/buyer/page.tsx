import type { Metadata } from "next";
import Link from "next/link";
import { DashboardPage } from "@/components/dashboard/DashboardPage";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { EmptyState } from "@/components/ui/EmptyState";

export const metadata: Metadata = { title: "Your dashboard" };

/** TODO: show purchases and downloads once GET /stats/buyer exists. */
export default function BuyerOverviewPage() {
  return (
    <DashboardPage role="buyer" title="Overview">
      <EmptyState
        title="No purchases yet"
        description="Products you buy will appear here, ready to download."
        action={<ButtonLink href="/products">Explore products</ButtonLink>}
      />
      <p className="mt-6 text-muted">
        Do you make digital products?{" "}
        <Link
          href="/become-a-seller"
          className="font-semibold text-foreground underline underline-offset-4"
        >
          Become a seller
        </Link>
      </p>
    </DashboardPage>
  );
}
