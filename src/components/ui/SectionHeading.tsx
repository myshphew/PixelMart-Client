import type { ReactNode } from "react";

type SectionHeadingProps = {
  id: string;
  title: string;
  description?: string;
  action?: ReactNode;
};

/** The title row for every page section. */
export function SectionHeading({
  id,
  title,
  description,
  action,
}: SectionHeadingProps) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
      <div>
        <h2
          id={id}
          className="text-3xl font-bold tracking-[-0.025em] text-balance sm:text-4xl"
        >
          {title}
        </h2>
        {description && (
          <p className="mt-2 text-pretty text-muted sm:text-lg">{description}</p>
        )}
      </div>
      {action}
    </div>
  );
}
