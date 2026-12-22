"use client";

import { Button } from "@heroui/react";
import { useQuery } from "@tanstack/react-query";
import { Heart } from "lucide-react";
import Link from "next/link";
import { DownloadButton } from "@/components/orders/DownloadButton";
import { ReviewButton } from "@/components/reviews/ReviewButton";
import { useWishlist } from "@/hooks/useWishlist";
import { api } from "@/lib/api";
import { formatOrderId } from "@/lib/format";
import type { BuyerState } from "@/types/buyer";

const wide = { size: "lg", fullWidth: true, className: "h-12 md:h-12" } as const;

type BuyerButtonsProps = { product: { id: string; name: string } };

/** What a signed-in buyer can do with a product. */
export function BuyerButtons({ product }: BuyerButtonsProps) {
  const { data: state } = useQuery({
    queryKey: ["buyer", "product", product.id],
    queryFn: () => api<BuyerState>(`/products/${product.id}/buyer-state`),
  });
  const wishlist = useWishlist();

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
    <Button
      {...wide}
      variant="outline"
      isDisabled={!state}
      isPending={wishlist.isPending}
      onPress={() =>
        wishlist.mutate({ productId: product.id, isSaved: !isSaved })
      }
    >
      <Heart aria-hidden className={isSaved ? "fill-current" : ""} />
      {isSaved ? "Remove from wishlist" : "Add to wishlist"}
    </Button>
  );
}
