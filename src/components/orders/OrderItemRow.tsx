import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ProductPrice } from "@/components/products/ProductPrice";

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
      <Image
        src={item.thumbnail}
        alt=""
        width={96}
        height={72}
        className="aspect-4/3 w-20 shrink-0 rounded-lg bg-default object-cover sm:w-24"
      />
      <div className="min-w-40 flex-1">
        <p className="leading-snug font-semibold wrap-anywhere">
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
      {actions && (
        <div className="flex w-full flex-wrap gap-2 sm:w-auto">{actions}</div>
      )}
    </li>
  );
}
