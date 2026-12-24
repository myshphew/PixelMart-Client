import { Skeleton } from "@heroui/react";
import type { ProductCardLayout } from "./ProductCard";

const layouts: Record<ProductCardLayout, Record<string, string>> = {
  card: { card: "flex-col", image: "rounded-3xl", body: "pt-3.5" },
  lead: { card: "flex-col", image: "grow rounded-3xl", body: "pt-3.5" },
  row: {
    card: "items-center gap-4 sm:gap-5",
    image: "w-32 shrink-0 rounded-2xl lg:w-28 xl:w-34 2xl:w-40",
    body: "flex-1 max-sm:flex-col sm:items-center",
  },
};

/** Same shape as ProductCard, so nothing jumps when products load. */
export function ProductCardSkeleton({
  layout = "card",
}: {
  layout?: ProductCardLayout;
}) {
  const styles = layouts[layout];

  return (
    <div className={`flex h-full ${styles.card}`}>
      <Skeleton className={`aspect-4/3 ${styles.image}`} />
      <div className={`flex justify-between gap-x-5 gap-y-1.5 ${styles.body}`}>
        <div className="w-full">
          <Skeleton className="my-0.5 h-5 w-4/5" />
          <Skeleton className="mt-1.5 mb-0.5 h-4 w-2/5" />
        </div>
        <Skeleton className="mt-0.5 h-7 w-14 shrink-0" />
      </div>
    </div>
  );
}
