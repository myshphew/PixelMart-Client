import Link from "next/link";
import type { SellerSummary } from "@/types/seller";
import { SellerPhoto } from "./SellerPhoto";

export function SellerCard({ seller }: { seller: SellerSummary }) {
  return (
    <Link
      href={`/sellers/${seller.id}`}
      className="group block rounded-xl outline-offset-4 focus-visible:outline-2 focus-visible:outline-focus"
    >
      <div className="relative aspect-square overflow-hidden rounded-xl bg-default transition-[translate] duration-200 group-hover:-translate-y-1 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
        <SellerPhoto
          name={seller.name}
          photo={seller.photo}
          sizes="(min-width: 1024px) 200px, (min-width: 640px) 33vw, 50vw"
        />
      </div>
      <h3 className="mt-3 truncate font-semibold">{seller.name}</h3>
      <p className="text-sm text-muted">
        {seller.productCount}{" "}
        {seller.productCount === 1 ? "product" : "products"}
      </p>
    </Link>
  );
}
