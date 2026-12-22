import type { Recommendation } from "@/types/recommendation";
import { sampleProducts } from "./sample-products";

/** The server enforces the same limit. */
export const MAX_NEED_LENGTH = 300;
const MAX_RESULTS = 6;

const sampleKeywords: Record<string, string[]> = {
  "ui-kits": ["ui", "kit", "dashboard", "app", "figma", "finance"],
  fonts: ["font", "typeface", "serif", "magazine", "editorial"],
  icons: ["icon", "icons", "app"],
  templates: ["template", "portfolio", "website", "landing"],
  "3d": ["3d", "scene", "model", "isometric"],
  audio: ["audio", "music", "sound", "loops", "ambient", "video"],
};

/**
 * TODO: replace with POST /ai/recommend once the server has that route.
 * This is plain keyword matching on sample products. No AI is involved.
 */
export async function recommendProducts(
  need: string,
): Promise<Recommendation[]> {
  await new Promise((resolve) => setTimeout(resolve, 900));

  const words = need.toLowerCase().split(/[^a-z0-9]+/);

  const matches = sampleProducts.flatMap((product) => {
    const match = sampleKeywords[product.category.slug]?.find((keyword) =>
      words.includes(keyword),
    );
    return match
      ? [{ product, reason: `Matches “${match}” in your description.` }]
      : [];
  });

  return matches.slice(0, MAX_RESULTS);
}
