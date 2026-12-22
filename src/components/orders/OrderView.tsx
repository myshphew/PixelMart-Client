"use client";

import { Button, Skeleton } from "@heroui/react";
import { useQuery } from "@tanstack/react-query";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { EmptyState } from "@/components/ui/EmptyState";
import { api, ApiError } from "@/lib/api";
import type { OrderDetails } from "@/types/order";
import { OrderCard } from "./OrderCard";

type OrderViewProps = {
  orderId: string;
  /** The list this order belongs to. */
  backHref: string;
  /** Only buyers can write reviews. */
  canReview?: boolean;
};

export function OrderView({
  orderId,
  backHref,
  canReview = true,
}: OrderViewProps) {
  const { data, error, refetch } = useQuery({
    queryKey: ["buyer", "order", orderId],
    queryFn: () => api<OrderDetails>(`/orders/me/${orderId}`),
    // A wrong ID won't start working.
    retry: (count, error) =>
      count < 2 && !(error instanceof ApiError && error.status < 500),
  });

  const back = (
    <ButtonLink href={backHref} variant="outline">
      Back to purchases
    </ButtonLink>
  );

  if (!data) {
    if (!error) return <Skeleton className="h-96 rounded-xl" />;
    const isMissing =
      error instanceof ApiError && [400, 404].includes(error.status);
    return isMissing ? (
      <EmptyState
        title="We couldn’t find this purchase"
        description="Check the link, or open it from your purchases."
        action={back}
      />
    ) : (
      <EmptyState
        title="We couldn’t load this purchase"
        description={error.message}
        action={<Button onPress={() => refetch()}>Try again</Button>}
      />
    );
  }

  return (
    <div className="space-y-6">
      <OrderCard order={data} canReview={canReview} />
      {back}
    </div>
  );
}
