import type { Category } from "@/types/product";
import { getPublic } from "./public-api";

export async function getCategories(): Promise<Category[]> {
  return (await getPublic<Category[]>("/categories")) ?? [];
}
