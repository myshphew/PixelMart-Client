import type { Category } from "@/types/product";

/** TODO: replace with GET /categories. Slugs must match the server's seed script. */
export async function getCategories(): Promise<Category[]> {
  return [
    { name: "UI kits", slug: "ui-kits" },
    { name: "Templates", slug: "templates" },
    { name: "Fonts", slug: "fonts" },
    { name: "Icons", slug: "icons" },
    { name: "3D", slug: "3d" },
    { name: "Audio", slug: "audio" },
  ];
}
