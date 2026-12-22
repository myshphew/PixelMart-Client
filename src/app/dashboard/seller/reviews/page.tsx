import type { Metadata } from "next";
import { DashboardPage } from "@/components/dashboard/DashboardPage";
import { SellerReviews } from "@/components/seller/SellerReviews";

export const metadata: Metadata = { title: "Reviews" };

export default function SellerReviewsPage() {
  return (
    <DashboardPage
      role="seller"
      title="Reviews"
      description="What buyers say about your products."
    >
      <SellerReviews />
    </DashboardPage>
  );
}
