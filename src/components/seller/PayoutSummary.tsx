"use client";

import { Button, Skeleton } from "@heroui/react";
import { useQuery } from "@tanstack/react-query";
import { StatCard } from "@/components/dashboard/StatCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { api } from "@/lib/api";
import { formatPrice } from "@/lib/format";
import type { SellerPayoutBalance } from "@/types/payout";

export function PayoutSummary() {
  const { data, error, refetch } = useQuery({
    queryKey: ["seller", "payout-balance"],
    queryFn: () => api<SellerPayoutBalance>("/payouts/me/balance"),
  });

  if (!data) {
    if (!error) return <Skeleton className="h-32 rounded-xl" />;
    return (
      <EmptyState
        title="We couldn’t load your payouts"
        description={error.message}
        action={<Button onPress={() => refetch()}>Try again</Button>}
      />
    );
  }

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          label="Ready to be paid"
          value={formatPrice(data.available)}
        />
        <StatCard label="On hold" value={formatPrice(data.onHold)} />
        <StatCard label="Paid out" value={formatPrice(data.paidOut)} />
      </div>
      <p className="mt-4 max-w-prose text-sm text-pretty text-muted">
        New earnings are on hold for {data.holdDays} days, while buyers can ask
        for a refund. After that, PixelMart pays you and the payout appears
        here. We contact you by email or phone to arrange it, so keep your
        profile up to date.
      </p>
    </>
  );
}
