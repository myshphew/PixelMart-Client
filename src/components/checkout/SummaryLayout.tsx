import type { ReactNode } from "react";
import { OrderTotals } from "@/components/orders/OrderTotals";
import type { OrderTotals as Totals } from "@/types/order";

type SummaryLayoutProps = {
  /** The products, as list items. */
  items: ReactNode;
  totals: Totals;
  /** Shown under the total. */
  children: ReactNode;
};

/** Products on the left, what they cost on the right. */
export function SummaryLayout({ items, totals, children }: SummaryLayoutProps) {
  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1fr_22rem] lg:gap-8">
      <section
        aria-label="Products"
        className="rounded-xl border border-border bg-surface px-5 sm:px-6"
      >
        <ul className="divide-y divide-border">{items}</ul>
      </section>
      <section
        aria-label="Summary"
        className="space-y-5 rounded-xl border border-border bg-surface p-5 sm:p-6 lg:sticky lg:top-28"
      >
        <OrderTotals {...totals} />
        {children}
      </section>
    </div>
  );
}
