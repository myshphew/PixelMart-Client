import { Skeleton } from "@heroui/react";
import { connection } from "next/server";
import { getMarketplaceTotals } from "@/lib/marketplace-totals";

const listClass = "grid grid-cols-3 divide-x divide-border";
const itemClass =
  "flex flex-col-reverse justify-end gap-1 px-3 first:ps-0 last:pe-0 sm:px-6";

export async function Totals() {
  // Read when someone visits, so building the site doesn't need the API.
  await connection();
  const totals = await getMarketplaceTotals().catch(() => null);
  // The page still makes sense without the numbers.
  if (!totals) return null;

  const items = [
    { label: "Products", value: totals.products },
    { label: "Creators", value: totals.sellers },
    { label: "Buyers", value: totals.buyers },
  ];

  return (
    <dl aria-label="PixelMart today" className={listClass}>
      {items.map(({ label, value }) => (
        <div key={label} className={itemClass}>
          <dt className="text-muted">{label}</dt>
          <dd className="text-3xl font-bold tracking-title sm:text-4xl">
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
      <div aria-hidden className={listClass}>
        {[1, 2, 3].map((item) => (
          <div key={item} className={itemClass}>
            <Skeleton className="h-6 w-16" />
            <Skeleton className="h-9 w-12 sm:h-10" />
          </div>
        ))}
      </div>
    </div>
  );
}
