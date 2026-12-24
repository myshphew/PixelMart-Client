import { buttonVariants } from "@heroui/styles";
import Image from "next/image";
import Link from "next/link";
import type { ProductSummary } from "@/types/product";
import { ProductPrice } from "./ProductPrice";
import { ProductRating } from "./ProductRating";

const cardMotion =
  "shadow-surface transition-[translate,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-overlay motion-reduce:transition-none motion-reduce:hover:translate-y-0";

/** Every layout shows the same details. */
const layouts = {
  card: {
    article: `flex-col rounded-xl has-[a:focus-visible]:outline-offset-3 ${cardMotion}`,
    image: "",
    imageSizes: "(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw",
    body: "flex-col p-4 sm:p-5",
    meta: "justify-between",
    title: "mt-2 text-lg leading-snug",
    footer: "mt-auto items-center justify-between pt-5",
    buttonSize: "md",
  },
  /** The large first product of a showcase. On tablets its image is beside the text. */
  lead: {
    article: `flex-col rounded-xl has-[a:focus-visible]:outline-offset-3 sm:max-lg:flex-row ${cardMotion}`,
    image: "sm:max-lg:w-1/2 sm:max-lg:self-start",
    imageSizes: "(min-width: 1024px) 680px, (min-width: 640px) 50vw, 100vw",
    body: "flex-col p-4 sm:p-6",
    meta: "justify-between",
    title: "mt-2 text-lg leading-snug sm:text-2xl",
    footer: "mt-auto items-center justify-between pt-5",
    buttonSize: "md",
  },
  /** One line of a list. The list draws the panel around it. */
  row: {
    article:
      "gap-4 p-4 transition-colors hover:bg-surface-secondary has-[a:focus-visible]:-outline-offset-2 sm:items-center",
    image: "w-24 shrink-0 self-start overflow-hidden rounded-lg sm:w-32 sm:self-center",
    imageSizes: "128px",
    body: "flex-col sm:flex-row sm:items-center sm:gap-5",
    meta: "flex-wrap justify-between sm:justify-start",
    title: "mt-1 leading-snug",
    footer:
      "mt-3 items-center justify-between sm:mt-0 sm:shrink-0 sm:flex-col sm:items-end",
    buttonSize: "sm",
  },
} as const;

type ProductCardProps = {
  product: ProductSummary;
  /** Shown when the product was recommended. */
  reason?: string;
  layout?: keyof typeof layouts;
};

export function ProductCard({
  product,
  reason,
  layout = "card",
}: ProductCardProps) {
  const styles = layouts[layout];

  return (
    <article
      className={`relative flex h-full overflow-hidden bg-surface has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-focus ${styles.article}`}
    >
      <div className={`relative aspect-4/3 bg-default ${styles.image}`}>
        <Image
          src={product.thumbnail}
          alt=""
          fill
          sizes={styles.imageSizes}
          className="object-cover"
        />
      </div>

      <div className={`flex min-w-0 flex-1 ${styles.body}`}>
        <div className="min-w-0 flex-1">
          <div
            className={`flex items-center gap-x-3 text-sm text-muted ${styles.meta}`}
          >
            <span>{product.category.name}</span>
            <ProductRating
              average={product.ratingAverage}
              count={product.ratingCount}
            />
          </div>

          <h3
            className={`line-clamp-2 font-semibold tracking-[-0.01em] ${styles.title}`}
          >
            {/* The link covers the whole card. */}
            <Link
              href={`/products/${product.id}`}
              className="outline-none after:absolute after:inset-0"
            >
              {product.name}
            </Link>
          </h3>
          <p className="mt-1 truncate text-sm text-muted">
            by {product.sellerName}
          </p>
          {reason && (
            <p className="mt-3 border-l-3 border-sunshine pl-3 text-sm">
              {reason}
            </p>
          )}
        </div>

        <div className={`flex gap-x-3 gap-y-2 ${styles.footer}`}>
          <ProductPrice
            regularPrice={product.regularPrice}
            finalPrice={product.finalPrice}
          />
          {/* Visual cue only: the title link is already the click target. */}
          <span
            aria-hidden
            className={buttonVariants({
              variant: "tertiary",
              size: styles.buttonSize,
              // The usual grey is almost the card's own colour in dark.
              className:
                "dark:[--button-bg:color-mix(in_srgb,var(--foreground)_16%,transparent)]",
            })}
          >
            View details
          </span>
        </div>
      </div>
    </article>
  );
}
