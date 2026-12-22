import { formatPrice } from "@/lib/format";

type ProductPriceProps = {
  regularPrice: number;
  finalPrice: number;
  isLarge?: boolean;
};

export function ProductPrice({
  regularPrice,
  finalPrice,
  isLarge = false,
}: ProductPriceProps) {
  const isDiscounted = finalPrice < regularPrice;

  return (
    <p className="flex flex-wrap items-baseline gap-x-2 tabular-nums">
      {isDiscounted && <span className="sr-only">Sale price</span>}
      <span className={`font-bold ${isLarge ? "text-4xl" : "text-xl"}`}>
        {formatPrice(finalPrice)}
      </span>
      {isDiscounted && (
        <>
          <span className="sr-only">Regular price</span>
          <s className={`text-muted ${isLarge ? "text-lg" : "text-sm"}`}>
            {formatPrice(regularPrice)}
          </s>
        </>
      )}
    </p>
  );
}
