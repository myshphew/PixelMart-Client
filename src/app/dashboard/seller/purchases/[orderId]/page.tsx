import type { Metadata } from "next";
import { DashboardPage } from "@/components/dashboard/DashboardPage";
import { OrderView } from "@/components/orders/OrderView";

export const metadata: Metadata = { title: "Purchase details" };

type Props = PageProps<"/dashboard/seller/purchases/[orderId]">;

export default function SellerPurchasePage({ params }: Props) {
  return (
    <DashboardPage role="seller" title="Purchase details">
      <Purchase params={params} />
    </DashboardPage>
  );
}

async function Purchase({ params }: Pick<Props, "params">) {
  const { orderId } = await params;
  return (
    <OrderView
      orderId={orderId}
      backHref="/dashboard/seller/purchases"
      canReview={false}
    />
  );
}
