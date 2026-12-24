import Link from "next/link";
import type { ReviewSummary } from "@/types/review";
import { RatingStars } from "./RatingStars";

/** Each note's paper and how it was stuck on. */
const papers = [
  "bg-sunshine -rotate-2",
  "bg-coral rotate-[1.5deg]",
  "bg-sky -rotate-1",
  "bg-mint rotate-2",
];

const FOLD = "2.75rem";
/** Cuts off the bottom right corner, where the note is folded. */
const paperShape = `polygon(0 0, 100% 0, 100% calc(100% - ${FOLD}), calc(100% - ${FOLD}) 100%, 0 100%)`;

/** Longer reviews get smaller text, so they still fit on a note. */
const MAX_LARGE_COMMENT = 60;

type ReviewNoteProps = {
  review: ReviewSummary;
  /** Its place in the list, which picks the paper. */
  index: number;
};

/** A review on a sticky note. It straightens when pointed at. */
export function ReviewNote({ review, index }: ReviewNoteProps) {
  const { rating, comment, reviewerName, product } = review;

  return (
    <figure
      style={{ clipPath: paperShape }}
      className={`relative flex aspect-5/4 flex-col rounded-md p-6 text-ink transition-[rotate] duration-200 ease-out focus-within:rotate-0 hover:rotate-0 motion-reduce:transition-none sm:aspect-square ${papers[index % papers.length]}`}
    >
      <RatingStars rating={rating} look="ink" />
      <blockquote
        className={`mt-4 wrap-anywhere ${
          comment.length <= MAX_LARGE_COMMENT
            ? "text-2xl leading-snug font-bold tracking-[-0.02em] text-balance"
            : "line-clamp-8 leading-relaxed text-pretty"
        }`}
      >
        <p>{comment}</p>
      </blockquote>
      <figcaption className="mt-auto pt-5 pr-8 text-sm">
        <span className="font-bold wrap-anywhere">{reviewerName}</span>
        <span className="block text-pretty">
          bought{" "}
          <Link
            href={`/products/${product.id}`}
            className="rounded-sm underline decoration-ink/40 underline-offset-4 transition-colors hover:decoration-ink focus-visible:outline-2 focus-visible:outline-ink"
          >
            {product.name}
          </Link>
        </span>
      </figcaption>
      <span
        aria-hidden
        style={{ width: FOLD, height: FOLD }}
        className="absolute right-0 bottom-0 rounded-tl-lg bg-ink/25"
      />
    </figure>
  );
}
