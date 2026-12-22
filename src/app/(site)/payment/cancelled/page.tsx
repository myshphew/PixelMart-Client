import { Undo2 } from "lucide-react";
import type { Metadata } from "next";
import { PaymentMessage } from "@/components/payment/PaymentMessage";
import { RetryLink } from "@/components/payment/RetryLink";
import { ButtonLink } from "@/components/ui/ButtonLink";

export const metadata: Metadata = {
  title: "Payment cancelled",
  robots: { index: false },
};

export default function PaymentCancelledPage({
  searchParams,
}: PageProps<"/payment/cancelled">) {
  return (
    <PaymentMessage
      icon={Undo2}
      title="You cancelled the payment"
      description="Nothing was charged. Anything in your cart is still there for when you’re ready."
    >
      <RetryLink
        searchParams={searchParams}
        cartLabel="Return to cart"
        productLabel="Return to checkout"
      />
      <ButtonLink href="/products" size="lg" variant="outline">
        Explore products
      </ButtonLink>
    </PaymentMessage>
  );
}
