import { Archive, Check, Clock, X } from "lucide-react";
import Link from "next/link";
import { cardClass } from "@/components/dashboard/styles";
import type { SellerStatsData } from "@/types/seller";

type ProductStatusBarProps = Pick<
  SellerStatsData,
  "products" | "approvedProducts" | "pendingProducts" | "rejectedProducts"
> & { href: string };

/** All of a seller's products, split by status. */
export function ProductStatusBar({
  products,
  approvedProducts,
  pendingProducts,
  rejectedProducts,
  href,
}: ProductStatusBarProps) {
  const archived =
    products - approvedProducts - pendingProducts - rejectedProducts;
  // Each status has an icon, as red and green look alike to some people.
  const parts = [
    {
      label: "Pending",
      count: pendingProducts,
      Icon: Clock,
      color: "bg-warning text-warning-foreground",
    },
    {
      label: "Approved",
      count: approvedProducts,
      Icon: Check,
      color: "bg-success text-success-foreground",
    },
    {
      label: "Rejected",
      count: rejectedProducts,
      Icon: X,
      color: "bg-danger text-danger-foreground",
    },
    ...(archived > 0
      ? [
          {
            label: "Archived",
            count: archived,
            Icon: Archive,
            color: "bg-muted text-surface",
          },
        ]
      : []),
  ];

  return (
    <section
      aria-labelledby="product-statuses"
      className={cardClass}
    >
      <div className="flex items-baseline justify-between gap-4">
        <h2 id="product-statuses" className="font-semibold">
          All products:{" "}
          <span className="tabular-nums">
            {products.toLocaleString("en-US")}
          </span>
        </h2>
        <Link
          href={href}
          className="text-sm font-semibold underline-offset-4 hover:underline"
        >
          View all<span className="sr-only"> products</span>
        </Link>
      </div>
      {/* The list below gives the same numbers. */}
      <div aria-hidden className="mt-4 flex h-7 gap-0.5">
        {parts.map(
          ({ label, count, Icon, color }) =>
            count > 0 && (
              <div
                key={label}
                className={`flex min-w-7 basis-0 items-center rounded-[4px] px-1.5 ${color}`}
                style={{ flexGrow: count }}
              >
                <Icon className="size-4 shrink-0" strokeWidth={2.5} />
              </div>
            ),
        )}
      </div>
      <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-2">
        {parts.map(({ label, count, Icon, color }) => (
          <li key={label} className="flex items-center gap-2">
            <span
              aria-hidden
              className={`grid size-5 shrink-0 place-items-center rounded-[4px] ${color}`}
            >
              <Icon className="size-3.5" strokeWidth={2.5} />
            </span>
            <span className="text-sm text-muted">{label}</span>
            <span className="font-semibold tabular-nums">
              {count.toLocaleString("en-US")}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
