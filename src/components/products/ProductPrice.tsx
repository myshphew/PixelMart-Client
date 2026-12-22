import { formatPrice } from "@/lib/format";

type ProductPriceProps = { regularPrice: number; finalPrice: number };

export function ProductPrice({ regularPrice, finalPrice }: ProductPriceProps) {
  const isDiscounted = finalPrice < regularPrice;

  return (
    <p className="flex flex-wrap items-baseline gap-x-2 tabular-nums">
      {isDiscounted && <span className="sr-only">Sale price</span>}
      <span className="text-xl font-bold">{formatPrice(finalPrice)}</span>
      {isDiscounted && (
        <>
          <span className="sr-only">Regular price</span>
          <s className="text-sm text-muted">{formatPrice(regularPrice)}</s>
        </>
      )}
    </p>
  );
}
