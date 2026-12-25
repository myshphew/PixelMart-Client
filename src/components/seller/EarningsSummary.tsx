"use client";

import { Button, Skeleton } from "@heroui/react";
import { useQuery } from "@tanstack/react-query";
import { ChartCard } from "@/components/dashboard/ChartCard";
import { TrendChart } from "@/components/dashboard/charts";
import { StatCard } from "@/components/dashboard/StatCard";
import { cardCornerClass, cardGapClass } from "@/components/dashboard/styles";
import { EmptyState } from "@/components/ui/EmptyState";
import { api } from "@/lib/api";
import { formatMonth, formatPrice } from "@/lib/format";
import type { EarningsTotals } from "@/types/earnings";

export function EarningsSummary() {
  const { data, error, refetch } = useQuery({
    queryKey: ["seller", "earnings"],
    queryFn: () => api<EarningsTotals>("/earnings/me"),
  });

  if (!data) {
    if (!error) return <Skeleton className={`h-96 ${cardCornerClass}`} />;
    return (
      <EmptyState
        title="We couldn’t load your earnings"
        description={error.message}
        action={<Button onPress={() => refetch()}>Try again</Button>}
      />
    );
  }

  const monthly = data.monthlyNet.map(({ month, net }) => ({
    label: formatMonth(month),
    value: net,
  }));

  return (
    <div className={`grid grid-cols-1 ${cardGapClass}`}>
      <div className={`grid sm:grid-cols-3 ${cardGapClass}`}>
        <StatCard label="Gross sales" value={formatPrice(data.gross)} />
        <StatCard
          label="Commission (10%)"
          value={formatPrice(data.commission)}
        />
        <StatCard label="Net earnings (90%)" value={formatPrice(data.net)} />
      </div>
      <ChartCard
        title="Net earnings"
        description="Per month, last 12 months"
        columns={["Month", "Net earnings"]}
        rows={monthly.map(({ label, value }) => [label, formatPrice(value)])}
        isEmpty={monthly.every(({ value }) => value === 0)}
        emptyText="No earnings in the last 12 months"
      >
        <TrendChart data={monthly} unit="Net earnings" format={formatPrice} />
      </ChartCard>
    </div>
  );
}
