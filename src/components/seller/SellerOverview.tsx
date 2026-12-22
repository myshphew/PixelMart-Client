"use client";

import { Button, Skeleton } from "@heroui/react";
import { useQuery } from "@tanstack/react-query";
import { ChartCard } from "@/components/dashboard/ChartCard";
import { MonthlyBarChart, TrendChart } from "@/components/dashboard/charts";
import { StatCard } from "@/components/dashboard/StatCard";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { EmptyState } from "@/components/ui/EmptyState";
import { api } from "@/lib/api";
import { formatMonth, formatPrice } from "@/lib/format";
import type { SellerStatsData } from "@/types/seller";
import { BestSellers } from "./BestSellers";

export function SellerOverview() {
  const { data, error, refetch } = useQuery({
    queryKey: ["seller", "stats"],
    queryFn: () => api<SellerStatsData>("/stats/seller"),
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

  if (data.products === 0) {
    return (
      <EmptyState
        title="No products yet"
        description="Your products, sales and earnings will appear here."
        action={
          <ButtonLink href="/dashboard/seller/products/add">
            Add a product
          </ButtonLink>
        }
      />
    );
  }

  const products = "/dashboard/seller/products";
  const sales = data.monthly.map(({ month, sales }) => ({
    label: formatMonth(month),
    value: sales,
  }));
  const earnings = data.monthly.map(({ month, net }) => ({
    label: formatMonth(month),
    value: net,
  }));

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          label="Total sales"
          value={data.sales}
          href="/dashboard/seller/sales"
        />
        <StatCard
          label="Estimated earnings"
          value={formatPrice(data.net)}
          href="/dashboard/seller/earnings"
        />
        <StatCard
          label="Average rating"
          value={data.ratingCount ? data.ratingAverage.toFixed(1) : "None yet"}
          href="/dashboard/seller/reviews"
        />
      </div>
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <StatCard label="All products" value={data.products} href={products} />
        <StatCard
          label="Approved"
          value={data.approvedProducts}
          href={products}
        />
        <StatCard
          label="Pending"
          value={data.pendingProducts}
          href={products}
        />
        <StatCard
          label="Rejected"
          value={data.rejectedProducts}
          href={products}
        />
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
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
