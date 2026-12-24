import Image from "next/image";
import Link from "next/link";
import type { ProductSummary } from "@/types/product";
import { ProductPrice } from "./ProductPrice";
import { ProductRating } from "./ProductRating";

const cardImage = "aspect-4/3 rounded-3xl group-hover:rounded-[3rem]";
const cardBadge = "top-3.5 right-3.5 h-8 px-3 text-sm";

const layouts = {
  card: {
    article: "flex-col",
    image: cardImage,
    imageSizes: "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
    badge: cardBadge,
    body: "items-start gap-5 pt-3.5",
    title: "text-lg",
    price: "",
  },
  /** The large first product of a showcase. Its image grows to fill the height. */
  lead: {
    article: "flex-col",
    image: `grow ${cardImage}`,
    imageSizes: "(min-width: 1024px) 50vw, 100vw",
    badge: cardBadge,
    body: "items-start gap-5 pt-3.5",
    title: "text-lg lg:text-2xl",
    price: "",
  },
  /** The image on the left. On phones the price moves under the name. */
  row: {
    article: "items-center gap-4 sm:gap-5",
    image:
      "aspect-4/3 w-32 shrink-0 rounded-2xl group-hover:rounded-[2rem] lg:w-28 xl:w-34 2xl:w-40",
    imageSizes: "160px",
    badge: "top-1.5 right-1.5 h-6 px-2 text-xs",
    body: "min-w-0 flex-1 gap-x-5 gap-y-1.5 max-sm:flex-col sm:items-center",
    title: "sm:text-lg",
    price: "max-sm:flex-row max-sm:items-baseline max-sm:gap-2",
  },
};

export type ProductCardLayout = keyof typeof layouts;

type ProductCardProps = {
  product: ProductSummary;
  /** Shown when the product was recommended. */
  reason?: string;
  layout?: ProductCardLayout;
};

/** The image stands alone, with the details on the page next to it. */
export function ProductCard({
  product,
  reason,
  layout = "card",
}: ProductCardProps) {
  const styles = layouts[layout];

  return (
    <article className={`group relative flex h-full ${styles.article}`}>
      <div
        className={`relative overflow-hidden bg-default outline-offset-3 transition-[translate,border-radius] duration-300 ease-out group-hover:-translate-y-1 group-has-[a:focus-visible]:outline-2 group-has-[a:focus-visible]:outline-focus motion-reduce:transition-none motion-reduce:group-hover:translate-y-0 ${styles.image}`}
      >
        <Image
          src={product.thumbnail}
          alt=""
          fill
          sizes={styles.imageSizes}
          className="object-cover"
        />
        {product.ratingCount > 0 && (
          <p
            className={`absolute flex items-center rounded-full bg-surface text-muted ${styles.badge}`}
          >
            <ProductRating
              average={product.ratingAverage}
              count={product.ratingCount}
              isCompact={layout === "row"}
            />
          </p>
        )}
      </div>

      <div className={`flex justify-between ${styles.body}`}>
        <div className="max-w-full min-w-0">
          <h3
            className={`line-clamp-2 leading-snug font-semibold tracking-[-0.015em] text-pretty wrap-break-word ${styles.title}`}
          >
            {/* The link covers the whole card. */}
            <Link
              href={`/products/${product.id}`}
              className="outline-none after:absolute after:inset-0"
            >
              {product.name}
            </Link>
          </h3>
          <p className="mt-0.5 truncate text-sm text-muted">
            by {product.sellerName}
          </p>
        </div>
        <ProductPrice
          regularPrice={product.regularPrice}
          finalPrice={product.finalPrice}
          isStacked
          className={styles.price}
        />
      </div>
      {reason && (
        <p className="mt-3 border-l-3 border-sunshine pl-3 text-sm">{reason}</p>
      )}
    </article>
  );
}
