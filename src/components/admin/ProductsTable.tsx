"use client";

import { Button } from "@heroui/react";
import Image from "next/image";
import { useState } from "react";
import { DataTable } from "@/components/dashboard/DataTable";
import { FilterSelect } from "@/components/dashboard/FilterSelect";
import { SearchBox } from "@/components/dashboard/SearchBox";
import { StatusChip } from "@/components/dashboard/StatusChip";
import { usePagedList } from "@/hooks/usePagedList";
import { formatLocalDate, formatPrice } from "@/lib/format";
import type { AdminProductRow } from "@/types/product";
import { ReviewProductDialog } from "./ReviewProductDialog";

export function ProductsTable() {
  const { query, filters, setFilter, setPage } = usePagedList<AdminProductRow>(
    "admin",
    "/products/admin",
    { search: undefined, status: "pending" },
  );
  const [selected, setSelected] = useState<AdminProductRow>();

  return (
    <>
      <div className="mb-6 flex flex-wrap items-end gap-4">
        <SearchBox
          value={filters.search}
          placeholder="Name or seller, then Enter"
          onSearch={(value) => setFilter("search", value)}
        />
        <FilterSelect
          label="Status"
          value={filters.status}
          onChange={(status) => setFilter("status", status)}
          options={[
            { value: "pending", label: "Pending" },
            { value: "approved", label: "Approved" },
            { value: "rejected", label: "Rejected" },
            { value: "archived", label: "Archived" },
          ]}
        />
      </div>

      <DataTable
        label="Products"
        query={query}
        getId={(product) => product.id}
        onOpen={setSelected}
        emptyTitle={
          filters.status === "pending" && !filters.search
            ? "No products to review"
            : "No products match"
        }
        onPageChange={setPage}
        columns={[
          {
            label: "Name",
            render: ({ name, thumbnail }) => (
              <span className="flex min-w-48 items-center gap-3 font-semibold">
                {/* Sellers' images can come from any host. */}
                <Image
                  src={thumbnail}
                  alt=""
                  width={56}
                  height={42}
                  unoptimized
                  className="aspect-4/3 w-14 shrink-0 rounded-xl bg-default object-cover"
                />
                <span className="line-clamp-2">{name}</span>
              </span>
            ),
          },
          { label: "Seller", render: ({ sellerName }) => sellerName },
          { label: "Category", render: ({ category }) => category },
          {
            label: "Price",
            isNumber: true,
            render: ({ finalPrice }) => formatPrice(finalPrice),
          },
          {
            label: "Status",
            render: ({ status }) => <StatusChip status={status} />,
          },
          {
            label: "Submitted",
            render: ({ submittedAt }) => (
              <span className="whitespace-nowrap">
                {formatLocalDate(submittedAt)}
              </span>
            ),
          },
          {
            label: "Actions",
            render: (product) => (
              <Button
                size="sm"
                variant="outline"
                aria-label={`View ${product.name}`}
                onPress={() => setSelected(product)}
              >
                {product.status === "pending" ? "Review" : "View"}
              </Button>
            ),
          },
        ]}
      />

      {selected && (
        <ReviewProductDialog
          product={selected}
          onClose={() => setSelected(undefined)}
        />
      )}
    </>
  );
}
