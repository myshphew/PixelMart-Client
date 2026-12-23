"use client";

import { Button } from "@heroui/react";
import { useState } from "react";
import { BuyerCell } from "@/components/dashboard/BuyerCell";
import { DataTable } from "@/components/dashboard/DataTable";
import { FilterSelect } from "@/components/dashboard/FilterSelect";
import { usePagedList } from "@/hooks/usePagedList";
import { formatPrice } from "@/lib/format";
import type { SellerBalanceRow } from "@/types/payout";
import { PayoutDialog } from "./PayoutDialog";

/** What each seller is owed. */
export function SellerBalancesTable() {
  const { query, filters, setFilter, setPage } = usePagedList<SellerBalanceRow>(
    "admin",
    "/payouts/balances",
    { status: "ready" },
  );
  const [selected, setSelected] = useState<SellerBalanceRow>();

  return (
    <>
      <div className="mb-6">
        <FilterSelect
          label="Balance"
          value={filters.status}
          onChange={(status) => setFilter("status", status)}
          options={[{ value: "ready", label: "Ready to pay" }]}
        />
      </div>

      <DataTable
        label="Seller balances"
        query={query}
        getId={({ sellerId }) => sellerId}
        emptyTitle={filters.status ? "No one to pay right now" : "No sales yet"}
        onPageChange={setPage}
        columns={[
          { label: "Seller", render: (seller) => <BuyerCell buyer={seller} /> },
          {
            label: "Ready to pay",
            render: ({ available }) => (
              <span className="font-semibold">{formatPrice(available)}</span>
            ),
          },
          { label: "On hold", render: ({ onHold }) => formatPrice(onHold) },
          { label: "Paid out", render: ({ paidOut }) => formatPrice(paidOut) },
          {
            label: "Actions",
            render: (seller) => (
              <Button
                size="sm"
                variant="outline"
                isDisabled={seller.available <= 0}
                aria-label={`Record a payout to ${seller.name}`}
                onPress={() => setSelected(seller)}
              >
                Record payout
              </Button>
            ),
          },
        ]}
      />

      {selected && (
        <PayoutDialog
          seller={selected}
          onClose={() => setSelected(undefined)}
        />
      )}
    </>
  );
}
