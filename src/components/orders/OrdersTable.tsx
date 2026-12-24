"use client";

import type { ReactNode } from "react";
import { DataTable } from "@/components/dashboard/DataTable";
import { StatusChip } from "@/components/dashboard/StatusChip";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { usePagedList } from "@/hooks/usePagedList";
import { formatLocalDate, formatOrderId, formatPrice } from "@/lib/format";
import type { OrderRow } from "@/types/order";

type OrdersTableProps = {
  /** Each row links to `${basePath}/<id>`. */
  basePath: string;
  emptyAction?: ReactNode;
};

/** The signed-in user's purchases. */
export function OrdersTable({
  basePath,
  emptyAction = <ButtonLink href="/products">Explore products</ButtonLink>,
}: OrdersTableProps) {
  const { query, setPage } = usePagedList<OrderRow>("buyer", "/orders/me");

  return (
    <DataTable
      label="Purchases"
      query={query}
      getId={(order) => order.id}
      getHref={({ id }) => `${basePath}/${id}`}
      emptyTitle="No purchases yet"
      emptyAction={emptyAction}
      onPageChange={setPage}
      columns={[
        {
          label: "Order ID",
          render: ({ id }) => (
            <span className="font-semibold">{formatOrderId(id)}</span>
          ),
        },
        {
          label: "Purchase date",
          render: ({ createdAt }) => (
            <span className="whitespace-nowrap">
              {formatLocalDate(createdAt)}
            </span>
          ),
        },
        {
          label: "Products",
          render: ({ productNames: [first, ...others] }) => (
            <span className="line-clamp-2 max-w-64 min-w-40">
              {first}
              {others.length > 0 && ` and ${others.length} more`}
            </span>
          ),
        },
        {
          label: "Total",
          isNumber: true,
          render: ({ total }) => formatPrice(total),
        },
        {
          label: "Payment",
          render: ({ paymentStatus }) => <StatusChip status={paymentStatus} />,
        },
        {
          label: "Order",
          render: ({ orderStatus }) => <StatusChip status={orderStatus} />,
        },
        {
          label: "Actions",
          render: ({ id }) => (
            <ButtonLink
              href={`${basePath}/${id}`}
              size="sm"
              variant="outline"
              aria-label={`View order ${formatOrderId(id)}`}
            >
              View
            </ButtonLink>
          ),
        },
      ]}
    />
  );
}
