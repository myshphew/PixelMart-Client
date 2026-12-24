import Link from "next/link";
import { StatusChip } from "@/components/dashboard/StatusChip";
import { cardClass } from "@/components/dashboard/styles";
import { formatLocalDate, formatPrice } from "@/lib/format";
import type { OrderRow } from "@/types/order";

type RecentPurchasesProps = {
  orders: OrderRow[];
  /** Each one links to `${basePath}/<id>`. */
  basePath: string;
};

export function RecentPurchases({ orders, basePath }: RecentPurchasesProps) {
  return (
    <section
      aria-labelledby="recent-purchases"
      className={cardClass}
    >
      <div className="flex items-baseline justify-between gap-4">
        <h2 id="recent-purchases" className="font-semibold">
          Recent purchases
        </h2>
        <Link
          href={basePath}
          className="text-sm font-semibold underline-offset-4 hover:underline"
        >
          View all<span className="sr-only"> purchases</span>
        </Link>
      </div>
      <ul className="mt-2 divide-y divide-border">
        {orders.map(({ id, productNames, total, paymentStatus, createdAt }) => (
          <li key={id} className="flex items-center justify-between gap-4 py-3 last:pb-0">
            <div className="min-w-0">
              <Link
                href={`${basePath}/${id}`}
                className="text-sm font-semibold underline-offset-4 wrap-anywhere hover:underline"
              >
                {productNames[0]}
                {productNames.length > 1 &&
                  ` and ${productNames.length - 1} more`}
              </Link>
              <p className="text-sm text-muted">
                {formatLocalDate(createdAt)}, {formatPrice(total)}
              </p>
            </div>
            <StatusChip status={paymentStatus} />
          </li>
        ))}
      </ul>
    </section>
  );
}
