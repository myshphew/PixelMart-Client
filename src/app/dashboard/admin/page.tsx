import type { Metadata } from "next";
import { AdminOverview } from "@/components/admin/AdminOverview";
import { DashboardPage } from "@/components/dashboard/DashboardPage";

export const metadata: Metadata = { title: "Admin dashboard" };

export default function AdminOverviewPage() {
  return (
    <DashboardPage role="admin" title="Overview">
      <AdminOverview />
    </DashboardPage>
  );
}
