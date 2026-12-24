import { Skeleton } from "@heroui/react";

type ProductCardSkeletonProps = {
  /** Same shape as ProductCard's lead layout. */
  isLead?: boolean;
};

/** Same shape as ProductCard, so nothing jumps when products load. */
export function ProductCardSkeleton({ isLead }: ProductCardSkeletonProps) {
  return (
    <div
      className={`overflow-hidden rounded-xl bg-surface shadow-surface ${isLead ? "h-full sm:max-lg:flex" : ""}`}
    >
      <Skeleton
        className={`aspect-4/3 rounded-none ${isLead ? "sm:max-lg:w-1/2" : ""}`}
      />
      <div className={`p-4 sm:p-5 ${isLead ? "flex-1" : ""}`}>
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

/** Same shape as ProductCard's row layout. */
export function ProductRowSkeleton() {
  return (
    <div className="flex h-full gap-4 p-4 sm:items-center">
      <Skeleton className="aspect-4/3 w-24 shrink-0 self-start rounded-lg sm:w-32" />
      <div className="flex-1 sm:flex sm:items-center sm:gap-5">
        <div className="flex-1">
          <Skeleton className="h-5 w-24" />
          <Skeleton className="mt-1 h-5 w-4/5" />
          <Skeleton className="mt-1.5 h-5 w-2/5" />
        </div>
        <Skeleton className="mt-3 h-9 w-24 rounded-xl sm:mt-0" />
      </div>
    </div>
  );
}
