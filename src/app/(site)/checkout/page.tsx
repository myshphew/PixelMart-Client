import type { Metadata } from "next";
import { BuyerPage } from "@/components/checkout/BuyerPage";
import { CheckoutView } from "@/components/checkout/CheckoutView";
import { readParam } from "@/lib/search-params";

export const metadata: Metadata = { title: "Checkout" };

type Props = PageProps<"/checkout">;

/** /checkout pays for the cart, /checkout?product=<id> for one product. */
export default function CheckoutPage({ searchParams }: Props) {
  return (
    <BuyerPage title="Checkout" path="/checkout">
      <Checkout searchParams={searchParams} />
    </BuyerPage>
  );
}

async function Checkout({ searchParams }: Pick<Props, "searchParams">) {
  return <CheckoutView productId={await readParam(searchParams, "product")} />;
}
