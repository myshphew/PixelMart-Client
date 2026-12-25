"use client";

import { Button, Skeleton } from "@heroui/react";
import { useQuery } from "@tanstack/react-query";
import type { ReactNode } from "react";
import { cardCornerClass } from "@/components/dashboard/styles";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { EmptyState } from "@/components/ui/EmptyState";
import { api, ApiError } from "@/lib/api";
import type { SellerProduct } from "@/types/product";

type SellerProductLoaderProps = {
  productId: string;
  children: (product: SellerProduct) => ReactNode;
};

/** Loads one of the seller's products, or says why it can't. */
export function SellerProductLoader({
  productId,
  children,
}: SellerProductLoaderProps) {
  const { data, error, refetch } = useQuery({
    queryKey: ["seller", "product", productId],
    queryFn: () => api<SellerProduct>(`/products/mine/${productId}`),
    // A wrong ID won't start working.
    retry: (count, error) =>
      count < 2 && !(error instanceof ApiError && error.status < 500),
  });

  if (data) return children(data);
  if (!error) return <Skeleton className={`h-96 ${cardCornerClass}`} />;

  const isMissing =
    error instanceof ApiError && [400, 404].includes(error.status);
  return isMissing ? (
    <EmptyState
      title="We couldn’t find this product"
      description="Check the link, or open it from your products."
      action={
        <ButtonLink href="/dashboard/seller/products">My products</ButtonLink>
      }
    />
  ) : (
    <EmptyState
      title="We couldn’t load this product"
      description={error.message}
      action={<Button onPress={() => refetch()}>Try again</Button>}
    />
  );
}
