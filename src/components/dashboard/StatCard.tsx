import Link from "next/link";

type StatCardProps = {
  label: string;
  /** Text for values that are already formatted, such as money. */
  value: number | string;
  /** Makes the whole card a link. */
  href?: string;
};

const cardClass = "block rounded-xl border border-border bg-surface p-5";

export function StatCard({ label, value, href }: StatCardProps) {
  const content = (
    <>
      <span className="text-sm text-muted">{label}</span>
      <span className="mt-2 block text-3xl font-bold wrap-anywhere">
        {typeof value === "number" ? value.toLocaleString("en-US") : value}
      </span>
    </>
  );
  if (!href) return <div className={cardClass}>{content}</div>;
  return (
    <Link
      href={href}
      className={`${cardClass} transition-colors hover:border-foreground/40 focus-visible:outline-2 focus-visible:outline-focus`}
    >
      {content}
    </Link>
  );
}
