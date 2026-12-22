import type { Metadata } from "next";
import { DashboardPage } from "@/components/dashboard/DashboardPage";
import { ProfileForm } from "@/components/profile/ProfileForm";
import { PublicProfile } from "@/components/seller/PublicProfile";

export const metadata: Metadata = { title: "Your profile" };

export default function SellerProfilePage() {
  return (
    <DashboardPage role="seller" title="Your profile">
      <ProfileForm />
      <PublicProfile />
    </DashboardPage>
  );
}
