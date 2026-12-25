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
          onPhones: {
            label: "Products",
            render: ({ id, productNames, createdAt }) => (
              <>
                <span className="block font-semibold text-pretty wrap-anywhere">
                  {nameProducts(productNames)}
                </span>
                <span className="mt-1 block text-muted">
                  {formatOrderId(id)}
                </span>
                <span className="block text-muted">
                  {formatLocalDate(createdAt)}
                </span>
              </>
            ),
          },
        },
        {
          label: "Purchase date",
          onPhones: "hidden",
          render: ({ createdAt }) => (
            <span className="whitespace-nowrap">
              {formatLocalDate(createdAt)}
            </span>
          ),
        },
        {
          label: "Products",
          onPhones: "hidden",
          render: ({ productNames }) => (
            <span className="line-clamp-2 max-w-64 min-w-40">
              {nameProducts(productNames)}
            </span>
          ),
        },
        {
          label: "Total",
          isNumber: true,
          render: ({ total }) => formatPrice(total),
          onPhones: {
            label: "Total",
            render: ({ total, paymentStatus }) => (
              <div className="flex flex-col items-end gap-1.5">
                <span className="font-semibold">{formatPrice(total)}</span>
                <StatusChip status={paymentStatus} />
              </div>
            ),
          },
        },
        {
          label: "Payment",
          onPhones: "hidden",
          render: ({ paymentStatus }) => <StatusChip status={paymentStatus} />,
        },
        {
          label: "Order",
          onPhones: "hidden",
          render: ({ orderStatus }) => <StatusChip status={orderStatus} />,
        },
        {
          label: "Actions",
          onPhones: "hidden",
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

const nameProducts = ([first, ...others]: string[]) =>
  others.length > 0 ? `${first} and ${others.length} more` : first;
