import type { Metadata } from "next";
import { DashboardPage } from "@/components/dashboard/DashboardPage";
import { OrdersTable } from "@/components/orders/OrdersTable";

export const metadata: Metadata = { title: "Your purchases" };

export default function PurchasesPage() {
  return (
    <DashboardPage role="buyer" title="My purchases">
      <OrdersTable basePath="/dashboard/buyer/purchases" />
    </DashboardPage>
  );
}
