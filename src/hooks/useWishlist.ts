"use client";

import { toast } from "@heroui/react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";

type Change = { productId: string; isSaved: boolean };

/** Adds a product to the wishlist or takes it out. */
export function useWishlist() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ productId, isSaved }: Change) =>
      api(`/wishlist/${productId}`, { method: isSaved ? "PUT" : "DELETE" }),
    onSuccess: (_data, { isSaved }) => {
      toast.success(
        isSaved ? "Saved to your wishlist" : "Removed from your wishlist",
      );
      return queryClient.invalidateQueries({ queryKey: ["buyer"] });
    },
    onError: (error) => toast.danger(error.message),
  });
}
