"use client";

import Image from "next/image";
import { DataTable } from "@/components/dashboard/DataTable";
import { FilterSelect } from "@/components/dashboard/FilterSelect";
import { ProductOnPhone } from "@/components/dashboard/ProductOnPhone";
import { SearchBox } from "@/components/dashboard/SearchBox";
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
    { search: undefined, status: undefined },
  );
  const isFiltered = Boolean(filters.search || filters.status);

  return (
    <>
      <div className="mb-6 flex flex-wrap items-end gap-4">
        <SearchBox
          value={filters.search}
          placeholder="Name, then Enter"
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
                  className="aspect-4/3 w-14 shrink-0 rounded-xl bg-default object-cover"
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
            onPhones: {
              label: "Product",
              render: (product) => (
                <ProductOnPhone product={product}>
                  <span className="mt-1 block text-muted">
                    {product.category}, {product.totalSales}{" "}
                    {product.totalSales === 1 ? "sale" : "sales"}
                  </span>
                  {product.rejectionReason && (
                    <span className="mt-1 line-clamp-2 text-danger">
                      Rejected: {product.rejectionReason}
                    </span>
                  )}
                </ProductOnPhone>
              ),
            },
          },
          {
            label: "Category",
            onPhones: "hidden",
            render: ({ category }) => category,
          },
          {
            label: "Price",
            onPhones: "hidden",
            isNumber: true,
            render: ({ finalPrice }) => formatPrice(finalPrice),
          },
          {
            label: "Sales",
            onPhones: "hidden",
            isNumber: true,
            render: ({ totalSales }) => totalSales,
          },
          {
            label: "Rating",
            onPhones: "hidden",
            render: ({ ratingAverage, ratingCount }) => (
              <span className="whitespace-nowrap">
                <ProductRating average={ratingAverage} count={ratingCount} />
              </span>
            ),
          },
          {
            label: "Status",
            onPhones: "hidden",
            render: ({ status }) => <StatusChip status={status} />,
          },
          {
            label: "Created",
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
