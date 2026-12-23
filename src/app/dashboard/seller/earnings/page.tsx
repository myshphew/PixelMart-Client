import type { Metadata } from "next";
import { DashboardPage } from "@/components/dashboard/DashboardPage";
import { PayoutsTable } from "@/components/payouts/PayoutsTable";
import { EarningsHistory } from "@/components/seller/EarningsHistory";
import { EarningsSummary } from "@/components/seller/EarningsSummary";
import { PayoutSummary } from "@/components/seller/PayoutSummary";

export const metadata: Metadata = { title: "Earnings" };

export default function EarningsPage() {
  return (
    <DashboardPage
      role="seller"
      title="Earnings"
      description="You keep 90% of every sale. PixelMart keeps 10%."
    >
      <EarningsSummary />
      <h2 className="mt-10 mb-4 text-xl font-bold">Payouts</h2>
      <PayoutSummary />
      <div className="mt-6">
        <PayoutsTable scope="seller" />
      </div>
      <h2 className="mt-10 mb-4 text-xl font-bold">Earnings history</h2>
      <EarningsHistory />
    </DashboardPage>
  );
}
