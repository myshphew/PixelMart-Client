import type { Metadata } from "next";
import { DashboardPage } from "@/components/dashboard/DashboardPage";
import { SellerOverview } from "@/components/seller/SellerOverview";

export const metadata: Metadata = { title: "Seller dashboard" };

export default function SellerOverviewPage() {
  return (
    <DashboardPage role="seller" title="Overview">
      <SellerOverview />
    </DashboardPage>
  );
}
