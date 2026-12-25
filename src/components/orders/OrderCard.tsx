"use client";

import { Skeleton } from "@heroui/react";
import { StatusChip } from "@/components/dashboard/StatusChip";
import {
  cardClass,
  cardCornerClass,
  cardGapClass,
  cardListClass,
} from "@/components/dashboard/styles";
import { ReviewButton } from "@/components/reviews/ReviewButton";
import { formatFileSize, formatLocalDate, formatOrderId } from "@/lib/format";
import type { OrderDetails } from "@/types/order";
import { DownloadButton } from "./DownloadButton";
import { OrderItemRow } from "./OrderItemRow";
import { OrderTotals } from "./OrderTotals";

const layoutClass = `grid items-start xl:grid-cols-[1fr_20rem] ${cardGapClass}`;

type OrderCardProps = {
  order: OrderDetails;
  /** Only buyers can write reviews. */
  canReview?: boolean;
};

/** What was bought, with downloads once it is paid. */
export function OrderCard({ order, canReview = true }: OrderCardProps) {
  const isPaid = order.paymentStatus === "paid";
  const facts = [
    ["Order ID", formatOrderId(order.id)],
    ["Ordered", formatLocalDate(order.createdAt)],
    ["Payment date", order.paidAt && formatLocalDate(order.paidAt)],
    ["Paid with", order.paidAt && "Stripe"],
    ["Transaction ID", order.transactionId],
  ].filter(([, value]) => value);

  return (
    <div className={layoutClass}>
      <section aria-label="Products" className={cardListClass}>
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
                    {canReview && (
                      <ReviewButton
                        product={{ id: item.productId, name: item.name }}
                        review={item.review}
                        // As wide for both labels, so prices line up.
                        className="sm:w-32"
                      />
                    )}
                  </>
                )
              }
            />
          ))}
        </ul>
      </section>

      <section aria-label="Payment" className={`space-y-6 ${cardClass}`}>
        <OrderTotals {...order} />
        <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
          <div>
            <dt className="text-muted">Payment</dt>
            <dd className="mt-1">
              <StatusChip status={order.paymentStatus} />
            </dd>
          </div>
          {facts.map(([label, value]) => (
            <div
              key={label}
              className={label === "Transaction ID" ? "col-span-2" : undefined}
            >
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

export function OrderCardSkeleton() {
  return (
    <div className={layoutClass}>
      <Skeleton className={`h-80 ${cardCornerClass}`} />
      <Skeleton className={`h-80 ${cardCornerClass}`} />
    </div>
  );
}
