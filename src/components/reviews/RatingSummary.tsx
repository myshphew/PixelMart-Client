import type { ProductReviewPage } from "@/types/review";
import { RatingStars } from "./RatingStars";

const stars = [5, 4, 3, 2, 1] as const;

type RatingSummaryProps = Pick<
  ProductReviewPage,
  "average" | "total" | "ratingCounts"
>;

export function RatingSummary({
  average,
  total,
  ratingCounts,
}: RatingSummaryProps) {
  return (
    <div>
      <div className="flex items-center gap-4">
        <p className="text-5xl font-bold tracking-[-0.03em] tabular-nums">
          {average.toFixed(1)}
        </p>
        <div>
          <RatingStars rating={Math.round(average)} />
          <p className="mt-1 text-sm text-muted">
            {total} {total === 1 ? "review" : "reviews"}
          </p>
        </div>
      </div>
      <ul className="mt-6 space-y-2 text-sm tabular-nums">
        {stars.map((value) => (
          <li key={value} className="flex items-center gap-3">
            <span className="w-12 text-muted">
              {value} {value === 1 ? "star" : "stars"}
            </span>
            <span
              aria-hidden
              className="h-2 flex-1 overflow-hidden rounded-xs bg-default"
            >
              <span
                className="block h-full bg-sunshine"
                style={{ width: `${(ratingCounts[value] / total) * 100}%` }}
              />
            </span>
            <span className="w-6 text-right">{ratingCounts[value]}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
