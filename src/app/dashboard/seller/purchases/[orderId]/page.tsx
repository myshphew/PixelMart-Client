import type { Metadata } from "next";
import { DashboardPage } from "@/components/dashboard/DashboardPage";
import { OrderView } from "@/components/orders/OrderView";

export const metadata: Metadata = { title: "Purchase details" };

const LIST = "/dashboard/seller/purchases";

type Props = PageProps<"/dashboard/seller/purchases/[orderId]">;

export default function SellerPurchasePage({ params }: Props) {
  return (
    <DashboardPage
      role="seller"
      title="Purchase details"
      back={{ href: LIST, label: "Back to purchases" }}
    >
      <Purchase params={params} />
    </DashboardPage>
  );
}

async function Purchase({ params }: Pick<Props, "params">) {
  const { orderId } = await params;
  return (
    <OrderView
      orderId={orderId}
      backHref={LIST}
      canReview={false}
    />
  );
}
