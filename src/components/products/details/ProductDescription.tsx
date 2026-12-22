import type { ProductDetails } from "@/types/product";

export function ProductDescription({
  description,
  tags,
}: Pick<ProductDetails, "description" | "tags">) {
  return (
    <section aria-labelledby="about-heading">
      <h2
        id="about-heading"
        className="text-2xl font-bold tracking-[-0.02em]"
      >
        About this product
      </h2>
      <div className="mt-4 max-w-prose space-y-4 leading-relaxed text-pretty wrap-anywhere text-muted">
        {description.split(/\n{2,}/).map((paragraph, index) => (
          <p key={index} className="whitespace-pre-line">
            {paragraph}
          </p>
        ))}
      </div>
      {tags.length > 0 && (
        <ul aria-label="Tags" className="mt-6 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <li key={tag} className="rounded-lg bg-default px-3 py-1.5 text-sm">
              {tag}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
