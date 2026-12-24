import { formatPrice } from "@/lib/format";

type ProductPriceProps = {
  regularPrice: number;
  finalPrice: number;
  isLarge?: boolean;
  /** Big, with the regular price under it, for product cards. */
  isStacked?: boolean;
  className?: string;
};

export function ProductPrice({
  regularPrice,
  finalPrice,
  isLarge = false,
  isStacked = false,
  className = "",
}: ProductPriceProps) {
  const isDiscounted = finalPrice < regularPrice;

  if (isStacked) {
    return (
      <p
        className={`flex shrink-0 flex-col items-end gap-1 pt-0.5 leading-none tabular-nums ${className}`}
      >
        {isDiscounted && <span className="sr-only">Sale price</span>}
        <span className="text-[1.75rem] leading-none font-extrabold tracking-[-0.04em]">
          {formatPrice(finalPrice)}
        </span>
        {isDiscounted && (
          <>
            <span className="sr-only">Regular price</span>
            <s className="text-sm leading-none text-muted">
              {formatPrice(regularPrice)}
            </s>
          </>
        )}
      </p>
    );
  }

  return (
    <p
      className={`flex flex-wrap items-baseline gap-x-2 tabular-nums ${className}`}
    >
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
