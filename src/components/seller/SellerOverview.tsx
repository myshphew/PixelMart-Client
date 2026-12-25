"use client";

import { Button, Skeleton } from "@heroui/react";
import { useQuery } from "@tanstack/react-query";
import { ChartCard } from "@/components/dashboard/ChartCard";
import { MonthlyBarChart, TrendChart } from "@/components/dashboard/charts";
import { StatCard, StatList } from "@/components/dashboard/StatCard";
import { cardCornerClass, cardGapClass } from "@/components/dashboard/styles";
import { EmptyState } from "@/components/ui/EmptyState";
import { api } from "@/lib/api";
import { formatMonth, formatPrice } from "@/lib/format";
import type { SellerStatsData } from "@/types/seller";
import { BestSellers } from "./BestSellers";
import { FirstSaleSteps } from "./FirstSaleSteps";
import { ProductStatusBar } from "./ProductStatusBar";

export function SellerOverview() {
  const { data, error, refetch } = useQuery({
    queryKey: ["seller", "stats"],
    queryFn: () => api<SellerStatsData>("/stats/seller"),
  });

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

  if (data.products === 0) {
    return <FirstSaleSteps products={0} approvedProducts={0} />;
  }

  const sales = data.monthly.map(({ month, sales }) => ({
    label: formatMonth(month),
    value: sales,
  }));
  const earnings = data.monthly.map(({ month, net }) => ({
    label: formatMonth(month),
    value: net,
  }));

  return (
    <div className={`grid grid-cols-1 ${cardGapClass}`}>
      {data.sales === 0 && (
        <FirstSaleSteps
          products={data.products}
          approvedProducts={data.approvedProducts}
        />
      )}
      <div className={`grid sm:grid-cols-2 ${cardGapClass}`}>
        <StatCard
          isLead
          label="Estimated earnings"
          value={formatPrice(data.net)}
          note="After PixelMart’s 10% commission"
          href="/dashboard/seller/earnings"
        />
        <StatList
          stats={[
            {
              label: "Total sales",
              value: data.sales,
              href: "/dashboard/seller/sales",
            },
            {
              label: "Average rating",
              value: data.ratingCount
                ? data.ratingAverage.toFixed(1)
                : "None yet",
              href: "/dashboard/seller/reviews",
            },
          ]}
        />
      </div>
      <ProductStatusBar
        products={data.products}
        approvedProducts={data.approvedProducts}
        pendingProducts={data.pendingProducts}
        rejectedProducts={data.rejectedProducts}
        href="/dashboard/seller/products"
      />

      <div className={`grid xl:grid-cols-2 ${cardGapClass}`}>
        <ChartCard
          title="Sales"
          description="Per month, last 12 months"
          columns={["Month", "Sales"]}
          rows={sales.map(({ label, value }) => [label, value])}
          isEmpty={sales.every(({ value }) => value === 0)}
          emptyText="No sales in the last 12 months"
        >
          <MonthlyBarChart data={sales} unit="Sales" />
        </ChartCard>
        <ChartCard
          title="Net earnings"
          description="Per month, last 12 months"
          columns={["Month", "Net earnings"]}
          rows={earnings.map(({ label, value }) => [label, formatPrice(value)])}
          isEmpty={earnings.every(({ value }) => value === 0)}
          emptyText="No earnings in the last 12 months"
        >
          <TrendChart data={earnings} unit="Net earnings" format={formatPrice} />
        </ChartCard>
      </div>

      <BestSellers products={data.bestSellers} />
    </div>
  );
}

/** Same shape as the page, so nothing jumps when it loads. */
function OverviewSkeleton() {
  return (
    <div className={`grid grid-cols-1 ${cardGapClass}`}>
      <div className={`grid sm:grid-cols-2 ${cardGapClass}`}>
        <Skeleton className={`h-38.5 sm:h-40.5 ${cardCornerClass}`} />
        <Skeleton className={`h-27 sm:h-40.5 ${cardCornerClass}`} />
      </div>
      <Skeleton className={`h-45.5 sm:h-39.5 ${cardCornerClass}`} />
      <div className={`grid xl:grid-cols-2 ${cardGapClass}`}>
        <Skeleton className={`h-90.5 sm:h-92.5 ${cardCornerClass}`} />
        <Skeleton className={`h-90.5 sm:h-92.5 ${cardCornerClass}`} />
      </div>
      <Skeleton className={`h-73.5 ${cardCornerClass}`} />
    </div>
  );
}
