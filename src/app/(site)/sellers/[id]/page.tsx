import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import {
  ProductGrid,
  ProductGridSkeleton,
} from "@/components/products/ProductGrid";
import {
  SellerHeader,
  SellerHeaderSkeleton,
} from "@/components/sellers/SellerHeader";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";
import { Pagination } from "@/components/ui/Pagination";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getSellerProducts } from "@/lib/products";
import { getSeller } from "@/lib/sellers";
import type { SellerProfile } from "@/types/seller";

type Props = PageProps<"/sellers/[id]">;

const PRODUCTS_ID = "products";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const seller = await getSeller((await params).id);
  if (!seller) return { title: "Seller not found" };
  return {
    title: seller.name,
    description: `Browse digital products by ${seller.name} on PixelMart.`,
  };
}

export default function SellerPage(props: Props) {
  return (
    <Container className="py-10 sm:py-14">
      <Suspense
        fallback={
          <>
            <SellerHeaderSkeleton />
            <div className="mt-24">
              <ProductGridSkeleton count={3} />
            </div>
          </>
        }
      >
        <Seller {...props} />
      </Suspense>
    </Container>
  );
}

async function Seller({ params, searchParams }: Props) {
  const seller = await getSeller((await params).id);
  if (!seller) notFound();

  return (
    <>
      <SellerHeader seller={seller} />
      <section
        id={PRODUCTS_ID}
        aria-labelledby="products-heading"
        className="mt-12 scroll-mt-24 sm:mt-16"
      >
        <SectionHeading id="products-heading" title="Products" />
        <div className="mt-8">
          <Suspense fallback={<ProductGridSkeleton count={3} />}>
            <Products seller={seller} searchParams={searchParams} />
          </Suspense>
        </div>
      </section>
    </>
  );
}

async function Products({
  seller,
  searchParams,
}: { seller: SellerProfile } & Pick<Props, "searchParams">) {
  const requestedPage = Math.floor(Number((await searchParams).page));
  const { items, total, page, totalPages } = await getSellerProducts(
    seller.id,
    requestedPage >= 1 ? requestedPage : 1,
  );

  if (total === 0) {
    return (
      <EmptyState
        title="Nothing here yet"
        description="This seller hasn’t published any products."
        action={<ButtonLink href="/products">Explore products</ButtonLink>}
      />
    );
  }

  return (
    <>
      <ProductGrid products={items} />
      <Pagination
        pathname={`/sellers/${seller.id}`}
        page={page}
        totalPages={totalPages}
        scrollTargetId={PRODUCTS_ID}
      />
    </>
  );
}
