"use client";

import { Button } from "@heroui/react";
import { useQuery } from "@tanstack/react-query";
import { Heart } from "lucide-react";
import { useWishlist } from "@/hooks/useWishlist";
import { api } from "@/lib/api";
import type { BuyerState } from "@/types/buyer";

/** What a signed-in buyer can do with a product. */
export function BuyerButtons({ productId }: { productId: string }) {
  const { data: state } = useQuery({
    queryKey: ["buyer", "product", productId],
    queryFn: () => api<BuyerState>(`/products/${productId}/buyer-state`),
  });
  const wishlist = useWishlist();
  const isSaved = state?.isInWishlist ?? false;

  return (
    <Button
      size="lg"
      variant="outline"
      fullWidth
      isDisabled={!state}
      isPending={wishlist.isPending}
      onPress={() => wishlist.mutate({ productId, isSaved: !isSaved })}
      className="h-12 md:h-12"
    >
      <Heart aria-hidden className={isSaved ? "fill-current" : ""} />
      {isSaved ? "Remove from wishlist" : "Add to wishlist"}
    </Button>
  );
}
