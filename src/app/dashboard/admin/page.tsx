import type { Metadata } from "next";
import { AdminStats } from "@/components/admin/AdminStats";
import { DashboardPage } from "@/components/dashboard/DashboardPage";

export const metadata: Metadata = { title: "Admin dashboard" };

export default function AdminOverviewPage() {
  return (
    <DashboardPage role="admin" title="Overview">
      <AdminStats />
    </DashboardPage>
  );
}
