"use client";

import { toast } from "@heroui/react";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import type {
  Category,
  ProductInput,
  ProductStatus,
  SellerProduct,
} from "@/types/product";
import { ProductForm } from "./ProductForm";
import { RejectionNote } from "./RejectionNote";
import { SellerProductLoader } from "./SellerProductLoader";

type EditProductProps = { productId: string; categories: Category[] };

export function EditProduct({ productId, categories }: EditProductProps) {
  return (
    <SellerProductLoader productId={productId}>
      {(product) => <Editor product={product} categories={categories} />}
    </SellerProductLoader>
  );
}

function Editor({
  product,
  categories,
}: {
  product: SellerProduct;
  categories: Category[];
}) {
  const router = useRouter();
  const queryClient = useQueryClient();

  async function save(input: ProductInput) {
    const { status } = await api<{ status: ProductStatus }>(
      `/products/${product.id}`,
      { method: "PATCH", body: input },
    );
    toast.success(
      status === "pending"
        ? `${input.name} was sent for review`
        : `${input.name} was saved`,
    );
    router.push(`/dashboard/seller/products/${product.id}`);
    await queryClient.invalidateQueries({ queryKey: ["seller"] });
  }

  return (
    <div className="space-y-6">
      <div className="max-w-2xl xl:max-w-none">
        <RejectionNote reason={product.rejectionReason} />
      </div>
      <ProductForm product={product} categories={categories} onSave={save} />
    </div>
  );
}
