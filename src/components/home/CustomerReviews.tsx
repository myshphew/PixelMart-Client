import { Skeleton } from "@heroui/react";
import { Suspense } from "react";
import { ReviewCard } from "@/components/reviews/ReviewCard";
import { Container } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getLatestReviews } from "@/lib/reviews";

const gridClass = "grid gap-5 md:grid-cols-2 lg:gap-6";

export function CustomerReviews() {
  return (
    <section aria-labelledby="reviews-heading" className="pb-20 sm:pb-28 lg:pb-36">
      <Container>
        <SectionHeading
          id="reviews-heading"
          title="What buyers say"
          description="Only people who bought a product can review it."
        />
        <div className="mt-8 sm:mt-10">
          <Suspense fallback={<ReviewsSkeleton />}>
            <Reviews />
          </Suspense>
        </div>
      </Container>
    </section>
  );
}

async function Reviews() {
  const reviews = await getLatestReviews().catch(() => null);

  if (!reviews) {
    return (
      <EmptyState
        title="We couldn’t load this."
        description="This is usually temporary. Please try again soon."
      />
    );
  }

  if (reviews.length === 0) {
    return (
      <EmptyState
        title="No reviews yet."
        description="Reviews from buyers will appear here."
      />
    );
  }

  return (
    <Reveal>
      <ul className={gridClass}>
        {reviews.map((review) => (
          <li key={review.id}>
            <ReviewCard review={review} />
          </li>
        ))}
      </ul>
    </Reveal>
  );
}

function ReviewsSkeleton() {
  return (
    <div role="status">
      <span className="sr-only">Loading reviews</span>
      <div aria-hidden className={gridClass}>
        {[1, 2, 3, 4].map((key) => (
          <Skeleton key={key} className="h-56 rounded-xl" />
        ))}
      </div>
    </div>
  );
}
