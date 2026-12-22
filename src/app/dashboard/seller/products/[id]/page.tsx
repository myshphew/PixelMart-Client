import type { Metadata } from "next";
import { DashboardPage } from "@/components/dashboard/DashboardPage";
import { SellerProductView } from "@/components/seller/SellerProductView";

export const metadata: Metadata = { title: "Product details" };

type Props = PageProps<"/dashboard/seller/products/[id]">;

export default function SellerProductPage({ params }: Props) {
  return (
    <DashboardPage role="seller" title="Product details">
      <Product params={params} />
    </DashboardPage>
  );
}

async function Product({ params }: Pick<Props, "params">) {
  return <SellerProductView productId={(await params).id} />;
}
