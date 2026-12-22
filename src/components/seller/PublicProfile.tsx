"use client";

import { Button } from "@heroui/react";
import { useQuery } from "@tanstack/react-query";
import {
  ProductGrid,
  ProductGridSkeleton,
} from "@/components/products/ProductGrid";
import {
  SellerHeader,
  SellerHeaderSkeleton,
} from "@/components/sellers/SellerHeader";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { EmptyState } from "@/components/ui/EmptyState";
import { useProfile } from "@/hooks/useProfile";
import { api } from "@/lib/api";
import type { ProductPage } from "@/types/product";
import type { SellerProfile } from "@/types/seller";

const PRODUCT_COUNT = 6;

/** The saved profile and approved products, as buyers see them. */
export function PublicProfile() {
  // The form above it shows when this can't load.
  const { data: profile } = useProfile();
  if (!profile) return null;

  return (
    <section aria-labelledby="public-profile" className="mt-12">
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
    queryFn: async () => {
      const [seller, products] = await Promise.all([
        api<SellerProfile>(`/sellers/${sellerId}`),
        api<ProductPage>(`/products?seller=${sellerId}&limit=${PRODUCT_COUNT}`),
      ]);
      return { seller, products: products.items };
    },
  });

  if (!data) {
    if (error) {
      return (
        <EmptyState
          title="We couldn’t load your public profile"
          description={error.message}
          action={<Button onPress={() => refetch()}>Try again</Button>}
        />
      );
    }
    return (
      <div className="space-y-8">
        <SellerHeaderSkeleton />
        <ProductGridSkeleton count={3} layout="sidebar" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <SellerHeader seller={data.seller} headingLevel="h3" />
      {data.products.length > 0 ? (
        <ProductGrid products={data.products} layout="sidebar" />
      ) : (
        <EmptyState
          title="No approved products yet"
          description="Products show up here once PixelMart approves them."
          action={
            <ButtonLink href="/dashboard/seller/products">
              See your products
            </ButtonLink>
          }
        />
      )}
    </div>
  );
}
