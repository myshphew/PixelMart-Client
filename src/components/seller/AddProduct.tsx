"use client";

import { Button } from "@heroui/react";
import { useState } from "react";
import { EmptyState } from "@/components/ui/EmptyState";
import { api } from "@/lib/api";
import type { Category, ProductInput } from "@/types/product";
import { ProductForm } from "./ProductForm";

export function AddProduct({ categories }: { categories: Category[] }) {
  const [added, setAdded] = useState<string>();

  async function save(input: ProductInput) {
    await api("/products", { method: "POST", body: input });
    setAdded(input.name);
    window.scrollTo({ top: 0 });
  }

  if (added) {
    return (
      <div role="status">
        <EmptyState
          title={`${added} was sent for review`}
          description="It appears in the shop once an admin approves it."
          action={
            <Button onPress={() => setAdded(undefined)}>
              Add another product
            </Button>
          }
        />
      </div>
    );
  }

  return (
    <ProductForm
      categories={categories}
      submitLabel="Send for review"
      onSave={save}
    />
  );
}
