"use client";

import { Button, Skeleton } from "@heroui/react";
import { useQuery } from "@tanstack/react-query";
import { ChartCard } from "@/components/dashboard/ChartCard";
import { CategoryChart, TrendChart } from "@/components/dashboard/charts";
import { StatCard } from "@/components/dashboard/StatCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { api } from "@/lib/api";
import { formatMonth } from "@/lib/format";
import type { AdminStatsData } from "@/types/account";

/** TODO: add orders, revenue and monthly sales once checkout exists. */
export function AdminOverview() {
  const { data, error, refetch } = useQuery({
    queryKey: ["admin", "stats"],
    queryFn: () => api<AdminStatsData>("/stats/admin"),
  });

  if (error && !data) {
    return (
      <EmptyState
        title="We couldn’t load this"
        description={error.message}
        action={<Button onPress={() => refetch()}>Try again</Button>}
      />
    );
  }
  if (!data) return <Skeleton className="h-96 rounded-xl" />;

  const users = "/dashboard/admin/users";
  const products = "/dashboard/admin/products";
  const registrations = data.registrations.map(({ month, count }) => ({
    label: formatMonth(month),
    value: count,
  }));
  const perCategory = data.productsByCategory.map(({ category, count }) => ({
    label: category,
    value: count,
  }));

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard
          label="Applications to review"
          value={data.pendingApplications}
          href="/dashboard/admin/sellers"
        />
        <StatCard
          label="Products to review"
          value={data.pendingProducts}
          href={products}
        />
        <StatCard label="All products" value={data.products} href={products} />
        <StatCard label="All users" value={data.users} href={users} />
        <StatCard label="Buyers" value={data.buyers} href={users} />
        <StatCard label="Sellers" value={data.sellers} href={users} />
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <ChartCard
          title="New accounts"
          description="Per month, last 12 months"
          columns={["Month", "New accounts"]}
          rows={registrations.map(({ label, value }) => [label, value])}
          isEmpty={registrations.every(({ value }) => value === 0)}
          emptyText="No new accounts in the last 12 months"
        >
          <TrendChart data={registrations} unit="New accounts" />
        </ChartCard>
        <ChartCard
          title="Products by category"
          description="In every status"
          columns={["Category", "Products"]}
          rows={perCategory.map(({ label, value }) => [label, value])}
          isEmpty={data.products === 0}
          emptyText="No products yet"
        >
          <CategoryChart data={perCategory} unit="Products" />
        </ChartCard>
      </div>
    </div>
  );
}
