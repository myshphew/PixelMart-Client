import Link from "next/link";
import { cardEdgeClass } from "@/components/dashboard/styles";

type ReviewQueueProps = {
  queues: { label: string; count: number; href: string }[];
};

/** What is waiting for an admin's decision. */
export function ReviewQueue({ queues }: ReviewQueueProps) {
  return (
    <ul className={`grid h-full grid-cols-2 divide-x divide-border overflow-hidden ${cardEdgeClass}`}>
      {queues.map(({ label, count, href }) => (
        <li key={label}>
          <Link
            href={href}
            className="flex h-full flex-col p-5 sm:p-6 transition-colors hover:bg-surface-secondary focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus"
          >
            <span className="font-semibold text-balance">{label}</span>
            <span
              className={`mt-auto pt-2 text-5xl font-bold tracking-display ${count ? "" : "text-muted"}`}
            >
              {count.toLocaleString("en-US")}
            </span>
            <span className="mt-3 flex items-center gap-2 text-sm text-muted">
              {count > 0 && (
                <span
                  aria-hidden
                  className="size-2 shrink-0 rounded-[1px] bg-warning"
                />
              )}
              {count ? "Waiting for you" : "Nothing waiting"}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
