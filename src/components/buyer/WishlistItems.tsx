"use client";

import { Button } from "@heroui/react";
import { useQuery } from "@tanstack/react-query";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductGridSkeleton } from "@/components/products/ProductGrid";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { EmptyState } from "@/components/ui/EmptyState";
import { useCartChange } from "@/hooks/useCart";
import { useWishlist } from "@/hooks/useWishlist";
import { api } from "@/lib/api";
import type { ProductSummary } from "@/types/product";

export function WishlistItems() {
  const { data, error, refetch } = useQuery({
    queryKey: ["buyer", "wishlist"],
    queryFn: () => api<ProductSummary[]>("/wishlist"),
  });
  const wishlist = useWishlist();
  const cartChange = useCartChange();

  if (!data) {
    if (!error) return <ProductGridSkeleton count={3} />;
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
    <ul className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:gap-x-8 lg:gap-y-14 xl:grid-cols-3">
      {data.map((product) => (
        <li key={product.id} className="flex flex-col gap-3">
          <div className="flex-1">
            <ProductCard product={product} />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Button
              fullWidth
              aria-label={`Add ${product.name} to your cart`}
              isDisabled={cartChange.isPending}
              onPress={() =>
                cartChange.mutate({ productId: product.id, isInCart: true })
              }
            >
              Add to cart
            </Button>
            <Button
              variant="outline"
              fullWidth
              aria-label={`Remove ${product.name} from your wishlist`}
              isDisabled={wishlist.isPending}
              onPress={() =>
                wishlist.mutate({ productId: product.id, isSaved: false })
              }
            >
              Remove
            </Button>
          </div>
        </li>
      ))}
    </ul>
  );
}
