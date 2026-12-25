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
import type { AdminOrderRow } from "@/types/order";
import { OrderDialog } from "./OrderDialog";

export function AdminOrdersTable() {
  const { query, filters, setFilter, setPage } = usePagedList<AdminOrderRow>(
    "admin",
    "/orders",
    { search: undefined, status: undefined },
  );
  const [selectedId, setSelectedId] = useState<string>();

  return (
    <>
      <div className="mb-6 flex flex-wrap items-end gap-4">
        <SearchBox
          value={filters.search}
          placeholder="Order ID or email, then Enter"
          onSearch={(value) => setFilter("search", value)}
        />
        <FilterSelect
          label="Status"
          value={filters.status}
          onChange={(status) => setFilter("status", status)}
          options={[
            { value: "pending", label: "Pending" },
            { value: "paid", label: "Paid" },
            { value: "failed", label: "Failed" },
          ]}
        />
      </div>

      <DataTable
        label="Orders"
        query={query}
        getId={({ id }) => id}
        onOpen={({ id }) => setSelectedId(id)}
        emptyTitle={
          filters.search || filters.status ? "No orders match" : "No orders yet"
        }
        onPageChange={setPage}
        columns={[
          {
            label: "Order ID",
            render: ({ id }) => (
              <span className="font-semibold">{formatOrderId(id)}</span>
            ),
          },
          {
            label: "Buyer",
            render: ({ buyer }) => <BuyerCell buyer={buyer} />,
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
            label: "Status",
            render: ({ paymentStatus }) => (
              <StatusChip status={paymentStatus} />
            ),
          },
          {
            label: "Date",
            render: ({ createdAt }) => (
              <span className="whitespace-nowrap">
                {formatLocalDate(createdAt)}
              </span>
            ),
          },
          {
            label: "Actions",
            render: ({ id }) => (
              <Button
                size="sm"
                variant="outline"
                aria-label={`View order ${formatOrderId(id)}`}
                onPress={() => setSelectedId(id)}
              >
                View
              </Button>
            ),
          },
        ]}
      />

      {selectedId && (
        <OrderDialog
          orderId={selectedId}
          onClose={() => setSelectedId(undefined)}
        />
      )}
    </>
  );
}
