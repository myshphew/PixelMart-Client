import type { Metadata } from "next";
import { AdminOrdersTable } from "@/components/admin/AdminOrdersTable";
import { DashboardPage } from "@/components/dashboard/DashboardPage";

export const metadata: Metadata = { title: "Orders" };

export default function AdminOrdersPage() {
  return (
    <DashboardPage
      role="admin"
      title="Orders"
      description="Only Stripe’s confirmation marks an order as paid."
    >
      <AdminOrdersTable />
    </DashboardPage>
  );
}
