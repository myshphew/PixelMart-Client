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
        },
        { label: "Sales", isNumber: true, render: ({ sales }) => sales },
        {
          label: "Gross sales",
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
