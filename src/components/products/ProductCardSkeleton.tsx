import { Skeleton } from "@heroui/react";

/** Same shape as ProductCard, so nothing jumps when products load. */
export function ProductCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-xl bg-surface shadow-surface">
      <Skeleton className="aspect-4/3 rounded-none" />
      <div className="p-4 sm:p-5">
        <Skeleton className="h-5 w-20" />
        <Skeleton className="mt-2 h-6 w-4/5" />
        <Skeleton className="mt-1.5 h-5 w-2/5" />
        <div className="flex items-center justify-between pt-5">
          <Skeleton className="h-7 w-16" />
          <Skeleton className="h-9 w-28 rounded-xl" />
        </div>
      </div>
    </div>
  );
}
