import { Skeleton } from "@heroui/react";
import { connection } from "next/server";
import { getMarketplaceTotals } from "@/lib/marketplace-totals";

const boxClass = "rounded-xl border border-border bg-surface px-6 sm:px-8";
const rowClass = "flex items-baseline justify-between gap-6 py-5";

export async function Totals() {
  // Read when someone visits, so building the site doesn't need the API.
  await connection();
  const totals = await getMarketplaceTotals().catch(() => null);
  // The page still makes sense without the numbers.
  if (!totals) return null;

  const rows = [
    { label: "Products to explore", value: totals.products },
    { label: "Independent creators", value: totals.sellers },
    { label: "Buyers", value: totals.buyers },
  ];

  return (
    <dl
      aria-label="PixelMart today"
      className={`divide-y divide-border ${boxClass}`}
    >
      {rows.map(({ label, value }) => (
        <div key={label} className={rowClass}>
          <dt className="text-muted">{label}</dt>
          <dd className="text-4xl font-bold tracking-[-0.025em]">
            {value.toLocaleString("en-US")}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function TotalsSkeleton() {
  return (
    <div role="status">
      <span className="sr-only">Loading totals</span>
      <div aria-hidden className={`divide-y divide-border ${boxClass}`}>
        {[1, 2, 3].map((row) => (
          <div key={row} className={rowClass}>
            <Skeleton className="h-5 w-36" />
            <Skeleton className="h-10 w-14" />
          </div>
        ))}
      </div>
    </div>
  );
}
