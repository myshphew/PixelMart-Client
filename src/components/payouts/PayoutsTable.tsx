"use client";

import { BuyerCell } from "@/components/dashboard/BuyerCell";
import { DataTable } from "@/components/dashboard/DataTable";
import { usePagedList } from "@/hooks/usePagedList";
import { formatLocalDate, formatPrice } from "@/lib/format";
import type { PayoutRow } from "@/types/payout";

type PayoutsTableProps = {
  /** Sellers see their own payouts, admins see everyone's. */
  scope: "admin" | "seller";
};

export function PayoutsTable({ scope }: PayoutsTableProps) {
  const isAdmin = scope === "admin";
  const { query, setPage } = usePagedList<PayoutRow>(
    scope,
    isAdmin ? "/payouts" : "/payouts/me",
  );

  return (
    <DataTable
      label="Payout history"
      query={query}
      getId={({ id }) => id}
      emptyTitle="No payouts yet"
      onPageChange={setPage}
      columns={[
        {
          label: "Date",
          render: ({ paidAt }) => (
            <span className="whitespace-nowrap">{formatLocalDate(paidAt)}</span>
          ),
        },
        ...(isAdmin
          ? [
              {
                label: "Seller",
                render: ({ seller }: PayoutRow) =>
                  seller && <BuyerCell buyer={seller} />,
              },
            ]
          : []),
        {
          label: "Amount",
          render: ({ amount }) => (
            <span className="font-semibold">{formatPrice(amount)}</span>
          ),
        },
        {
          label: "Reference",
          render: ({ reference }) => (
            <span className="block min-w-32 wrap-anywhere">{reference}</span>
          ),
        },
      ]}
    />
  );
}
