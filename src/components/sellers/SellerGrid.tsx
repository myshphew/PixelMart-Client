import { Skeleton } from "@heroui/react";
import type { ReactNode } from "react";
import type { SellerSummary } from "@/types/seller";
import { SellerCard } from "./SellerCard";

function Grid({ children }: { children: ReactNode }) {
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-6 lg:gap-x-5">
      {children}
    </ul>
  );
}

export function SellerGrid({ sellers }: { sellers: SellerSummary[] }) {
  return (
    <Grid>
      {sellers.map((seller) => (
        <li key={seller.id} className="min-w-0">
          <SellerCard seller={seller} />
        </li>
      ))}
    </Grid>
  );
}

export function SellerGridSkeleton({ count }: { count: number }) {
  return (
    <div role="status">
      <span className="sr-only">Loading creators</span>
      <div aria-hidden>
        <Grid>
          {Array.from({ length: count }, (_, index) => (
            <li key={index}>
              <Skeleton className="aspect-square rounded-xl" />
              <Skeleton className="mt-3 h-6 w-3/4" />
              <Skeleton className="mt-1 h-4 w-1/2" />
            </li>
          ))}
        </Grid>
      </div>
    </div>
  );
}
