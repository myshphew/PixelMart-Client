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
    ? "block border border-border px-2.5 py-1.5 aria-[current]:border-foreground aria-[current]:bg-foreground aria-[current]:text-background"
    : "flex items-center justify-between px-3 py-2 hover:bg-default aria-[current]:bg-default aria-[current]:font-semibold aria-[current]:text-foreground";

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
                  <span
                    aria-hidden
                    className="size-1.5 rounded-[1px] bg-coral"
                  />
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
