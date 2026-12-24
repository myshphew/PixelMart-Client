"use client";

import { Button, Skeleton } from "@heroui/react";
import { useQuery } from "@tanstack/react-query";
import { StatCard, StatList } from "@/components/dashboard/StatCard";
import { cardGapClass } from "@/components/dashboard/styles";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { EmptyState } from "@/components/ui/EmptyState";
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

  if (!data) {
    if (!error) return <Skeleton className="h-96 rounded-xl" />;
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
      <div className={`grid sm:grid-cols-2 ${cardGapClass}`}>
        <StatCard
          isLead
          label="Products to download"
          value={data.products}
          note="Open a purchase to get its files"
          href={purchases}
        />
        <StatList
          stats={[
            { label: "Paid orders", value: data.purchases, href: purchases },
            { label: "Total spent", value: formatPrice(data.spent) },
            {
              label: "Reviews written",
              value: data.reviews,
              href: "/dashboard/buyer/reviews",
            },
          ]}
        />
      </div>
      <div className={`grid items-start xl:grid-cols-2 ${cardGapClass}`}>
        <RecentPurchases orders={data.recentOrders} basePath={purchases} />
        <RecentDownloads downloads={data.recentDownloads} />
      </div>
    </div>
  );
}
