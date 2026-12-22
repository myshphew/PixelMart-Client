import type { Metadata } from "next";
import { DashboardPage } from "@/components/dashboard/DashboardPage";
import { ProfileForm } from "@/components/profile/ProfileForm";

export const metadata: Metadata = { title: "Your profile" };

export default function AdminProfilePage() {
  return (
    <DashboardPage role="admin" title="Your profile">
      <ProfileForm />
    </DashboardPage>
  );
}
