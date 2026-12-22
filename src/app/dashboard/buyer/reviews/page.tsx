import type { Metadata } from "next";
import { ReviewTabs } from "@/components/buyer/ReviewTabs";
import { DashboardPage } from "@/components/dashboard/DashboardPage";

export const metadata: Metadata = { title: "Your reviews" };

export default function ReviewsPage() {
  return (
    <DashboardPage role="buyer" title="My reviews">
      <ReviewTabs />
    </DashboardPage>
  );
}
