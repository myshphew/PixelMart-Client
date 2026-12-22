"use client";

import { Label, ListBox, Select } from "@heroui/react";
import { useRouter } from "next/navigation";
import {
  productsHref,
  sortOptions,
  type ProductQuery,
  type ProductSort,
} from "@/lib/product-query";

export function SortSelect({ query }: { query: ProductQuery }) {
  const router = useRouter();

  return (
    <Select
      value={query.sort}
      onChange={(sort) =>
        router.push(productsHref(query, { sort: sort as ProductSort }), {
          scroll: false,
        })
      }
      className="flex-row items-center gap-3"
    >
      <Label className="hidden text-sm text-muted sm:block">Sort by</Label>
      <Select.Trigger className="min-h-10 min-w-44 items-center rounded-xl">
        <Select.Value />
        <Select.Indicator />
      </Select.Trigger>
      <Select.Popover>
        <ListBox>
          {sortOptions.map(({ value, label }) => (
            <ListBox.Item key={value} id={value} textValue={label}>
              {label}
              <ListBox.ItemIndicator />
            </ListBox.Item>
          ))}
        </ListBox>
      </Select.Popover>
    </Select>
  );
}
