"use client";

import { Button, Skeleton } from "@heroui/react";
import { useQuery } from "@tanstack/react-query";
import { ChartCard } from "@/components/dashboard/ChartCard";
import {
  CategoryChart,
  MonthlyBarChart,
  TrendChart,
} from "@/components/dashboard/charts";
import { StatCard } from "@/components/dashboard/StatCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { api } from "@/lib/api";
import { formatMonth, formatPrice } from "@/lib/format";
import type { AdminStatsData } from "@/types/account";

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
  const sales = data.monthlySales.map(({ month, count }) => ({
    label: formatMonth(month),
    value: count,
  }));
  const revenue = data.monthlySales.map(({ month, revenue }) => ({
    label: formatMonth(month),
    value: revenue,
  }));
  const perCategory = data.productsByCategory.map(({ category, count }) => ({
    label: category,
    value: count,
  }));

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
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
        <StatCard
          label="Orders"
          value={data.orders}
          href="/dashboard/admin/orders"
        />
        <StatCard
          label="Gross revenue"
          value={formatPrice(data.revenue)}
          href="/dashboard/admin/payments"
        />
        <StatCard label="All products" value={data.products} href={products} />
        <StatCard label="All users" value={data.users} href={users} />
        <StatCard label="Buyers" value={data.buyers} href={users} />
        <StatCard label="Sellers" value={data.sellers} href={users} />
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <ChartCard
          title="Paid orders"
          description="Per month, last 12 months"
          columns={["Month", "Paid orders"]}
          rows={sales.map(({ label, value }) => [label, value])}
          isEmpty={sales.every(({ value }) => value === 0)}
          emptyText="No paid orders in the last 12 months"
        >
          <MonthlyBarChart data={sales} unit="Paid orders" />
        </ChartCard>
        <ChartCard
          title="Gross revenue"
          description="Per month, before sellers get their 90%"
          columns={["Month", "Gross revenue"]}
          rows={revenue.map(({ label, value }) => [label, formatPrice(value)])}
          isEmpty={revenue.every(({ value }) => value === 0)}
          emptyText="No revenue in the last 12 months"
        >
          <TrendChart data={revenue} unit="Gross revenue" format={formatPrice} />
        </ChartCard>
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
