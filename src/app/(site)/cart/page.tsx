import type { Metadata } from "next";
import { BuyerPage } from "@/components/checkout/BuyerPage";
import { CartView } from "@/components/checkout/CartView";

export const metadata: Metadata = { title: "Your cart" };

export default function CartPage() {
  return (
    <BuyerPage title="Your cart" path="/cart">
      <CartView />
    </BuyerPage>
  );
}
