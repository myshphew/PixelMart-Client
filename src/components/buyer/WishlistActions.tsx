"use client";

import { Button } from "@heroui/react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { useCartChange } from "@/hooks/useCart";
import { useWishlist } from "@/hooks/useWishlist";

type WishlistActionsProps = {
  product: { id: string; name: string };
  isInCart: boolean;
};

/** Each product has its own, so pressing one leaves the others alone. */
export function WishlistActions({ product, isInCart }: WishlistActionsProps) {
  const wishlist = useWishlist();
  const cartChange = useCartChange();

  return (
    <div className="grid grid-cols-[1fr_auto] gap-2">
      {isInCart ? (
        <ButtonLink
          href="/cart"
          variant="secondary"
          fullWidth
          aria-label={`In your cart: ${product.name}. View your cart`}
        >
          In your cart
        </ButtonLink>
      ) : (
        <Button
          fullWidth
          aria-label={`Add to cart: ${product.name}`}
          isPending={cartChange.isPending}
          onPress={() =>
            cartChange.mutate({ productId: product.id, isInCart: true })
          }
        >
          Add to cart
        </Button>
      )}
      <Button
        variant="outline"
        aria-label={`Remove ${product.name} from your wishlist`}
        isPending={wishlist.isPending}
        onPress={() =>
          wishlist.mutate({ productId: product.id, isSaved: false })
        }
      >
        Remove
      </Button>
    </div>
  );
}
