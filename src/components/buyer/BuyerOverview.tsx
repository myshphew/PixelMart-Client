"use client";

import { Button, Skeleton } from "@heroui/react";
import { useQuery } from "@tanstack/react-query";
import { StatPanel } from "@/components/dashboard/StatCard";
import { cardCornerClass, cardGapClass } from "@/components/dashboard/styles";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { EmptyState } from "@/components/ui/EmptyState";
import { useProductsToReview } from "@/hooks/useProductsToReview";
import { api } from "@/lib/api";
import { formatPrice } from "@/lib/format";
import type { BuyerStatsData } from "@/types/buyer";
import { RecentDownloads } from "./RecentDownloads";
import { RecentPurchases } from "./RecentPurchases";

export function BuyerOverview() {
  const { data, error, refetch } = useQuery({
    queryKey: ["buyer", "stats"],
    queryFn: () => api<BuyerStatsData>("/stats/buyer"),
  });
  const { data: toReview } = useProductsToReview();

  if (!data) {
    if (!error) return <OverviewSkeleton />;
    return (
      <EmptyState
        title="We couldn’t load this"
        description={error.message}
        action={<Button onPress={() => refetch()}>Try again</Button>}
      />
    );
  }

  if (data.recentOrders.length === 0) {
    return (
      <EmptyState
        title="No purchases yet"
        description="Your purchases and downloads will appear here."
        action={<ButtonLink href="/products">Explore products</ButtonLink>}
      />
    );
  }

  const purchases = "/dashboard/buyer/purchases";

  return (
    <div className={`grid grid-cols-1 ${cardGapClass}`}>
      <StatPanel
        stats={[
          { label: "Total spent", value: formatPrice(data.spent) },
          { label: "Paid orders", value: data.purchases, href: purchases },
          { label: "To download", value: data.toDownload, href: purchases },
          {
            label: "To review",
            // A dash until the list loads, so it doesn't hold up the page.
            value: toReview?.length ?? "–",
            href: "/dashboard/buyer/reviews",
          },
        ]}
      />
      <div className={`grid xl:grid-cols-2 ${cardGapClass}`}>
        <RecentPurchases orders={data.recentOrders} basePath={purchases} />
        <RecentDownloads downloads={data.recentDownloads} />
      </div>
    </div>
  );
}

/** Same shape as the page, so nothing jumps when it loads. */
function OverviewSkeleton() {
  return (
    <div className={`grid grid-cols-1 xl:grid-cols-2 ${cardGapClass}`}>
      <Skeleton className={`h-50 xl:col-span-2 xl:h-32 ${cardCornerClass}`} />
      <Skeleton className={`h-90 ${cardCornerClass}`} />
      <Skeleton className={`h-90 ${cardCornerClass}`} />
    </div>
  );
}
