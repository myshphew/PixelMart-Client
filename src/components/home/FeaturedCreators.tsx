import { Suspense } from "react";
import { SellerGrid, SellerGridSkeleton } from "@/components/sellers/SellerGrid";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getFeaturedSellers } from "@/lib/sellers";

export function FeaturedCreators() {
  return (
    <section aria-labelledby="creators-heading" className="pb-20 sm:pb-28 lg:pb-36">
      <Container>
        <SectionHeading
          id="creators-heading"
          title="Featured creators"
          description="Meet the independent people behind the products."
        />
        <div className="mt-8 sm:mt-10">
          <Suspense fallback={<SellerGridSkeleton count={6} />}>
            <Creators />
          </Suspense>
        </div>
      </Container>
    </section>
  );
}

async function Creators() {
  const sellers = await getFeaturedSellers().catch(() => null);

  if (!sellers) {
    return (
      <EmptyState
        title="We couldn’t load this."
        description="This is usually temporary. Please try again soon."
      />
    );
  }

  if (sellers.length === 0) {
    return (
      <EmptyState
        title="Your work deserves to be discovered."
        description="There are no featured creators yet. You could be the first."
        action={<ButtonLink href="/become-a-seller">Start selling</ButtonLink>}
      />
    );
  }

  return (
    <Reveal>
      <SellerGrid sellers={sellers} />
    </Reveal>
  );
}
