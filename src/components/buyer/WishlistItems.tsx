"use client";

import { Button, Skeleton } from "@heroui/react";
import { useQuery } from "@tanstack/react-query";
import { cardCornerClass, cardListClass } from "@/components/dashboard/styles";
import { OrderItemRow } from "@/components/orders/OrderItemRow";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { EmptyState } from "@/components/ui/EmptyState";
import { useCart } from "@/hooks/useCart";
import { api } from "@/lib/api";
import type { ProductSummary } from "@/types/product";
import { WishlistActions } from "./WishlistActions";

export function WishlistItems() {
  const { data, error, refetch } = useQuery({
    queryKey: ["buyer", "wishlist"],
    queryFn: () => api<ProductSummary[]>("/wishlist"),
  });
  const { data: cart } = useCart();

  if (!data) {
    if (!error) return <Skeleton className={`h-80 ${cardCornerClass}`} />;
    return (
      <EmptyState
        title="We couldn’t load your wishlist"
        description={error.message}
        action={<Button onPress={() => refetch()}>Try again</Button>}
      />
    );
  }

  if (data.length === 0) {
    return (
      <EmptyState
        title="Your wishlist is empty"
        description="Save products you like and find them here later."
        action={<ButtonLink href="/products">Explore products</ButtonLink>}
      />
    );
  }

  return (
    <ul className={`divide-y divide-border ${cardListClass}`}>
      {data.map((product) => (
        <OrderItemRow
          key={product.id}
          item={product}
          price={product.finalPrice}
          href={`/products/${product.id}`}
          actions={
            <WishlistActions
              product={product}
              isInCart={Boolean(cart?.items.some(({ id }) => id === product.id))}
            />
          }
        />
      ))}
    </ul>
  );
}
