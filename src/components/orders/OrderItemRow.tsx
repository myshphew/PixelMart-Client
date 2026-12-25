import Link from "next/link";
import type { ReactNode } from "react";
import { ProductPrice } from "@/components/products/ProductPrice";
import { RowPicture } from "@/components/products/RowPicture";

type OrderItemRowProps = {
  item: {
    name: string;
    thumbnail: string;
    sellerName: string;
    regularPrice: number;
  };
  price: number;
  /** Leave out when the product may no longer be in the shop. */
  href?: string;
  /** Shown under the seller's name. */
  details?: string;
  actions?: ReactNode;
};

/** One product in the cart, at checkout or in a purchase. */
export function OrderItemRow({
  item,
  price,
  href,
  details,
  actions,
}: OrderItemRowProps) {
  return (
    <li className="flex flex-wrap items-center gap-4 py-5">
      <RowPicture isLarge src={item.thumbnail} />
      {/* The price goes under the name on phones, and beside it otherwise. */}
      <div className="flex min-w-32 flex-1 flex-col gap-2 sm:min-w-64 sm:flex-row sm:items-center sm:gap-4">
        <div className="min-w-0 sm:flex-1">
          <p className="leading-snug font-semibold text-pretty wrap-anywhere">
            {href ? (
              <Link
                href={href}
                className="rounded-sm underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-focus"
              >
                {item.name}
              </Link>
            ) : (
              item.name
            )}
          </p>
          <p className="mt-1 text-sm text-muted">by {item.sellerName}</p>
          {details && <p className="mt-1 text-sm text-muted">{details}</p>}
        </div>
        <ProductPrice regularPrice={item.regularPrice} finalPrice={price} />
      </div>
      {actions && (
        <div className="flex w-full flex-wrap gap-2 sm:w-auto">{actions}</div>
      )}
    </li>
  );
}
