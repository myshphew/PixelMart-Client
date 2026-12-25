import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import {
  ProductGrid,
  ProductGridSkeleton,
} from "@/components/products/ProductGrid";
import {
  SellerPanel,
  SellerPanelSkeleton,
} from "@/components/sellers/SellerPanel";
import {
  SellerReviews,
  SellerReviewsSkeleton,
} from "@/components/sellers/SellerReviews";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";
import { Pagination } from "@/components/ui/Pagination";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getSellerCatalogue, getSellerProducts } from "@/lib/products";
import { getSeller } from "@/lib/sellers";
import type { SellerProfile } from "@/types/seller";

type Props = PageProps<"/sellers/[id]">;

const PRODUCTS_ID = "products";

const layoutClass =
  "grid items-start gap-14 sm:gap-20 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-10 xl:grid-cols-[20rem_minmax(0,1fr)] xl:gap-16";
/** Stays in view while the products scroll, on screens tall enough for all of it. */
const stickyClass = "lg:[@media(min-height:52rem)]:sticky lg:top-28";
/** A longer bio could make the panel taller than the screen. */
const MAX_STICKY_BIO = 100;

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
    <Container className="pt-10 pb-20 sm:pt-14 sm:pb-28 lg:pb-36">
      <Suspense
        fallback={
          <div className={layoutClass}>
            <SellerPanelSkeleton />
            <div className="lg:pt-20">
              <ProductGridSkeleton count={4} layout="half" />
            </div>
          </div>
        }
      >
        <Seller {...props} />
      </Suspense>
    </Container>
  );
}

async function Seller({ params, searchParams }: Props) {
  const { id } = await params;
  const [seller, catalogue] = await Promise.all([
    getSeller(id),
    // The page works without the details this adds.
    getSellerCatalogue(id).catch(() => []),
  ]);
  if (!seller) notFound();

  return (
    <div className={layoutClass}>
      <div className={seller.bio.length <= MAX_STICKY_BIO ? stickyClass : ""}>
        <SellerPanel seller={seller} catalogue={catalogue} />
      </div>
      <div className="min-w-0">
        <section
          id={PRODUCTS_ID}
          aria-labelledby="products-heading"
          className="scroll-mt-28"
        >
          <SectionHeading id="products-heading" title="Products" />
          <div className="mt-8 sm:mt-10">
            <Suspense fallback={<ProductGridSkeleton count={4} layout="half" />}>
              <Products seller={seller} searchParams={searchParams} />
            </Suspense>
          </div>
        </section>
        {catalogue.some(({ ratingCount }) => ratingCount > 0) && (
          <section
            aria-labelledby="reviews-heading"
            className="mt-20 sm:mt-28 lg:mt-36"
          >
            <SectionHeading
              id="reviews-heading"
              title="What buyers say"
              description={`Reviews of products by ${seller.name}.`}
            />
            <div className="mt-8 sm:mt-10">
              <Suspense fallback={<SellerReviewsSkeleton />}>
                <SellerReviews products={catalogue} />
              </Suspense>
            </div>
          </section>
        )}
      </div>
    </div>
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
      <ProductGrid products={items} layout="half" />
      <Pagination
        pathname={`/sellers/${seller.id}`}
        page={page}
        totalPages={totalPages}
        scrollTargetId={PRODUCTS_ID}
      />
    </>
  );
}
