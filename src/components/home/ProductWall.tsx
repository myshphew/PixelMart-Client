import { Skeleton } from "@heroui/react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { getNewestProducts } from "@/lib/products";

/** Which product goes where: the outer left column, inner left, inner right, outer right. */
const slots = [
  [0, 4, 8, 12],
  [1, 5, 9],
  [2, 6, 10],
  [3, 7, 11, 13],
];
const COUNT = slots.flat().length;

const tile = "aspect-4/3 w-full rounded-xl max-lg:nth-[n+3]:hidden";

/**
 * The newest products on both sides of the hero's text, or below it on small
 * screens. The outer columns run off the screen, and are left out where only a
 * sliver of them would show.
 */
export async function ProductWall() {
  const products = await getNewestProducts(COUNT).catch(() => []);
  // The hero works without them.
  if (products.length === 0) return null;

  return (
    <Wall
      renderTile={(slot, row, isOuter) => {
        const product = products[slot];
        if (!product) return null;
        return (
          <Link
            key={slot}
            href={`/products/${product.id}`}
            aria-label={product.name}
            // Partly cut off, so the keyboard skips them.
            tabIndex={isOuter ? -1 : undefined}
            className={`${tile} relative block overflow-hidden bg-default outline-offset-3 transition-[translate] duration-200 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-focus motion-reduce:transition-none motion-reduce:hover:translate-y-0`}
          >
            <Image
              src={product.thumbnail}
              alt=""
              fill
              sizes="(min-width: 1280px) 17vw, (min-width: 1024px) 14rem, 38vw"
              loading={isOuter || row > 1 ? "lazy" : "eager"}
              className="object-cover"
            />
          </Link>
        );
      }}
    />
  );
}

export function ProductWallSkeleton() {
  return (
    <Wall renderTile={(slot) => <Skeleton key={slot} className={tile} />} />
  );
}

type WallProps = {
  renderTile: (slot: number, row: number, isOuter: boolean) => ReactNode;
};

function Wall({ renderTile }: WallProps) {
  const [outerLeft, innerLeft, innerRight, outerRight] = slots.map(
    (column, index) => {
      const isOuter = index === 0 || index === slots.length - 1;
      return (
        <div
          key={index}
          aria-hidden={isOuter || undefined}
          className={`flex w-[38vw] shrink-0 flex-col justify-center gap-3 transition-[opacity,translate] duration-700 ease-out sm:w-[30vw] lg:w-56 lg:gap-4 xl:w-[clamp(15rem,min(16.7vw,44svh-6rem),21rem)] motion-reduce:transition-none starting:translate-y-8 starting:opacity-0 ${isOuter ? "delay-100 lg:-translate-y-13 lg:max-[85rem]:hidden" : ""}`}
        >
          {column.map((slot, row) => renderTile(slot, row, isOuter))}
        </div>
      );
    },
  );
  const side =
    "flex shrink-0 gap-3 lg:absolute lg:top-1/2 lg:-translate-y-1/2 lg:gap-4";

  return (
    <div className="flex justify-center gap-3 lg:contents">
      <div className={`${side} lg:right-[calc(50%+21.5rem)] xl:right-[calc(50%+23.5rem)]`}>
        {outerLeft}
        {innerLeft}
      </div>
      <div className={`${side} lg:left-[calc(50%+21.5rem)] xl:left-[calc(50%+23.5rem)]`}>
        {innerRight}
        {outerRight}
      </div>
    </div>
  );
}
