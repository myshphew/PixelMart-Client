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
          onPhones: {
            label: "Sale",
            render: ({ orderId, productId, productName, paidAt }) => (
              <>
                <Link
                  href={`/dashboard/seller/products/${productId}`}
                  className="-my-1 inline-block rounded-sm py-1 font-semibold text-pretty underline-offset-4 wrap-anywhere hover:underline focus-visible:outline-2 focus-visible:outline-focus"
                >
                  {productName}
                </Link>
                <span className="mt-1 block text-muted">
                  {formatOrderId(orderId)}
                </span>
                <span className="block text-muted">
                  {formatLocalDate(paidAt)}
                </span>
              </>
            ),
          },
        },
        {
          label: "Product",
          onPhones: "hidden",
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
          onPhones: "hidden",
          render: ({ paidAt }) => (
            <span className="whitespace-nowrap">{formatLocalDate(paidAt)}</span>
          ),
        },
        {
          label: "Quantity",
          onPhones: "hidden",
          isNumber: true,
          render: ({ quantity }) => quantity,
        },
        {
          label: "Gross sale",
          onPhones: "hidden",
          isNumber: true,
          render: ({ gross }) => formatPrice(gross),
        },
        {
          label: "Commission",
          onPhones: "hidden",
          isNumber: true,
          render: ({ commission }) => formatPrice(commission),
        },
        {
          label: "Net earnings",
          isNumber: true,
          render: ({ net }) => (
            <span className="font-semibold">{formatPrice(net)}</span>
          ),
          onPhones: {
            label: "Net earnings",
            render: ({ gross, net }) => (
              <>
                <span className="block font-semibold">{formatPrice(net)}</span>
                <span className="mt-1 block whitespace-nowrap text-muted">
                  of {formatPrice(gross)}
                </span>
              </>
            ),
          },
        },
      ]}
    />
  );
}
