import { Skeleton } from "@heroui/react";
import { Suspense } from "react";
import { ReviewNote } from "@/components/reviews/ReviewNote";
import { Container } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getLatestReviews } from "@/lib/reviews";

/** Notes hang unevenly: left and right on a phone, high and low in a row. */
const listClass =
  "grid items-start gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-4 lg:gap-7";
const itemClass = "w-[88%] even:ml-auto sm:w-auto sm:even:ml-0 lg:even:mt-10";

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
      <ul className={listClass}>
        {reviews.map((review, index) => (
          <li key={review.id} className={itemClass}>
            <ReviewNote review={review} index={index} />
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
      <div aria-hidden className={listClass}>
        {[1, 2, 3, 4].map((key) => (
          <Skeleton
            key={key}
            className={`aspect-5/4 rounded-md sm:aspect-square ${itemClass}`}
          />
        ))}
      </div>
    </div>
  );
}
