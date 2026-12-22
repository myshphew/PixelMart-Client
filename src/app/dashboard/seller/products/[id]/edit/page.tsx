import type { Metadata } from "next";
import { DashboardPage } from "@/components/dashboard/DashboardPage";
import { EditProduct } from "@/components/seller/EditProduct";
import { getCategories } from "@/lib/categories";

export const metadata: Metadata = { title: "Edit product" };

type Props = PageProps<"/dashboard/seller/products/[id]/edit">;

export default function EditProductPage({ params }: Props) {
  return (
    <DashboardPage role="seller" title="Edit product">
      <Editor params={params} />
    </DashboardPage>
  );
}

async function Editor({ params }: Pick<Props, "params">) {
  const [{ id }, categories] = await Promise.all([params, getCategories()]);
  return <EditProduct productId={id} categories={categories} />;
}
