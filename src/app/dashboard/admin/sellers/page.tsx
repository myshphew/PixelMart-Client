import type { Metadata } from "next";
import { ApplicationsTable } from "@/components/admin/ApplicationsTable";
import { DashboardPage } from "@/components/dashboard/DashboardPage";

export const metadata: Metadata = { title: "Seller applications" };

export default function AdminSellersPage() {
  return (
    <DashboardPage
      role="admin"
      title="Seller applications"
      description="Approving an application makes that person a seller."
    >
      <ApplicationsTable />
    </DashboardPage>
  );
}
