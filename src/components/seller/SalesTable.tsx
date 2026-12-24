"use client";

import Link from "next/link";
import { DataTable } from "@/components/dashboard/DataTable";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { usePagedList } from "@/hooks/usePagedList";
import { formatLocalDate, formatOrderId, formatPrice } from "@/lib/format";
import type { SaleRow } from "@/types/order";

export function SalesTable() {
  const { query, setPage } = usePagedList<SaleRow>("seller", "/sales/me");

  return (
    <DataTable
      label="Sales"
      query={query}
      getId={({ orderId, productId }) => `${orderId}-${productId}`}
      emptyTitle="No sales yet"
      emptyAction={
        <ButtonLink href="/dashboard/seller/products">
          See your products
        </ButtonLink>
      }
      onPageChange={setPage}
      columns={[
        {
          label: "Order ID",
          render: ({ orderId }) => (
            <span className="font-semibold">{formatOrderId(orderId)}</span>
          ),
        },
        {
          label: "Product",
          render: ({ productId, productName }) => (
            <Link
              href={`/dashboard/seller/products/${productId}`}
              className="line-clamp-2 max-w-64 min-w-40 underline-offset-4 hover:underline"
            >
              {productName}
            </Link>
          ),
        },
        {
          label: "Date",
          render: ({ paidAt }) => (
            <span className="whitespace-nowrap">{formatLocalDate(paidAt)}</span>
          ),
        },
        {
          label: "Quantity",
          isNumber: true,
          render: ({ quantity }) => quantity,
        },
        {
          label: "Gross sale",
          isNumber: true,
          render: ({ gross }) => formatPrice(gross),
        },
        {
          label: "Commission",
          isNumber: true,
          render: ({ commission }) => formatPrice(commission),
        },
        {
          label: "Net earnings",
          isNumber: true,
          render: ({ net }) => (
            <span className="font-semibold">{formatPrice(net)}</span>
          ),
        },
      ]}
    />
  );
}
