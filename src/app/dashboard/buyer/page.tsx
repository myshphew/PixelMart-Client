import type { Metadata } from "next";
import Link from "next/link";
import { DashboardPage } from "@/components/dashboard/DashboardPage";
import { OrdersTable } from "@/components/orders/OrdersTable";

export const metadata: Metadata = { title: "Your dashboard" };

/** TODO: add totals and recent downloads once GET /stats/buyer exists. */
export default function BuyerOverviewPage() {
  return (
    <DashboardPage role="buyer" title="Overview">
      <h2 className="mb-4 text-xl font-bold">Your purchases</h2>
      <OrdersTable basePath="/dashboard/buyer/purchases" />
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
