"use client";

import { Button, Skeleton } from "@heroui/react";
import { use } from "react";
import { browser } from "react-dom";
import { cardCornerClass } from "@/components/dashboard/styles";
import { OrderItemRow } from "@/components/orders/OrderItemRow";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { EmptyState } from "@/components/ui/EmptyState";
import { useCart, useCartChange } from "@/hooks/useCart";
import { SummaryLayout } from "./SummaryLayout";

/** Use inside Suspense. */
export function CartView() {
  // The navbar may load the cart before this first renders, so what the server
  // sent would no longer match.
  use(browser("The navbar loads the cart too."));

  const { data: cart, error, refetch } = useCart();
  const change = useCartChange();

  if (!cart) {
    if (!error) return <Skeleton className={`h-80 ${cardCornerClass}`} />;
    return (
      <EmptyState
        title="We couldn’t load your cart"
        description={error.message}
        action={<Button onPress={() => refetch()}>Try again</Button>}
      />
    );
  }

  if (cart.items.length === 0) {
    return (
      <EmptyState
        title="Your cart is empty"
        description="Products you add will wait for you here."
        action={<ButtonLink href="/products">Explore products</ButtonLink>}
      />
    );
  }

  return (
    <SummaryLayout
      totals={cart}
      items={cart.items.map((product) => (
        <OrderItemRow
          key={product.id}
          item={product}
          price={product.finalPrice}
          href={`/products/${product.id}`}
          actions={
            <Button
              variant="outline"
              size="sm"
              aria-label={`Remove ${product.name} from your cart`}
              isDisabled={change.isPending}
              onPress={() =>
                change.mutate({ productId: product.id, isInCart: false })
              }
            >
              Remove
            </Button>
          }
        />
      ))}
    >
      <ButtonLink href="/checkout" size="lg" fullWidth className="h-12 md:h-12">
        Checkout
      </ButtonLink>
    </SummaryLayout>
  );
}
