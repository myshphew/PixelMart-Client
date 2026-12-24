import { Check } from "lucide-react";
import Link from "next/link";

type FilterLinksProps<T> = {
  title: string;
  options: { label: string; value: T | undefined }[];
  selected: T | undefined;
  getHref: (value: T | undefined) => string;
  /** Small wrapping buttons instead of a list. */
  isCompact?: boolean;
};

/** Single-choice filter. Plain links, so every state has its own URL. */
export function FilterLinks<T extends string | number>({
  title,
  options,
  selected,
  getHref,
  isCompact = false,
}: FilterLinksProps<T>) {
  const listClass = isCompact ? "flex flex-wrap gap-1.5" : "-mx-3 space-y-0.5";
  const linkClass = isCompact
    ? "block border border-border px-2.5 py-1.5 aria-[current]:border-accent aria-[current]:bg-accent aria-[current]:font-semibold aria-[current]:text-accent-foreground"
    : "flex items-center justify-between px-3 py-2 hover:bg-default aria-[current]:bg-accent-soft aria-[current]:font-semibold aria-[current]:text-accent-soft-foreground";

  return (
    <nav aria-label={title} className="py-5 first:pt-0">
      <h3 className="mb-3 text-sm font-semibold">{title}</h3>
      <ul className={listClass}>
        {options.map(({ label, value }) => {
          const isSelected = value === selected;
          return (
            <li key={label}>
              <Link
                href={getHref(value)}
                scroll={false}
                aria-current={isSelected ? "true" : undefined}
                className={`rounded-lg text-sm text-muted transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-focus ${linkClass}`}
              >
                {label}
                {isSelected && !isCompact && (
                  <Check aria-hidden className="size-4 shrink-0" />
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
