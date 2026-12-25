"use client";

import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import type { ProductToReview } from "@/types/review";

/** Products this buyer paid for and hasn't reviewed. */
export const useProductsToReview = () =>
  useQuery({
    queryKey: ["buyer", "reviews", "eligible"],
    queryFn: () => api<ProductToReview[]>("/reviews/eligible"),
  });
