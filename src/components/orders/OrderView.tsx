"use client";

import { Button, Skeleton } from "@heroui/react";
import { useQuery } from "@tanstack/react-query";
import { StatusChip } from "@/components/dashboard/StatusChip";
import { ReviewButton } from "@/components/reviews/ReviewButton";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { EmptyState } from "@/components/ui/EmptyState";
import { api, ApiError } from "@/lib/api";
import {
  formatFileSize,
  formatLocalDate,
  formatOrderId,
} from "@/lib/format";
import type { OrderDetails } from "@/types/order";
import { DownloadButton } from "./DownloadButton";
import { OrderItemRow } from "./OrderItemRow";
import { OrderTotals } from "./OrderTotals";

type OrderViewProps = {
  orderId: string;
  /** The list this order belongs to. */
  backHref: string;
};

export function OrderView({ orderId, backHref }: OrderViewProps) {
  const { data, error, refetch } = useQuery({
    queryKey: ["buyer", "order", orderId],
    queryFn: () => api<OrderDetails>(`/orders/me/${orderId}`),
    // A wrong ID won't start working.
    retry: (count, error) =>
      count < 2 && !(error instanceof ApiError && error.status < 500),
  });

  const back = (
    <ButtonLink href={backHref} variant="outline">
      Back to purchases
    </ButtonLink>
  );

  if (!data) {
    if (!error) return <Skeleton className="h-96 rounded-xl" />;
    const isMissing =
      error instanceof ApiError && [400, 404].includes(error.status);
    return isMissing ? (
      <EmptyState
        title="We couldn’t find this purchase"
        description="Check the link, or open it from your purchases."
        action={back}
      />
    ) : (
      <EmptyState
        title="We couldn’t load this purchase"
        description={error.message}
        action={<Button onPress={() => refetch()}>Try again</Button>}
      />
    );
  }

  return (
    <div className="space-y-6">
      <Order order={data} />
      {back}
    </div>
  );
}

function Order({ order }: { order: OrderDetails }) {
  const isPaid = order.paymentStatus === "paid";
  const facts = [
    ["Order ID", formatOrderId(order.id)],
    ["Ordered", formatLocalDate(order.createdAt)],
    ["Payment date", order.paidAt && formatLocalDate(order.paidAt)],
    ["Paid with", order.paidAt && "Stripe"],
    ["Transaction ID", order.transactionId],
  ].filter(([, value]) => value);

  return (
    <div className="grid items-start gap-6 xl:grid-cols-[1fr_20rem]">
      <section
        aria-label="Products"
        className="rounded-xl border border-border bg-surface px-5 sm:px-6"
      >
        <ul className="divide-y divide-border">
          {order.items.map((item) => (
            <OrderItemRow
              key={item.productId}
              item={item}
              price={item.price}
              details={`${item.fileType.toUpperCase()}, ${formatFileSize(item.fileSize)}`}
              actions={
                isPaid && (
                  <>
                    <DownloadButton
                      orderId={order.id}
                      productId={item.productId}
                      productName={item.name}
                    />
                    <ReviewButton
                      product={{ id: item.productId, name: item.name }}
                      review={item.review}
                    />
                  </>
                )
              }
            />
          ))}
        </ul>
      </section>

      <section
        aria-label="Payment"
        className="space-y-6 rounded-xl border border-border bg-surface p-5 sm:p-6"
      >
        <OrderTotals {...order} />
        <dl className="space-y-3 text-sm">
          <div>
            <dt className="text-muted">Payment</dt>
            <dd className="mt-1">
              <StatusChip status={order.paymentStatus} />
            </dd>
          </div>
          {facts.map(([label, value]) => (
            <div key={label}>
              <dt className="text-muted">{label}</dt>
              <dd className="font-semibold wrap-anywhere">{value}</dd>
            </div>
          ))}
        </dl>
        {!isPaid && (
          <p className="text-sm text-pretty text-muted">
            {order.paymentStatus === "pending"
              ? "We haven’t received this payment. Downloads appear here once it is confirmed."
              : "This payment didn’t go through, so you weren’t charged."}
          </p>
        )}
      </section>
    </div>
  );
}
