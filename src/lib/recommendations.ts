import type { ProductPage } from "@/types/product";
import type { Recommendation } from "@/types/recommendation";
import { API_URL } from "./api-url";

/** The server enforces the same limit. */
export const MAX_NEED_LENGTH = 300;
const MAX_RESULTS = 6;

const categoryKeywords: Record<string, string[]> = {
  "ui-kits": ["ui", "kit", "dashboard", "app", "figma", "finance"],
  fonts: ["font", "typeface", "serif", "magazine", "editorial"],
  icons: ["icon", "icons", "app"],
  templates: ["template", "portfolio", "website", "landing"],
  "3d": ["3d", "scene", "model", "isometric"],
  audio: ["audio", "music", "sound", "loops", "ambient", "video"],
};

/**
 * TODO: replace with POST /ai/recommend once the server has that route.
 * This only matches keywords to categories. No AI is involved.
 */
export async function recommendProducts(
  need: string,
): Promise<Recommendation[]> {
  const words = need.toLowerCase().split(/[^a-z0-9]+/);
  const matches = Object.entries(categoryKeywords).flatMap(
    ([slug, keywords]) => {
      const keyword = keywords.find((keyword) => words.includes(keyword));
      return keyword ? [{ slug, keyword }] : [];
    },
  );

  const found = await Promise.all(
    matches.map(async ({ slug, keyword }) => {
      const response = await fetch(
        `${API_URL}/products?category=${slug}&sort=best-selling&limit=${MAX_RESULTS}`,
      );
      if (!response.ok) throw new Error(`Products: ${response.status}`);
      const { items }: ProductPage = await response.json();
      return items.map((product) => ({
        product,
        reason: `Matches “${keyword}” in your description.`,
      }));
    }),
  );
  return found.flat().slice(0, MAX_RESULTS);
}
