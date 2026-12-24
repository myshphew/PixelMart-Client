import { Skeleton } from "@heroui/react";

export function ProductDetailsSkeleton() {
  return (
    <div role="status">
      <span className="sr-only">Loading product</span>
      <div
        aria-hidden
        className="mt-6 grid gap-10 md:grid-cols-[1.2fr_1fr] md:gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-14"
      >
        <Skeleton className="aspect-4/3 rounded-xl" />
        <div>
          <Skeleton className="h-10 w-4/5 rounded-lg" />
          <Skeleton className="mt-4 h-5 w-1/2 rounded-lg" />
          <Skeleton className="mt-6 h-14 w-full rounded-lg" />
          <Skeleton className="mt-7 h-10 w-28 rounded-lg" />
          <Skeleton className="mt-5 h-12 w-full rounded-xl" />
          <Skeleton className="mt-3 h-12 w-full rounded-xl" />
        </div>
      </div>
    </div>
  );
}
