import type { Metadata } from "next";
import { DashboardPage } from "@/components/dashboard/DashboardPage";
import { OrderView } from "@/components/orders/OrderView";

export const metadata: Metadata = { title: "Purchase details" };

type Props = PageProps<"/dashboard/buyer/purchases/[orderId]">;

export default function PurchasePage({ params }: Props) {
  return (
    <DashboardPage role="buyer" title="Purchase details">
      <Purchase params={params} />
    </DashboardPage>
  );
}

async function Purchase({ params }: Pick<Props, "params">) {
  const { orderId } = await params;
  return <OrderView orderId={orderId} backHref="/dashboard/buyer/purchases" />;
}
