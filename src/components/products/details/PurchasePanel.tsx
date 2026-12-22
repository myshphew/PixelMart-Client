import Link from "next/link";
import { ProductPrice } from "@/components/products/ProductPrice";
import { ProductRating } from "@/components/products/ProductRating";
import { compareHref } from "@/lib/compare";
import { formatDate, formatFileSize } from "@/lib/format";
import type { ProductDetails } from "@/types/product";
import { PurchaseButtons } from "./PurchaseButtons";

const linkClass =
  "rounded-sm underline decoration-border underline-offset-4 transition-colors hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus";

export function PurchasePanel({ product }: { product: ProductDetails }) {
  const facts = [
    { label: "File type", value: product.fileType.toUpperCase() },
    { label: "File size", value: formatFileSize(product.fileSize) },
    { label: "Last updated", value: formatDate(product.updatedAt) },
  ];

  return (
    <div className="lg:sticky lg:top-28">
      <h1 className="text-3xl leading-tight font-bold tracking-[-0.025em] text-balance wrap-anywhere sm:text-4xl">
        {product.name}
      </h1>
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-muted">
        <span>
          by{" "}
          <Link
            href={`/sellers/${product.sellerId}`}
            className={`font-semibold text-foreground ${linkClass}`}
          >
            {product.sellerName}
          </Link>
        </span>
        <a href="#reviews" className={linkClass}>
          <ProductRating
            average={product.ratingAverage}
            count={product.ratingCount}
          />
        </a>
      </div>
      <p className="mt-5 text-lg text-pretty text-muted">
        {product.shortDescription}
      </p>

      <div className="mt-7 mb-5">
        <ProductPrice
          regularPrice={product.regularPrice}
          finalPrice={product.finalPrice}
          isLarge
        />
      </div>
      <PurchaseButtons productId={product.id} />
      <p className="mt-3 text-sm text-pretty text-muted">
        Your download unlocks as soon as the payment is confirmed.
      </p>
      <p className="mt-5">
        <Link
          href={compareHref([product.id])}
          className={`font-semibold ${linkClass}`}
        >
          Compare with other products
        </Link>
      </p>

      <dl className="mt-7 divide-y divide-border border-y border-border text-sm">
        {facts.map(({ label, value }) => (
          <div key={label} className="flex justify-between gap-4 py-3">
            <dt className="text-muted">{label}</dt>
            <dd className="font-semibold">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
