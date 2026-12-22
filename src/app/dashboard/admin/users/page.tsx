import type { Metadata } from "next";
import { UsersTable } from "@/components/admin/UsersTable";
import { DashboardPage } from "@/components/dashboard/DashboardPage";

export const metadata: Metadata = { title: "Users" };

export default function AdminUsersPage() {
  return (
    <DashboardPage
      role="admin"
      title="Users"
      description="Change someone’s role, or block their account."
    >
      <UsersTable />
    </DashboardPage>
  );
}
