"use client";

import { useQuery } from "@tanstack/react-query";
import { StatusChip } from "@/components/dashboard/StatusChip";
import { OrderItemRow } from "@/components/orders/OrderItemRow";
import { OrderTotals } from "@/components/orders/OrderTotals";
import { api } from "@/lib/api";
import { formatLocalDate, formatOrderId, formatPrice } from "@/lib/format";
import type { AdminOrder } from "@/types/order";
import { DetailsDialog, Facts } from "./DetailsDialog";

type OrderDialogProps = { orderId: string; onClose: () => void };

export function OrderDialog({ orderId, onClose }: OrderDialogProps) {
  const query = useQuery({
    queryKey: ["admin", "order", orderId],
    queryFn: () => api<AdminOrder>(`/orders/${orderId}`),
  });

  return (
    <DetailsDialog
      title={`Order ${formatOrderId(orderId)}`}
      query={query}
      onClose={onClose}
    >
      {(order) => (
        <div className="space-y-6">
          <StatusChip status={order.paymentStatus} />
          <Facts
            facts={[
              ["Buyer", order.buyer.name],
              ["Email", order.buyer.email],
              ["Ordered", formatLocalDate(order.createdAt)],
              ["Paid", order.paidAt && formatLocalDate(order.paidAt)],
              ["Transaction ID", order.transactionId],
              ["Full order ID", order.id],
            ]}
          />
          <ul className="divide-y divide-border border-y border-border">
            {order.items.map((item) => (
              <OrderItemRow
                key={item.productId}
                item={item}
                price={item.price}
                details={`Seller’s share ${formatPrice(item.sellerNet)}, commission ${formatPrice(item.commission)}`}
                actions={
                  order.paymentStatus === "paid" && (
                    <p className="text-sm text-muted">
                      {item.downloadCount === 0
                        ? "Not downloaded yet"
                        : `Downloads: ${item.downloadCount}`}
                    </p>
                  )
                }
              />
            ))}
          </ul>
          <OrderTotals {...order} />
        </div>
      )}
    </DetailsDialog>
  );
}
