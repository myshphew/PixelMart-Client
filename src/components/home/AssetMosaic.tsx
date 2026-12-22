"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { assetTiles } from "./asset-tiles";

/**
 * The six asset types, laid out as the PixelMart "P": a 3 x 4 grid whose
 * centre cell stays open, like the single pixel inside the logo.
 */
export function AssetMosaic() {
  return (
    <nav
      aria-label="Browse by asset type"
      className="w-full max-w-116 lg:ml-auto lg:max-w-[min(29rem,calc((100svh-9rem)*0.75))] lg:min-w-72"
    >
      <ul className="grid aspect-3/4 grid-cols-3 grid-rows-4 gap-2 sm:gap-2.5">
        {assetTiles.map(({ label, slug, Art, className, from }, index) => (
          <motion.li
            key={slug}
            className={className.cell}
            initial={{ opacity: 0, ...from }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{
              duration: 0.6,
              delay: index * 0.07,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <Link
              href={`/products?category=${slug}`}
              className={`relative block size-full overflow-hidden rounded-xl outline-offset-3 transition-[translate] duration-200 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-focus motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${className.tile}`}
            >
              <Art />
              <span className="absolute bottom-2.5 left-3 text-sm font-semibold sm:bottom-3 sm:left-3.5">
                {label}
              </span>
            </Link>
          </motion.li>
        ))}
      </ul>
    </nav>
  );
}
