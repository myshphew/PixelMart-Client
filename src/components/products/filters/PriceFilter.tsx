"use client";

import { Button, Input } from "@heroui/react";
import { useRouter } from "next/navigation";
import type { FormEvent } from "react";
import { productsHref, type ProductQuery } from "@/lib/product-query";

export function PriceFilter({ query }: { query: ProductQuery }) {
  const router = useRouter();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const read = (name: string) => {
      const value = String(data.get(name)).trim();
      return value ? Number(value) : undefined;
    };

    let minPrice = read("minPrice");
    let maxPrice = read("maxPrice");
    if (minPrice !== undefined && maxPrice !== undefined && minPrice > maxPrice)
      [minPrice, maxPrice] = [maxPrice, minPrice];

    router.push(productsHref(query, { minPrice, maxPrice }), { scroll: false });
  }

  return (
    <form onSubmit={handleSubmit} className="py-5">
      <h3 className="mb-3 text-sm font-semibold">Price in USD</h3>
      <div className="flex items-center gap-2">
        <Input
          name="minPrice"
          type="number"
          inputMode="decimal"
          min={0}
          step="any"
          placeholder="Min"
          aria-label="Lowest price"
          defaultValue={query.minPrice}
          className="h-10 w-full min-w-0"
        />
        <span aria-hidden className="text-muted">
          –
        </span>
        <Input
          name="maxPrice"
          type="number"
          inputMode="decimal"
          min={0}
          step="any"
          placeholder="Max"
          aria-label="Highest price"
          defaultValue={query.maxPrice}
          className="h-10 w-full min-w-0"
        />
        <Button type="submit" variant="tertiary" className="h-10 md:h-10">
          Apply
        </Button>
      </div>
    </form>
  );
}
