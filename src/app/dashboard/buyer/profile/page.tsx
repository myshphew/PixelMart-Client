import type { Metadata } from "next";
import { DashboardPage } from "@/components/dashboard/DashboardPage";
import { ProfileForm } from "@/components/profile/ProfileForm";

export const metadata: Metadata = { title: "Your profile" };

export default function BuyerProfilePage() {
  return (
    <DashboardPage role="buyer" title="Your profile">
      <ProfileForm />
    </DashboardPage>
  );
}
