import type { ReactNode } from "react";

type FactProps = { term: string; children: ReactNode };

/** One row of a list of facts. Goes inside a `<dl>`. */
export function Fact({ term, children }: FactProps) {
  return (
    <div className="flex min-h-12 flex-wrap items-center justify-between gap-x-4 py-2.5">
      <dt className="text-muted">{term}</dt>
      <dd className="min-w-0 font-semibold wrap-anywhere tabular-nums">
        {children}
      </dd>
    </div>
  );
}
