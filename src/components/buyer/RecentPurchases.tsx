import Link from "next/link";
import { StatusChip } from "@/components/dashboard/StatusChip";
import { cardClass } from "@/components/dashboard/styles";
import { RowPicture } from "@/components/products/RowPicture";
import { formatLocalDate, formatPrice } from "@/lib/format";
import type { OrderRow } from "@/types/order";

type RecentPurchasesProps = {
  orders: OrderRow[];
  /** Each one links to `${basePath}/<id>`. */
  basePath: string;
};

export function RecentPurchases({ orders, basePath }: RecentPurchasesProps) {
  return (
    <section aria-labelledby="recent-purchases" className={cardClass}>
      <div className="flex items-baseline justify-between gap-4">
        <h2 id="recent-purchases" className="font-semibold">
          Recent purchases
        </h2>
        <Link
          href={basePath}
          className="-my-2 rounded-sm py-2 text-sm font-semibold underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-focus"
        >
          View all<span className="sr-only"> purchases</span>
        </Link>
      </div>
      <ul className="mt-2 divide-y divide-border">
        {orders.map((order) => (
          <li key={order.id} className="flex items-center gap-4 py-3 last:pb-0">
            <RowPicture src={order.thumbnail} />
            <div className="min-w-0 flex-1 text-sm">
              <Link
                href={`${basePath}/${order.id}`}
                className="font-semibold underline-offset-4 wrap-anywhere hover:underline"
              >
                {order.productNames[0]}
                {order.productNames.length > 1 &&
                  ` and ${order.productNames.length - 1} more`}
              </Link>
              <p className="text-muted">
                {formatLocalDate(order.createdAt)}, {formatPrice(order.total)}
              </p>
            </div>
            <StatusChip status={order.paymentStatus} />
          </li>
        ))}
      </ul>
    </section>
  );
}
