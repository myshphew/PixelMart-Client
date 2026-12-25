"use client";

import { Button } from "@heroui/react";
import { useQueryClient } from "@tanstack/react-query";
import { useLayoutEffect, useState } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { EmptyState } from "@/components/ui/EmptyState";
import { api } from "@/lib/api";
import type { Category, ProductInput } from "@/types/product";
import { ProductForm } from "./ProductForm";

export function AddProduct({ categories }: { categories: Category[] }) {
  const queryClient = useQueryClient();
  const [added, setAdded] = useState<string>();

  // Next keeps this page when someone leaves it. They come back to the form.
  useLayoutEffect(() => () => setAdded(undefined), []);

  async function save(input: ProductInput) {
    await api("/products", { method: "POST", body: input });
    setAdded(input.name);
    window.scrollTo({ top: 0 });
    await queryClient.invalidateQueries({ queryKey: ["seller"] });
  }

  if (added) {
    return (
      <div role="status">
        <EmptyState
          title={`${added} was sent for review`}
          description="It appears in the shop once an admin approves it."
          action={
            <div className="flex flex-wrap justify-center gap-2">
              <ButtonLink href="/dashboard/seller/products">
                See my products
              </ButtonLink>
              <Button variant="outline" onPress={() => setAdded(undefined)}>
                Add another product
              </Button>
            </div>
          }
        />
      </div>
    );
  }

  return (
    <ProductForm
      categories={categories}
      onSave={save}
    />
  );
}
