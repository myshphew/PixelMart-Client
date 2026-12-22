"use client";

import { useRouter } from "next/navigation";
import type { ReactNode } from "react";
import { StatusChip } from "@/components/dashboard/StatusChip";
import { ProductDescription } from "@/components/products/details/ProductDescription";
import { ProductGallery } from "@/components/products/details/ProductGallery";
import { ProductPrice } from "@/components/products/ProductPrice";
import { ProductRating } from "@/components/products/ProductRating";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { formatFileSize, formatLocalDate } from "@/lib/format";
import type { ProductStatus, SellerProduct } from "@/types/product";
import { RejectionNote } from "./RejectionNote";
import { RemoveProductButton } from "./RemoveProductButton";
import { SellerProductLoader } from "./SellerProductLoader";

const LIST = "/dashboard/seller/products";

const statusNotes: Record<ProductStatus, string> = {
  pending: "Waiting for an admin to review it. It isn’t in the shop yet.",
  approved: "On sale in the shop.",
  rejected: "Fix the problem, then save it to send it for review again.",
  archived: "Off sale. Buyers can still download it.",
};

export function SellerProductView({ productId }: { productId: string }) {
  return (
    <SellerProductLoader productId={productId}>
      {(product) => <Details product={product} />}
    </SellerProductLoader>
  );
}

function Details({ product }: { product: SellerProduct }) {
  const router = useRouter();
  const facts = [
    ["Category", product.category.name],
    ["Sales", product.totalSales],
    [
      "Rating",
      <ProductRating
        key="rating"
        average={product.ratingAverage}
        count={product.ratingCount}
      />,
    ],
    [
      "File",
      `${product.fileType.toUpperCase()}, ${formatFileSize(product.fileSize)}`,
    ],
    ["Works with", product.software.join(", ")],
    ["Created", formatLocalDate(product.createdAt)],
    ["Last updated", formatLocalDate(product.updatedAt)],
  ].filter(([, value]) => value !== "") as [string, ReactNode][];

  return (
    <div className="space-y-8">
      <div className="grid gap-8 xl:grid-cols-[3fr_2fr]">
        <ProductGallery
          productName={product.name}
          images={[product.thumbnail, ...product.previewImages]}
        />
        <div className="space-y-5">
          <div>
            <StatusChip status={product.status} />
            <p className="mt-2 text-sm text-pretty text-muted">
              {statusNotes[product.status]}
            </p>
          </div>
          <RejectionNote reason={product.rejectionReason} />
          <div>
            <h2 className="text-2xl font-bold tracking-[-0.02em] text-balance wrap-anywhere">
              {product.name}
            </h2>
            <p className="mt-2 text-pretty wrap-anywhere text-muted">
              {product.shortDescription}
            </p>
          </div>
          <ProductPrice
            regularPrice={product.regularPrice}
            finalPrice={product.finalPrice}
          />
          <dl className="divide-y divide-border border-y border-border">
            {facts.map(([label, value]) => (
              <div key={label} className="flex justify-between gap-4 py-2.5">
                <dt className="text-muted">{label}</dt>
                <dd className="text-right wrap-anywhere">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-wrap gap-2">
            <ButtonLink href={`${LIST}/${product.id}/edit`}>Edit</ButtonLink>
            {product.status === "approved" && (
              <ButtonLink href={`/products/${product.id}`} variant="outline">
                View in shop
              </ButtonLink>
            )}
            <RemoveProductButton
              product={product}
              onDeleted={() => router.replace(LIST)}
            />
          </div>
        </div>
      </div>
      <ProductDescription
        description={product.description}
        tags={product.tags}
      />
      <ButtonLink href={LIST} variant="outline">
        Back to my products
      </ButtonLink>
    </div>
  );
}
