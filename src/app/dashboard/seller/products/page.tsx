import type { Metadata } from "next";
import { DashboardPage } from "@/components/dashboard/DashboardPage";
import { SellerProductsTable } from "@/components/seller/SellerProductsTable";

export const metadata: Metadata = { title: "My products" };

export default function SellerProductsPage() {
  return (
    <DashboardPage role="seller" title="My products">
      <SellerProductsTable />
    </DashboardPage>
  );
}
