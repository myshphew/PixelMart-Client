import type { ProductDetails } from "@/types/product";
import type { SampleProduct } from "./sample-products";
import { sampleSellers } from "./sample-sellers";

type SampleText = { shortDescription: string; tags: string[] };

/** One text per category, shared by its products. */
const textByCategory: Record<string, SampleText> = {
  "ui-kits": {
    shortDescription:
      "Editable screens and components for starting an app design quickly.",
    tags: ["components", "app design", "light and dark"],
  },
  templates: {
    shortDescription: "A ready-made layout. Swap in your own words and images.",
    tags: ["layout", "editable", "print and web"],
  },
  fonts: {
    shortDescription: "A typeface for headlines, interfaces and short text.",
    tags: ["typeface", "latin", "headlines"],
  },
  icons: {
    shortDescription: "A matching icon set drawn on one grid.",
    tags: ["vector", "outline", "interface"],
  },
  "3d": {
    shortDescription: "Low-poly models to combine into your own scenes.",
    tags: ["low-poly", "scene", "models"],
  },
  audio: {
    shortDescription: "Recordings for videos, games and podcasts.",
    tags: ["background", "video", "podcast"],
  },
};

const description = `This is sample text. The seller’s full description will appear here, covering what the product is for and who it suits.

A second paragraph shows how longer descriptions look. Sellers can use it to list what is in the download and which software opens it.`;

/** Fills in what the product page needs for a sample product. */
export function getSampleDetails(product: SampleProduct): ProductDetails {
  const image = product.thumbnail.split("/").at(-1)?.replace(".svg", "");
  const seller = sampleSellers.find(({ name }) => name === product.sellerName);

  return {
    ...product,
    ...textByCategory[product.category.slug],
    description,
    sellerId: seller?.id ?? "",
    previews: [1, 2].map((n) => `/sample/previews/${image}-${n}.svg`),
    fileSize: product.regularPrice * 9_400,
    updatedAt: product.createdAt,
  };
}
