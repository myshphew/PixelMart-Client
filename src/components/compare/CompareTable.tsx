import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ProductPrice } from "@/components/products/ProductPrice";
import { ProductRating } from "@/components/products/ProductRating";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { compareHref } from "@/lib/compare";
import { formatDate, formatFileSize } from "@/lib/format";
import type { ProductDetails } from "@/types/product";

type Row = { label: string; render: (product: ProductDetails) => ReactNode };

const linkClass =
  "rounded-sm underline decoration-border underline-offset-4 transition-colors hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus";

const rows: Row[] = [
  {
    label: "Price",
    render: ({ regularPrice, finalPrice }) => (
      <ProductPrice regularPrice={regularPrice} finalPrice={finalPrice} />
    ),
  },
  {
    label: "Rating",
    render: ({ ratingAverage, ratingCount }) => (
      <ProductRating average={ratingAverage} count={ratingCount} />
    ),
  },
  { label: "Category", render: ({ category }) => category.name },
  { label: "File type", render: ({ fileType }) => fileType.toUpperCase() },
  { label: "File size", render: ({ fileSize }) => formatFileSize(fileSize) },
  { label: "Updated", render: ({ updatedAt }) => formatDate(updatedAt) },
  {
    label: "Seller",
    render: ({ sellerId, sellerName }) => (
      <Link href={`/sellers/${sellerId}`} className={linkClass}>
        {sellerName}
      </Link>
    ),
  },
  { label: "Summary", render: ({ shortDescription }) => shortDescription },
];

// Stays in place while the products scroll sideways on small screens.
const labelClass =
  "sticky left-0 z-10 w-24 bg-surface py-4 pr-3 pl-4 text-left align-top text-sm font-normal text-muted sm:w-36 sm:pl-6 sm:text-base";
const cellClass = "min-w-48 px-3 py-4 align-top wrap-anywhere sm:px-4";

export function CompareTable({ products }: { products: ProductDetails[] }) {
  const ids = products.map(({ id }) => id);

  return (
    <div
      role="region"
      aria-label="Compared products"
      tabIndex={0}
      // Relative, so hidden labels in the last columns scroll with the table.
      className="relative overflow-x-auto nest-4/lg border border-border bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
    >
      <table className="w-full table-fixed border-collapse">
        <thead>
          <tr>
            <td className={labelClass} />
            {products.map(({ id, name, thumbnail }) => (
              <th
                key={id}
                scope="col"
                className="w-52 px-3 pt-4 pb-5 text-left align-top sm:w-auto sm:px-4 sm:pt-6"
              >
                <div className="relative aspect-4/3 max-w-72 overflow-hidden rounded-lg bg-default">
                  <Image
                    src={thumbnail}
                    alt=""
                    fill
                    sizes="288px"
                    className="object-cover"
                  />
                </div>
                <Link
                  href={`/products/${id}`}
                  className={`mt-3 inline-block text-lg leading-snug font-semibold tracking-heading decoration-transparent wrap-anywhere ${linkClass}`}
                >
                  {name}
                </Link>
                <div className="mt-3">
                  <ButtonLink
                    href={compareHref(ids.filter((other) => other !== id))}
                    scroll={false}
                    variant="outline"
                    size="sm"
                    aria-label={`Remove ${name}`}
                  >
                    Remove
                  </ButtonLink>
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(({ label, render }) => (
            <tr key={label} className="border-t border-border">
              <th scope="row" className={labelClass}>
                {label}
              </th>
              {products.map((product) => (
                <td key={product.id} className={cellClass}>
                  {render(product)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
