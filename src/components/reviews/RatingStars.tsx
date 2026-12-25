import { Star } from "lucide-react";

const looks = {
  yellow: {
    full: "fill-sunshine text-sunshine",
    empty: "fill-default text-foreground/50 dark:text-foreground/40",
  },
  /** For coloured backgrounds, which look the same in both themes. */
  ink: { full: "fill-ink text-ink", empty: "fill-transparent text-ink/70" },
};

type RatingStarsProps = { rating: number; look?: keyof typeof looks };

export function RatingStars({ rating, look = "yellow" }: RatingStarsProps) {
  const { full, empty } = looks[look];
  return (
    <span role="img" aria-label={`${rating} out of 5 stars`} className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((value) => (
        <Star
          key={value}
          aria-hidden
          className={`size-5 ${value <= rating ? full : empty}`}
        />
      ))}
    </span>
  );
}
