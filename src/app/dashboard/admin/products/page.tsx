import type { Metadata } from "next";
import { ProductsTable } from "@/components/admin/ProductsTable";
import { DashboardPage } from "@/components/dashboard/DashboardPage";

export const metadata: Metadata = { title: "Products" };

export default function AdminProductsPage() {
  return (
    <DashboardPage
      role="admin"
      title="Products"
      description="Only approved products appear in the shop."
    >
      <ProductsTable />
    </DashboardPage>
  );
}
