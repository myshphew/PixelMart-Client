"use client";

import { DataTable } from "@/components/dashboard/DataTable";
import { usePagedList } from "@/hooks/usePagedList";
import { formatMonth, formatPrice } from "@/lib/format";
import type { EarningsMonth } from "@/types/earnings";

/** One row per month with sales. The Sales page lists each sale. */
export function EarningsHistory() {
  const { query, setPage } = usePagedList<EarningsMonth>(
    "seller",
    "/earnings/me/history",
  );

  return (
    <DataTable
      label="Earnings history"
      query={query}
      getId={({ month }) => month}
      emptyTitle="Your first sale will show up here"
      onPageChange={setPage}
      columns={[
        {
          label: "Month",
          render: ({ month }) => (
            <span className="font-semibold whitespace-nowrap">
              {formatMonth(month)}
            </span>
          ),
          onPhones: {
            label: "Month",
            render: ({ month, sales }) => (
              <>
                <span className="block font-semibold">{formatMonth(month)}</span>
                <span className="mt-1 block text-muted">
                  {sales} {sales === 1 ? "sale" : "sales"}
                </span>
              </>
            ),
          },
        },
        {
          label: "Sales",
          onPhones: "hidden",
          isNumber: true,
          render: ({ sales }) => sales,
        },
        {
          label: "Gross sales",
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
