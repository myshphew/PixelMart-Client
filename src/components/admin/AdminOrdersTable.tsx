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
            onPhones: {
              label: "Order",
              render: ({ id, buyer, createdAt }) => (
                <>
                  <span className="block font-semibold">
                    {formatOrderId(id)}
                  </span>
                  <span className="mt-1 block wrap-anywhere text-muted">
                    {buyer.name}
                  </span>
                  <span className="block text-muted">
                    {formatLocalDate(createdAt)}
                  </span>
                </>
              ),
            },
          },
          {
            label: "Buyer",
            onPhones: "hidden",
            render: ({ buyer }) => <BuyerCell buyer={buyer} />,
          },
          {
            label: "Products",
            onPhones: "hidden",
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
            label: "Status",
            onPhones: "hidden",
            render: ({ paymentStatus }) => (
              <StatusChip status={paymentStatus} />
            ),
          },
          {
            label: "Date",
            onPhones: "hidden",
            render: ({ createdAt }) => (
              <span className="whitespace-nowrap">
                {formatLocalDate(createdAt)}
              </span>
            ),
          },
          {
            label: "Actions",
            onPhones: "hidden",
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
