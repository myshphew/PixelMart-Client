import type { Metadata } from "next";
import { DashboardPage } from "@/components/dashboard/DashboardPage";
import { AddProduct } from "@/components/seller/AddProduct";
import { getCategories } from "@/lib/categories";

export const metadata: Metadata = { title: "Add a product" };

export default async function AddProductPage() {
  return (
    <DashboardPage
      role="seller"
      title="Add a product"
      description="We review every product before it goes on sale."
    >
      <AddProduct categories={await getCategories()} />
    </DashboardPage>
  );
}
