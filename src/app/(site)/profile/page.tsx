import type { Metadata } from "next";
import { RoleRedirect } from "@/components/auth/RoleRedirect";

export const metadata: Metadata = { title: "Your profile" };

export default function ProfilePage() {
  return (
    <RoleRedirect
      from="/profile"
      to={{
        buyer: "/dashboard/buyer/profile",
        seller: "/dashboard/seller/profile",
        admin: "/dashboard/admin/profile",
      }}
    />
  );
}
