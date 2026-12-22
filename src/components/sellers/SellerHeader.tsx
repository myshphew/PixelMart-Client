import { Skeleton } from "@heroui/react";
import { ProductRating } from "@/components/products/ProductRating";
import type { SellerProfile } from "@/types/seller";
import { SellerPhoto } from "./SellerPhoto";

const layoutClass = "flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-8";
const photoClass = "size-28 shrink-0 rounded-xl sm:size-40";

type SellerHeaderProps = {
  seller: SellerProfile;
  headingLevel?: "h1" | "h3";
};

export function SellerHeader({
  seller,
  headingLevel: Heading = "h1",
}: SellerHeaderProps) {
  return (
    <header className={layoutClass}>
      <div className={`relative overflow-hidden bg-default ${photoClass}`}>
        <SellerPhoto
          name={seller.name}
          photo={seller.photo}
          preload
          sizes="(min-width: 640px) 160px, 112px"
        />
      </div>
      <div className="min-w-0">
        <Heading className="text-3xl leading-tight font-bold tracking-[-0.025em] text-balance wrap-anywhere sm:text-4xl">
          {seller.name}
        </Heading>
        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-muted">
          <span>
            {seller.productCount}{" "}
            {seller.productCount === 1 ? "product" : "products"}
          </span>
          <ProductRating
            average={seller.ratingAverage}
            count={seller.ratingCount}
          />
        </div>
        {seller.bio && (
          <p className="mt-4 max-w-prose leading-relaxed text-pretty whitespace-pre-line wrap-anywhere text-muted">
            {seller.bio}
          </p>
        )}
      </div>
    </header>
  );
}

export function SellerHeaderSkeleton() {
  return (
    <div role="status">
      <span className="sr-only">Loading seller</span>
      <div aria-hidden className={layoutClass}>
        <Skeleton className={photoClass} />
        <div className="w-full max-w-prose">
          <Skeleton className="h-10 w-2/3" />
          <Skeleton className="mt-3 h-5 w-1/3" />
          <Skeleton className="mt-5 h-12 w-full" />
        </div>
      </div>
    </div>
  );
}
