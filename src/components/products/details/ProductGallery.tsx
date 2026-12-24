"use client";

import Image from "next/image";
import { useState } from "react";

type ProductGalleryProps = { productName: string; images: string[] };

export function ProductGallery({ productName, images }: ProductGalleryProps) {
  const [selected, setSelected] = useState(0);

  return (
    <div>
      <div className="relative aspect-4/3 overflow-hidden rounded-xl bg-default">
        <Image
          src={images[selected]}
          alt={`${productName}, image ${selected + 1} of ${images.length}`}
          fill
          preload
          sizes="(min-width: 1024px) 60vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      {images.length > 1 && (
        <ul className="mt-3 grid grid-cols-4 gap-3 sm:grid-cols-5 md:max-lg:grid-cols-4">
          {images.map((src, index) => (
            <li key={src}>
              <button
                type="button"
                aria-label={`Show image ${index + 1}`}
                aria-pressed={index === selected}
                onClick={() => setSelected(index)}
                className="relative block aspect-4/3 w-full cursor-pointer overflow-hidden rounded-lg bg-default ring-offset-2 ring-offset-background transition-shadow not-aria-pressed:hover:ring-2 not-aria-pressed:hover:ring-foreground/30 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus aria-pressed:ring-2 aria-pressed:ring-accent"
              >
                <Image
                  src={src}
                  alt=""
                  fill
                  sizes="160px"
                  className="object-cover"
                />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
