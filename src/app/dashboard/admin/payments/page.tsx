import type { Metadata } from "next";
import { PaymentsTable } from "@/components/admin/PaymentsTable";
import { DashboardPage } from "@/components/dashboard/DashboardPage";

export const metadata: Metadata = { title: "Payments" };

export default function AdminPaymentsPage() {
  return (
    <DashboardPage
      role="admin"
      title="Payments"
      description="Every payment Stripe confirmed or closed. Orders still waiting for payment are under Orders."
    >
      <PaymentsTable />
    </DashboardPage>
  );
}
