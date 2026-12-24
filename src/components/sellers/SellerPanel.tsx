import { Skeleton } from "@heroui/react";
import Link from "next/link";
import { ProductRating } from "@/components/products/ProductRating";
import { Fact } from "@/components/ui/Fact";
import { formatPrice } from "@/lib/format";
import type { Category, ProductSummary } from "@/types/product";
import type { SellerProfile } from "@/types/seller";
import { SellerPhoto } from "./SellerPhoto";

const photoClass = "aspect-square w-44 rounded-3xl lg:w-full";

function getCategories(products: ProductSummary[]): Category[] {
  const bySlug = new Map(
    products.map(({ category }) => [category.slug, category]),
  );
  return [...bySlug.values()].sort((a, b) => a.name.localeCompare(b.name));
}

type SellerPanelProps = {
  seller: SellerProfile;
  /** Everything the seller sells. Empty when it couldn't load. */
  catalogue: ProductSummary[];
};

/** The shop's image, with who the seller is below it. */
export function SellerPanel({ seller, catalogue }: SellerPanelProps) {
  const categories = getCategories(catalogue);

  return (
    <header className="max-w-md">
      <div className={`relative overflow-hidden bg-default ${photoClass}`}>
        <SellerPhoto
          name={seller.name}
          photo={seller.photo}
          preload
          sizes="(min-width: 1024px) 320px, 176px"
        />
      </div>

      <h1 className="mt-6 text-3xl leading-tight font-extrabold tracking-[-0.03em] text-balance wrap-anywhere">
        {seller.name}
      </h1>
      {seller.bio && (
        <p className="mt-2 leading-relaxed text-pretty whitespace-pre-line wrap-anywhere text-muted">
          {seller.bio}
        </p>
      )}

      <dl className="mt-5 divide-y divide-border">
        <Fact term="Products">{seller.productCount}</Fact>
        <Fact term="Rating">
          <ProductRating
            average={seller.ratingAverage}
            count={seller.ratingCount}
          />
        </Fact>
        {catalogue.length > 0 && (
          <Fact term={catalogue.length === 1 ? "Price" : "Prices from"}>
            {formatPrice(
              Math.min(...catalogue.map(({ finalPrice }) => finalPrice)),
            )}
          </Fact>
        )}
      </dl>

      {categories.length > 0 && (
        <>
          <h2 className="mt-6 font-semibold">Makes</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {categories.map(({ name, slug }) => (
              <li key={slug}>
                <Link
                  href={`/products?category=${slug}`}
                  className="flex h-10 items-center rounded-full border border-border px-4 text-sm font-semibold transition-colors hover:border-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                >
                  {name}
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </header>
  );
}

export function SellerPanelSkeleton() {
  return (
    <div role="status">
      <span className="sr-only">Loading seller</span>
      <div aria-hidden className="max-w-md">
        <Skeleton className={photoClass} />
        <Skeleton className="mt-6 h-9 w-4/5" />
        <Skeleton className="mt-3 h-6 w-full" />
        <Skeleton className="mt-6 h-32 rounded-xl" />
        <Skeleton className="mt-6 h-10 w-2/3 rounded-full" />
      </div>
    </div>
  );
}
