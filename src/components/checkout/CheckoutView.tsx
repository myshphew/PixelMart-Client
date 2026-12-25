"use client";

import { Button, Skeleton } from "@heroui/react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { FormMessage } from "@/components/auth/FormMessage";
import { cardCornerClass } from "@/components/dashboard/styles";
import { OrderItemRow } from "@/components/orders/OrderItemRow";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { EmptyState } from "@/components/ui/EmptyState";
import { api, ApiError } from "@/lib/api";
import { formatPrice } from "@/lib/format";
import type { CheckoutPreview } from "@/types/order";
import { SummaryLayout } from "./SummaryLayout";

/** Pays for one product, or for everything in the cart. */
export function CheckoutView({ productId }: { productId?: string }) {
  const preview = useQuery({
    queryKey: ["buyer", "checkout", productId ?? "cart"],
    queryFn: () =>
      api<CheckoutPreview>("/orders/preview", {
        method: "POST",
        body: { productId },
      }),
    retry: (count, error) =>
      count < 2 && !(error instanceof ApiError && error.status < 500),
  });

  const pay = useMutation({
    mutationFn: ({ items, total }: CheckoutPreview) =>
      api<{ url: string }>("/orders/checkout", {
        method: "POST",
        body: { productIds: items.map((item) => item.productId), total },
      }),
    onSuccess: ({ url }) => window.location.assign(url),
    // The price may have changed, or a product may be gone.
    onError: () => preview.refetch(),
  });

  // Coming back from the payment page can restore this page as it was left.
  const { reset } = pay;
  useEffect(() => {
    const onShow = (event: PageTransitionEvent) => event.persisted && reset();
    window.addEventListener("pageshow", onShow);
    return () => window.removeEventListener("pageshow", onShow);
  }, [reset]);

  const { data, error, refetch } = preview;

  if (error) {
    const isRefused = error instanceof ApiError && error.status === 409;
    return (
      <EmptyState
        title={isRefused ? error.message : "We couldn’t load your order"}
        description={isRefused ? undefined : error.message}
        action={
          isRefused ? (
            <ButtonLink href={productId ? "/products" : "/cart"}>
              {productId ? "Explore products" : "Go to your cart"}
            </ButtonLink>
          ) : (
            <Button onPress={() => refetch()}>Try again</Button>
          )
        }
      />
    );
  }

  if (!data) return <Skeleton className={`h-80 ${cardCornerClass}`} />;

  if (data.items.length === 0) {
    return (
      <EmptyState
        title="Your cart is empty"
        description="Add a product first, then check out."
        action={<ButtonLink href="/products">Explore products</ButtonLink>}
      />
    );
  }

  return (
    <SummaryLayout
      totals={data}
      items={data.items.map((item) => (
        <OrderItemRow key={item.productId} item={item} price={item.price} />
      ))}
    >
      <FormMessage message={pay.error?.message} />
      <Button
        size="lg"
        fullWidth
        className="h-12 md:h-12"
        isPending={pay.isPending || pay.isSuccess}
        onPress={() => pay.mutate(data)}
      >
        {pay.isPending || pay.isSuccess
          ? "Opening payment page…"
          : `Pay ${formatPrice(data.total)}`}
      </Button>
      <p className="text-sm text-pretty text-muted">
        You’ll pay by card on Stripe’s secure page. We never see your card
        number.
      </p>
    </SummaryLayout>
  );
}
