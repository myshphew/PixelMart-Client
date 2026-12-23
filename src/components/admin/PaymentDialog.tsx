"use client";

import { useQuery } from "@tanstack/react-query";
import { StatusChip } from "@/components/dashboard/StatusChip";
import { api } from "@/lib/api";
import { formatLocalDateTime, formatOrderId, formatPrice } from "@/lib/format";
import type { PaymentDetails } from "@/types/payment";
import { DetailsDialog, Facts } from "./DetailsDialog";

type PaymentDialogProps = { paymentId: string; onClose: () => void };

export function PaymentDialog({ paymentId, onClose }: PaymentDialogProps) {
  const query = useQuery({
    queryKey: ["admin", "payment", paymentId],
    queryFn: () => api<PaymentDetails>(`/payments/${paymentId}`),
  });

  return (
    <DetailsDialog title="Payment details" query={query} onClose={onClose}>
      {(payment) => (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-3xl font-bold">
              {formatPrice(payment.amount)}
            </span>
            <StatusChip status={payment.status} />
          </div>
          <Facts
            facts={[
              [
                "Result",
                payment.status === "paid"
                  ? describeAmount(payment)
                  : "The payment page closed before the buyer paid",
              ],
              [
                "Confirmed by",
                payment.eventId
                  ? "A signed message from Stripe"
                  : "Asking Stripe directly",
              ],
              ["Validated", formatLocalDateTime(payment.validatedAt)],
              ["Order", formatOrderId(payment.orderId)],
              ["Buyer", payment.buyer.name],
              ["Email", payment.buyer.email],
              ["Currency", payment.currency.toUpperCase()],
              ["Transaction ID", payment.status === "paid" && payment.transactionId],
              ["Stripe checkout ID", payment.sessionId],
              ["Stripe event ID", payment.eventId],
            ]}
          />
        </div>
      )}
    </DetailsDialog>
  );
}

function describeAmount({ amount, orderTotal }: PaymentDetails) {
  if (orderTotal === null) return "The order no longer exists";
  return amount === orderTotal
    ? "Paid, and matches the order total"
    : `Paid, but doesn’t match the order total of ${formatPrice(orderTotal)}`;
}
