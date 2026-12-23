import type { Metadata } from "next";
import { SellerBalancesTable } from "@/components/admin/SellerBalancesTable";
import { DashboardPage } from "@/components/dashboard/DashboardPage";
import { PayoutsTable } from "@/components/payouts/PayoutsTable";

export const metadata: Metadata = { title: "Payouts" };

export default function AdminPayoutsPage() {
  return (
    <DashboardPage
      role="admin"
      title="Payouts"
      description="What each seller is owed: 90% of their sales, once the 14 days for refunds are over."
    >
      <SellerBalancesTable />
      <h2 className="mt-10 mb-4 text-xl font-bold">Payout history</h2>
      <PayoutsTable scope="admin" />
    </DashboardPage>
  );
}
