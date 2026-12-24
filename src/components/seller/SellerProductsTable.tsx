"use client";

import { SearchField } from "@heroui/react";
import Image from "next/image";
import { DataTable } from "@/components/dashboard/DataTable";
import { FilterSelect } from "@/components/dashboard/FilterSelect";
import { StatusChip } from "@/components/dashboard/StatusChip";
import { ProductRating } from "@/components/products/ProductRating";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { usePagedList } from "@/hooks/usePagedList";
import { formatLocalDate, formatPrice } from "@/lib/format";
import type { SellerProductRow } from "@/types/product";
import { RemoveProductButton } from "./RemoveProductButton";

const BASE = "/dashboard/seller/products";

export function SellerProductsTable() {
  const { query, filters, setFilter, setPage } = usePagedList<SellerProductRow>(
    "seller",
    "/products/mine",
  );
  const isFiltered = Boolean(filters.search || filters.status);

  return (
    <>
      <div className="mb-6 flex flex-wrap items-end gap-4">
        <SearchField
          aria-label="Search your products by name"
          onSubmit={(value) => setFilter("search", value)}
          onClear={() => setFilter("search", undefined)}
          className="w-full sm:w-72"
        >
          <SearchField.Group className="h-11 rounded-xl">
            <SearchField.SearchIcon />
            <SearchField.Input placeholder="Name, then Enter" />
            <SearchField.ClearButton />
          </SearchField.Group>
        </SearchField>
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
        label="Your products"
        query={query}
        getId={(product) => product.id}
        getHref={({ id }) => `${BASE}/${id}`}
        emptyTitle={isFiltered ? "No products match" : "No products yet"}
        emptyAction={
          !isFiltered && (
            <ButtonLink href={`${BASE}/add`}>Add a product</ButtonLink>
          )
        }
        onPageChange={setPage}
        columns={[
          {
            label: "Name",
            render: ({ name, thumbnail, rejectionReason }) => (
              <span className="flex min-w-56 items-center gap-3">
                <Image
                  src={thumbnail}
                  alt=""
                  width={56}
                  height={42}
                  className="aspect-4/3 w-14 shrink-0 rounded-md bg-default object-cover"
                />
                <span>
                  <span className="line-clamp-2 font-semibold">{name}</span>
                  {rejectionReason && (
                    <span className="mt-1 line-clamp-2 max-w-72 text-sm text-danger">
                      Rejected: {rejectionReason}
                    </span>
                  )}
                </span>
              </span>
            ),
          },
          { label: "Category", render: ({ category }) => category },
          {
            label: "Price",
            isNumber: true,
            render: ({ finalPrice }) => formatPrice(finalPrice),
          },
          {
            label: "Sales",
            isNumber: true,
            render: ({ totalSales }) => totalSales,
          },
          {
            label: "Rating",
            render: ({ ratingAverage, ratingCount }) => (
              <span className="whitespace-nowrap">
                <ProductRating average={ratingAverage} count={ratingCount} />
              </span>
            ),
          },
          {
            label: "Status",
            render: ({ status }) => <StatusChip status={status} />,
          },
          {
            label: "Created",
            render: ({ createdAt }) => (
              <span className="whitespace-nowrap">
                {formatLocalDate(createdAt)}
              </span>
            ),
          },
          {
            label: "Actions",
            render: (product) => (
              <span className="flex gap-2">
                <ButtonLink
                  href={`${BASE}/${product.id}`}
                  size="sm"
                  variant="outline"
                  aria-label={`View ${product.name}`}
                >
                  View
                </ButtonLink>
                <ButtonLink
                  href={`${BASE}/${product.id}/edit`}
                  size="sm"
                  variant="outline"
                  aria-label={`Edit ${product.name}`}
                >
                  Edit
                </ButtonLink>
                <RemoveProductButton product={product} size="sm" />
              </span>
            ),
          },
        ]}
      />
    </>
  );
}
