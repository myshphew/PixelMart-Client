"use client";

import { toast } from "@heroui/react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import type { Cart } from "@/types/cart";

export function useCart({ enabled = true } = {}) {
  return useQuery({
    queryKey: ["buyer", "cart"],
    queryFn: () => api<Cart>("/cart"),
    enabled,
  });
}

/** Adds a product to the cart or takes it out. */
export function useCartChange() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      productId,
      isInCart,
    }: {
      productId: string;
      isInCart: boolean;
    }) =>
      isInCart
        ? api("/cart", { method: "POST", body: { productId } })
        : api(`/cart/${productId}`, { method: "DELETE" }),
    onSuccess: (_data, { isInCart }) => {
      toast.success(isInCart ? "Added to your cart" : "Removed from your cart");
      return queryClient.invalidateQueries({ queryKey: ["buyer"] });
    },
    onError: (error) => toast.danger(error.message),
  });
}
