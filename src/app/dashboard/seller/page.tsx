import type { Metadata } from "next";
import { DashboardPage } from "@/components/dashboard/DashboardPage";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { EmptyState } from "@/components/ui/EmptyState";

export const metadata: Metadata = { title: "Seller dashboard" };

/** TODO: show products, sales and earnings once GET /stats/seller exists. */
export default function SellerOverviewPage() {
  return (
    <DashboardPage role="seller" title="Overview">
      <EmptyState
        title="No products yet"
        description="Your products, sales and earnings will appear here."
        action={
          <ButtonLink href="/dashboard/seller/products/add">
            Add a product
          </ButtonLink>
        }
      />
    </DashboardPage>
  );
}
