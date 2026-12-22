import { buttonVariants } from "@heroui/styles";
import Image from "next/image";
import Link from "next/link";
import type { ProductSummary } from "@/types/product";
import { ProductPrice } from "./ProductPrice";
import { ProductRating } from "./ProductRating";

type ProductCardProps = {
  product: ProductSummary;
  /** Shown when the product was recommended. */
  reason?: string;
};

export function ProductCard({ product, reason }: ProductCardProps) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-xl bg-surface shadow-surface transition-[translate,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-overlay has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-3 has-[a:focus-visible]:outline-focus motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <div className="relative aspect-4/3 bg-default">
        <Image
          src={product.thumbnail}
          alt=""
          fill
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-center justify-between gap-3 text-sm text-muted">
          <span>{product.category.name}</span>
          <ProductRating
            average={product.ratingAverage}
            count={product.ratingCount}
          />
        </div>

        <h3 className="mt-2 line-clamp-2 text-lg leading-snug font-semibold tracking-[-0.01em]">
          {/* The link covers the whole card. */}
          <Link
            href={`/products/${product.id}`}
            className="outline-none after:absolute after:inset-0"
          >
            {product.name}
          </Link>
        </h3>
        <p className="mt-1 truncate text-sm text-muted">
          by {product.sellerName}
        </p>
        {reason && (
          <p className="mt-3 border-l-3 border-sunshine pl-3 text-sm">
            {reason}
          </p>
        )}

        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <ProductPrice
            regularPrice={product.regularPrice}
            finalPrice={product.finalPrice}
          />
          {/* Visual cue only: the title link is already the click target. */}
          <span aria-hidden className={buttonVariants({ variant: "tertiary" })}>
            View details
          </span>
        </div>
      </div>
    </article>
  );
}
