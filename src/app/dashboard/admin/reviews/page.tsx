import type { Metadata } from "next";
import { AdminReviewsTable } from "@/components/admin/AdminReviewsTable";
import { DashboardPage } from "@/components/dashboard/DashboardPage";

export const metadata: Metadata = { title: "Reviews" };

export default function AdminReviewsPage() {
  return (
    <DashboardPage
      role="admin"
      title="Reviews"
      description="Remove reviews that break the rules. A low rating alone isn’t a reason."
    >
      <AdminReviewsTable />
    </DashboardPage>
  );
}
