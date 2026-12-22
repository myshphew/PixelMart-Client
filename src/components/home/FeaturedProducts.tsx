import { ArrowRight } from "lucide-react";
import { Suspense } from "react";
import { ProductGrid, ProductGridSkeleton } from "@/components/products/ProductGrid";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getFeaturedProducts } from "@/lib/products";

export function FeaturedProducts() {
  return (
    <section aria-labelledby="featured-heading" className="py-16 sm:py-24">
      <Container>
        <SectionHeading
          id="featured-heading"
          title="Featured products"
          description="Find the tools behind your next great idea."
          action={
            <ButtonLink href="/products" variant="outline">
              View all products
              <ArrowRight aria-hidden />
            </ButtonLink>
          }
        />
        <div className="mt-8 sm:mt-10">
          <Suspense fallback={<ProductGridSkeleton count={6} />}>
            <FeaturedGrid />
          </Suspense>
        </div>
      </Container>
    </section>
  );
}

async function FeaturedGrid() {
  const products = await getFeaturedProducts();

  if (products.length === 0) {
    return (
      <EmptyState
        title="Your next useful find is out there."
        description="There are no featured products right now."
        action={<ButtonLink href="/products">Explore products</ButtonLink>}
      />
    );
  }

  return (
    <Reveal>
      <ProductGrid products={products} />
    </Reveal>
  );
}
