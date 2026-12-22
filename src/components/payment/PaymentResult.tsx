"use client";

import { Button, Spinner } from "@heroui/react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { CircleCheck } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { OrderCard } from "@/components/orders/OrderCard";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { EmptyState } from "@/components/ui/EmptyState";
import { api, ApiError } from "@/lib/api";
import type { OrderDetails } from "@/types/order";

const FAST_CHECKS = 20;
const SLOW_AFTER = 30_000;

const purchasesLink = (
  <ButtonLink href="/dashboard/buyer/purchases" variant="outline">
    See your purchases
  </ButtonLink>
);

/**
 * Coming back from Stripe doesn't prove anything was paid. This waits until
 * the server has Stripe's confirmation, which normally takes a few seconds.
 */
export function PaymentResult({ sessionId }: { sessionId: string }) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { data, error, refetch } = useQuery({
    queryKey: ["buyer", "payment", sessionId],
    queryFn: () =>
      api<OrderDetails>(`/orders/by-session/${encodeURIComponent(sessionId)}`),
    // Every 2 seconds at first, then every 10.
    refetchInterval: ({ state }) =>
      state.data?.paymentStatus === "pending" &&
      (state.dataUpdateCount < FAST_CHECKS ? 2_000 : 10_000),
    retry: (count, error) =>
      count < 3 && !(error instanceof ApiError && error.status < 500),
  });
  const status = data?.paymentStatus;
  const onlyProduct =
    data?.items.length === 1 ? data.items[0].productId : undefined;

  const [isSlow, setIsSlow] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setIsSlow(true), SLOW_AFTER);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (status === "paid") {
      // The cart, purchases and product pages have all changed.
      queryClient.invalidateQueries({ queryKey: ["buyer"] });
    }
    if (status === "failed") {
      router.replace(
        `/payment/failed${onlyProduct ? `?product=${onlyProduct}` : ""}`,
      );
    }
  }, [status, onlyProduct, queryClient, router]);

  if (error && !data) {
    const isMissing =
      error instanceof ApiError && [400, 404].includes(error.status);
    return (
      <EmptyState
        title={
          isMissing
            ? "We couldn’t find this payment"
            : "We couldn’t check your payment"
        }
        description={
          isMissing ? "Look for it in your purchases." : error.message
        }
        action={
          isMissing ? (
            purchasesLink
          ) : (
            <Button onPress={() => refetch()}>Try again</Button>
          )
        }
      />
    );
  }

  if (!data || status !== "paid") {
    return (
      <div
        role="status"
        className="flex flex-col items-center rounded-xl border border-dashed border-border px-6 py-16 text-center"
      >
        <Spinner />
        <p className="mt-5 text-lg font-semibold">Confirming your payment</p>
        <p className="mt-1 max-w-md text-pretty text-muted">
          {isSlow
            ? "This is taking longer than usual. You can leave this page. Your downloads will be in your purchases once the payment is confirmed."
            : "This usually takes a few seconds."}
        </p>
        {isSlow && <div className="mt-6">{purchasesLink}</div>}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <p
        role="status"
        className="flex items-center gap-3 text-lg font-semibold text-pretty"
      >
        <CircleCheck aria-hidden className="size-6 shrink-0 text-success" />
        Thank you. Your payment is confirmed and your files are ready.
      </p>
      <OrderCard order={data} />
      <div className="flex flex-wrap gap-3">
        {purchasesLink}
        <ButtonLink href="/products" variant="ghost">
          Explore more products
        </ButtonLink>
      </div>
    </div>
  );
}
