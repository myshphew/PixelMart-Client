import { RoleRedirect } from "@/components/auth/RoleRedirect";

export default function DashboardPage() {
  return (
    <RoleRedirect
      from="/dashboard"
      to={{
        buyer: "/dashboard/buyer",
        seller: "/dashboard/seller",
        admin: "/dashboard/admin",
      }}
    />
  );
}
