import Link from "next/link";
import { cardClass, cardEdgeClass } from "./styles";

type Stat = {
  label: string;
  /** Text for values that are already formatted, such as money. */
  value: number | string;
  /** Makes the whole figure a link. */
  href?: string;
};

type StatCardProps = Stat & {
  /** One short line under the value. */
  note?: string;
  /** The figure a page opens with. Use it once per page. */
  isLead?: boolean;
};

const formatValue = (value: Stat["value"]) =>
  typeof value === "number" ? value.toLocaleString("en-US") : value;

export function StatCard({ label, value, href, note, isLead }: StatCardProps) {
  const className = `@container flex h-full flex-col ${cardClass}`;
  const content = (
    <>
      <span className={isLead ? "font-semibold" : "text-sm text-muted"}>
        {label}
      </span>
      <span
        // Shrinks in narrow cards, so an amount stays on one line.
        className={`mt-2 block font-bold wrap-anywhere ${isLead ? "text-5xl tracking-display" : "text-[clamp(1rem,17cqw,1.875rem)] leading-[1.2]"}`}
      >
        {formatValue(value)}
      </span>
      {note && (
        <span className="mt-auto pt-3 text-sm text-pretty text-muted">
          {note}
        </span>
      )}
    </>
  );
  if (!href) return <div className={className}>{content}</div>;
  return (
    <Link
      href={href}
      className={`${className} transition-colors hover:border-foreground/40 focus-visible:outline-2 focus-visible:outline-focus`}
    >
      {content}
    </Link>
  );
}

type StatListProps = {
  stats: Stat[];
  /** Side by side from tablets up. Otherwise one per line. */
  isRow?: boolean;
};

/** Supporting figures in one quiet panel. */
export function StatList({ stats, isRow = false }: StatListProps) {
  const itemClass =
    "flex h-full flex-wrap items-center justify-between gap-x-4 px-5 py-3 sm:px-6";

  return (
    <ul
      className={`grid h-full auto-rows-fr divide-y divide-border overflow-hidden ${cardEdgeClass} ${isRow ? "sm:auto-cols-fr sm:grid-flow-col sm:divide-x sm:divide-y-0" : ""}`}
    >
      {stats.map(({ label, value, href }) => {
        const content = (
          <>
            <span className="text-sm text-muted">{label}</span>
            <span className="text-lg font-semibold tabular-nums">
              {formatValue(value)}
            </span>
          </>
        );
        return (
          <li key={label}>
            {href ? (
              <Link
                href={href}
                className={`${itemClass} transition-colors hover:bg-surface-secondary focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus`}
              >
                {content}
              </Link>
            ) : (
              <div className={itemClass}>{content}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
