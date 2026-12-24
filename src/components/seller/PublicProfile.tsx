"use client";

import { Button } from "@heroui/react";
import { useQuery } from "@tanstack/react-query";
import {
  ProductGrid,
  ProductGridSkeleton,
} from "@/components/products/ProductGrid";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { EmptyState } from "@/components/ui/EmptyState";
import { useProfile } from "@/hooks/useProfile";
import { api } from "@/lib/api";
import type { ProductPage } from "@/types/product";

const PRODUCT_COUNT = 6;

/** The approved products, as buyers see them. The photo and name are above. */
export function PublicProfile() {
  // The form above it shows when this can't load.
  const { data: profile } = useProfile();
  if (!profile) return null;

  return (
    <section aria-labelledby="public-profile" className="mt-14 max-w-260 2xl:max-w-none">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h2 id="public-profile" className="text-xl font-bold">
          What buyers see
        </h2>
        <ButtonLink href={`/sellers/${profile.id}`} variant="outline">
          View public page
        </ButtonLink>
      </div>
      <Preview sellerId={profile.id} />
    </section>
  );
}

function Preview({ sellerId }: { sellerId: string }) {
  const { data, error, refetch } = useQuery({
    queryKey: ["seller", "public-profile", sellerId],
    queryFn: () =>
      api<ProductPage>(`/products?seller=${sellerId}&limit=${PRODUCT_COUNT}`),
  });

  if (!data) {
    if (error) {
      return (
        <EmptyState
          title="We couldn’t load your products"
          description={error.message}
          action={<Button onPress={() => refetch()}>Try again</Button>}
        />
      );
    }
    return <ProductGridSkeleton count={3} layout="sidebar" />;
  }

  if (data.items.length === 0) {
    return (
      <EmptyState
        title="No approved products yet"
        description="Products show up here once PixelMart approves them."
        action={
          <ButtonLink href="/dashboard/seller/products">
            See your products
          </ButtonLink>
        }
      />
    );
  }

  return <ProductGrid products={data.items} layout="sidebar" />;
}
