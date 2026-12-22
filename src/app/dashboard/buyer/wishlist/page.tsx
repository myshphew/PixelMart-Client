import type { Metadata } from "next";
import { WishlistItems } from "@/components/buyer/WishlistItems";
import { DashboardPage } from "@/components/dashboard/DashboardPage";

export const metadata: Metadata = { title: "Your wishlist" };

export default function WishlistPage() {
  return (
    <DashboardPage role="buyer" title="Wishlist">
      <WishlistItems />
    </DashboardPage>
  );
}
