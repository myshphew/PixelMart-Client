"use client";

import { Button, Skeleton } from "@heroui/react";
import { useQuery } from "@tanstack/react-query";
import { ChartCard } from "@/components/dashboard/ChartCard";
import {
  CategoryChart,
  MonthlyBarChart,
  TrendChart,
} from "@/components/dashboard/charts";
import { StatCard, StatList } from "@/components/dashboard/StatCard";
import { cardCornerClass, cardGapClass } from "@/components/dashboard/styles";
import { EmptyState } from "@/components/ui/EmptyState";
import { api } from "@/lib/api";
import { formatMonth, formatPrice } from "@/lib/format";
import type { AdminStatsData } from "@/types/account";
import { ReviewQueue } from "./ReviewQueue";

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
  if (!data) return <OverviewSkeleton />;

  const users = "/dashboard/admin/users";
  // Opens on the ones to review.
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
    <div className={`grid grid-cols-1 ${cardGapClass}`}>
      <div className={`grid grid-cols-2 xl:grid-cols-4 ${cardGapClass}`}>
        <div className="col-span-2">
          <ReviewQueue
            queues={[
              {
                label: "Products to review",
                count: data.pendingProducts,
                href: products,
              },
              {
                label: "Applications to review",
                count: data.pendingApplications,
                href: "/dashboard/admin/sellers",
              },
            ]}
          />
        </div>
        <StatCard
          label="Gross revenue"
          value={formatPrice(data.revenue)}
          note="Before sellers get their 90%"
          href="/dashboard/admin/payments"
        />
        <StatCard
          label="Orders"
          value={data.orders}
          href="/dashboard/admin/orders"
        />
      </div>
      <StatList
        isRow
        stats={[
          { label: "All products", value: data.products, href: `${products}?status=all` },
          { label: "All users", value: data.users, href: users },
          { label: "Buyers", value: data.buyers, href: `${users}?role=buyer` },
          { label: "Sellers", value: data.sellers, href: `${users}?role=seller` },
        ]}
      />

      <div className={`grid xl:grid-cols-2 ${cardGapClass}`}>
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

/** Same shape as the page, so nothing jumps when it loads. */
function OverviewSkeleton() {
  return (
    <div className={`grid grid-cols-1 ${cardGapClass}`}>
      <div className={`grid grid-cols-2 xl:grid-cols-4 ${cardGapClass}`}>
        <Skeleton
          className={`col-span-2 h-44.5 sm:h-40.5 ${cardCornerClass}`}
        />
        <Skeleton className={`h-36.5 xl:h-40.5 ${cardCornerClass}`} />
        <Skeleton className={`h-36.5 xl:h-40.5 ${cardCornerClass}`} />
      </div>
      <Skeleton className={`h-53.5 sm:h-18.5 xl:h-13.5 ${cardCornerClass}`} />
      <div className={`grid xl:grid-cols-2 ${cardGapClass}`}>
        {["orders", "revenue", "accounts", "categories"].map((chart) => (
          <Skeleton
            key={chart}
            className={`h-90.5 sm:h-92.5 ${cardCornerClass}`}
          />
        ))}
      </div>
    </div>
  );
}
