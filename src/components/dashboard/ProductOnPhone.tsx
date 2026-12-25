import Image from "next/image";
import type { ReactNode } from "react";
import { formatPrice } from "@/lib/format";
import type { ProductStatus } from "@/types/product";
import { StatusChip } from "./StatusChip";

type ProductOnPhoneProps = {
  product: {
    name: string;
    thumbnail: string;
    finalPrice: number;
    status: ProductStatus;
  };
  /** Other sellers' images can come from any host. */
  isAnyHost?: boolean;
  /** Lines under the name. */
  children: ReactNode;
};

/** A product's whole row on a phone, for a table's only column there. */
export function ProductOnPhone({
  product: { name, thumbnail, finalPrice, status },
  isAnyHost = false,
  children,
}: ProductOnPhoneProps) {
  return (
    <span className="flex gap-3">
      <Image
        src={thumbnail}
        alt=""
        width={56}
        height={42}
        unoptimized={isAnyHost}
        className="aspect-4/3 w-14 shrink-0 self-start rounded-xl bg-default object-cover"
      />
      <span className="min-w-0">
        <span className="block font-semibold text-pretty wrap-anywhere">
          {name}
        </span>
        {children}
        <span className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5">
          <span className="font-semibold">{formatPrice(finalPrice)}</span>
          <StatusChip status={status} />
        </span>
      </span>
    </span>
  );
}
