"use client";

import { Button } from "@heroui/react";
import { useQuery } from "@tanstack/react-query";
import { Heart } from "lucide-react";
import Link from "next/link";
import { DownloadButton } from "@/components/orders/DownloadButton";
import { ReviewButton } from "@/components/reviews/ReviewButton";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { useCartChange } from "@/hooks/useCart";
import { useWishlist } from "@/hooks/useWishlist";
import { api } from "@/lib/api";
import { formatOrderId } from "@/lib/format";
import type { BuyerState } from "@/types/buyer";
import { DownloadNote } from "./DownloadNote";

const wide = { size: "lg", fullWidth: true, className: "h-12 md:h-12" } as const;

type BuyerButtonsProps = { product: { id: string; name: string } };

/** What a signed-in buyer can do with a product. */
export function BuyerButtons({ product }: BuyerButtonsProps) {
  const { data: state } = useQuery({
    queryKey: ["buyer", "product", product.id],
    queryFn: () => api<BuyerState>(`/products/${product.id}/buyer-state`),
  });
  const wishlist = useWishlist();
  const cartChange = useCartChange();

  if (state?.orderId) {
    return (
      <div className="grid gap-3">
        <p className="rounded-xl bg-default px-4 py-3 text-sm">
          <strong>Purchased.</strong>{" "}
          <Link
            href={`/dashboard/buyer/purchases/${state.orderId}`}
            className="underline underline-offset-4"
          >
            See order {formatOrderId(state.orderId)}
          </Link>
        </p>
        <DownloadButton
          {...wide}
          orderId={state.orderId}
          productId={product.id}
          productName={product.name}
        />
        <ReviewButton {...wide} product={product} review={state.review} />
      </div>
    );
  }

  const isSaved = state?.isInWishlist ?? false;

  return (
    <div className="grid gap-3">
      <ButtonLink {...wide} href={`/checkout?product=${product.id}`}>
        Buy now
      </ButtonLink>
      {state?.isInCart ? (
        <ButtonLink {...wide} href="/cart" variant="outline">
          In your cart, view it
        </ButtonLink>
      ) : (
        <Button
          {...wide}
          variant="outline"
          isDisabled={!state}
          isPending={cartChange.isPending}
          onPress={() =>
            cartChange.mutate({ productId: product.id, isInCart: true })
          }
        >
          Add to cart
        </Button>
      )}
      <Button
        {...wide}
        variant="ghost"
        isDisabled={!state}
        isPending={wishlist.isPending}
        onPress={() =>
          wishlist.mutate({ productId: product.id, isSaved: !isSaved })
        }
      >
        <Heart aria-hidden className={isSaved ? "fill-current" : ""} />
        {isSaved ? "Remove from wishlist" : "Add to wishlist"}
      </Button>
      <DownloadNote />
    </div>
  );
}
