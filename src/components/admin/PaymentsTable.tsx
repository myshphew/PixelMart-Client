"use client";

import { Button } from "@heroui/react";
import { useState } from "react";
import { BuyerCell } from "@/components/dashboard/BuyerCell";
import { DataTable } from "@/components/dashboard/DataTable";
import { FilterSelect } from "@/components/dashboard/FilterSelect";
import { SearchBox } from "@/components/dashboard/SearchBox";
import { StatusChip } from "@/components/dashboard/StatusChip";
import { usePagedList } from "@/hooks/usePagedList";
import { formatLocalDate, formatOrderId, formatPrice } from "@/lib/format";
import type { PaymentRow } from "@/types/payment";
import { PaymentDialog } from "./PaymentDialog";

/** Both ends, as Stripe's IDs often start alike. */
const shortenId = (id: string) => `${id.slice(0, 7)}…${id.slice(-5)}`;

export function PaymentsTable() {
  const { query, filters, setFilter, setPage } = usePagedList<PaymentRow>(
    "admin",
    "/payments",
    { search: undefined, status: undefined },
  );
  const [selectedId, setSelectedId] = useState<string>();

  return (
    <>
      <div className="mb-6 flex flex-wrap items-end gap-4">
        <SearchBox
          value={filters.search}
          placeholder="Transaction ID, then Enter"
          onSearch={(value) => setFilter("search", value)}
        />
        <FilterSelect
          label="Status"
          value={filters.status}
          onChange={(status) => setFilter("status", status)}
          options={[
            { value: "paid", label: "Paid" },
            { value: "failed", label: "Failed" },
          ]}
        />
      </div>

      <DataTable
        label="Payments"
        query={query}
        getId={({ id }) => id}
        onOpen={({ id }) => setSelectedId(id)}
        emptyTitle={
          filters.search || filters.status ? "No payments match" : "No payments yet"
        }
        onPageChange={setPage}
        columns={[
          {
            label: "Transaction ID",
            render: ({ transactionId }) => (
              // Shortened to leave room for the amount. The details have it all.
              <span className="font-semibold whitespace-nowrap">
                <span className="xl:hidden">{shortenId(transactionId)}</span>
                <span className="block max-w-60 truncate max-xl:hidden">
                  {transactionId}
                </span>
              </span>
            ),
          },
          {
            label: "Order ID",
            render: ({ orderId }) => formatOrderId(orderId),
          },
          {
            label: "Buyer",
            render: ({ buyer }) => <BuyerCell buyer={buyer} />,
          },
          {
            label: "Amount",
            isNumber: true,
            render: ({ amount }) => formatPrice(amount),
          },
          { label: "Gateway", render: () => "Stripe" },
          {
            label: "Status",
            render: ({ status }) => <StatusChip status={status} />,
          },
          {
            label: "Validated",
            render: ({ validatedAt }) => (
              <span className="whitespace-nowrap">
                {formatLocalDate(validatedAt)}
              </span>
            ),
          },
          {
            label: "Actions",
            render: ({ id, transactionId }) => (
              <Button
                size="sm"
                variant="outline"
                aria-label={`View payment ${transactionId}`}
                onPress={() => setSelectedId(id)}
              >
                View
              </Button>
            ),
          },
        ]}
      />

      {selectedId && (
        <PaymentDialog
          paymentId={selectedId}
          onClose={() => setSelectedId(undefined)}
        />
      )}
    </>
  );
}
