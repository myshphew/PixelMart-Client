import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProductDescription } from "@/components/products/details/ProductDescription";
import { ProductDetailsSkeleton } from "@/components/products/details/ProductDetailsSkeleton";
import { ProductGallery } from "@/components/products/details/ProductGallery";
import { PurchasePanel } from "@/components/products/details/PurchasePanel";
import { ProductSection } from "@/components/products/ProductSection";
import {
  ProductReviews,
  ProductReviewsSkeleton,
} from "@/components/reviews/ProductReviews";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getProduct, getRelatedProducts } from "@/lib/products";
import type { Category } from "@/types/product";

type Props = PageProps<"/products/[id]">;

const REVIEWS_ID = "reviews";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await getProduct((await params).id);
  if (!product) return { title: "Product not found" };
  return { title: product.name, description: product.shortDescription };
}

export default function ProductPage(props: Props) {
  return (
    <Suspense
      fallback={
        <Container className="py-8 sm:py-10">
          <ProductDetailsSkeleton />
        </Container>
      }
    >
      <Product {...props} />
    </Suspense>
  );
}

async function Product({ params, searchParams }: Props) {
  const product = await getProduct((await params).id);
  if (!product) notFound();

  const { category } = product;

  return (
    <>
      <Container className="py-8 sm:py-10">
        <Breadcrumb category={category} />
        <div className="mt-6 grid gap-10 md:grid-cols-[1.2fr_1fr] md:grid-rows-[auto_1fr] md:gap-x-8 lg:grid-cols-[1.5fr_1fr] lg:gap-x-14 lg:gap-y-12">
          <ProductGallery
            // Starts at the first image again when the product changes.
            key={product.id}
            productName={product.name}
            images={[product.thumbnail, ...product.previews]}
          />
          <div className="min-w-0 md:row-span-2">
            <PurchasePanel product={product} />
          </div>
          <ProductDescription
            description={product.description}
            tags={product.tags}
          />
        </div>
      </Container>

      <section
        id={REVIEWS_ID}
        aria-labelledby="reviews-heading"
        className="scroll-mt-20 py-12 sm:py-16"
      >
        <Container>
          <SectionHeading
            id="reviews-heading"
            title="Reviews"
            description="Only people who bought this product can review it."
          />
          <div className="mt-8 sm:mt-10">
            <Suspense fallback={<ProductReviewsSkeleton />}>
              <Reviews productId={product.id} searchParams={searchParams} />
            </Suspense>
          </div>
        </Container>
      </section>

      <ProductSection
        id="related"
        title="You may also like"
        description={`More from ${category.name}.`}
        link={{
          label: "See all",
          href: `/products?category=${category.slug}`,
        }}
        getProducts={() => getRelatedProducts(product)}
        count={3}
        emptyMessage="This is the only product in its category so far."
        className="pt-4 pb-16 sm:pb-24"
      />
    </>
  );
}

async function Reviews({
  productId,
  searchParams,
}: { productId: string } & Pick<Props, "searchParams">) {
  const page = Math.floor(Number((await searchParams)[REVIEWS_ID]));

  return (
    <ProductReviews
      productId={productId}
      page={page >= 1 ? page : 1}
      scrollTargetId={REVIEWS_ID}
    />
  );
}

function Breadcrumb({ category }: { category: Category }) {
  const linkClass =
    "rounded-sm transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus";

  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-2 text-sm text-muted">
        <li>
          <Link href="/products" className={linkClass}>
            Explore products
          </Link>
        </li>
        <li aria-hidden>/</li>
        <li>
          <Link
            href={`/products?category=${category.slug}`}
            className={linkClass}
          >
            {category.name}
          </Link>
        </li>
      </ol>
    </nav>
  );
}
