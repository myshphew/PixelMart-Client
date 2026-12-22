import { CircleX } from "lucide-react";
import type { Metadata } from "next";
import { PaymentMessage } from "@/components/payment/PaymentMessage";
import { RetryLink } from "@/components/payment/RetryLink";
import { ButtonLink } from "@/components/ui/ButtonLink";

export const metadata: Metadata = {
  title: "Payment failed",
  robots: { index: false },
};

export default function PaymentFailedPage({
  searchParams,
}: PageProps<"/payment/failed">) {
  return (
    <PaymentMessage
      icon={CircleX}
      title="Your payment didn’t go through"
      description="The payment was declined or the payment page expired, so you weren’t charged. You can try again with the same card or another one."
    >
      <RetryLink
        searchParams={searchParams}
        cartLabel="Try again"
        productLabel="Try again"
      />
      <ButtonLink
        href="/dashboard/buyer/purchases"
        size="lg"
        variant="outline"
      >
        See your purchases
      </ButtonLink>
    </PaymentMessage>
  );
}
