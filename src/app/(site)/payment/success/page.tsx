import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { BuyerPage } from "@/components/checkout/BuyerPage";
import { PaymentResult } from "@/components/payment/PaymentResult";
import { readParam } from "@/lib/search-params";

export const metadata: Metadata = {
  title: "Your order",
  robots: { index: false },
};

type Props = PageProps<"/payment/success">;

export default function PaymentSuccessPage({ searchParams }: Props) {
  return (
    <BuyerPage title="Your order" path="/dashboard/buyer/purchases">
      <Result searchParams={searchParams} />
    </BuyerPage>
  );
}

async function Result({ searchParams }: Pick<Props, "searchParams">) {
  const sessionId = await readParam(searchParams, "session_id");
  if (!sessionId) redirect("/dashboard/buyer/purchases");
  return <PaymentResult sessionId={sessionId} />;
}
