import type { Metadata } from "next";
import { DashboardPage } from "@/components/dashboard/DashboardPage";
import { OrdersTable } from "@/components/orders/OrdersTable";

export const metadata: Metadata = { title: "Your purchases" };

export default function SellerPurchasesPage() {
  return (
    <DashboardPage
      role="seller"
      title="My purchases"
      description="What you bought before you became a seller. You can still download it."
    >
      {/* Sellers can't buy, so an empty list has nothing to suggest. */}
      <OrdersTable basePath="/dashboard/seller/purchases" emptyAction={null} />
    </DashboardPage>
  );
}
