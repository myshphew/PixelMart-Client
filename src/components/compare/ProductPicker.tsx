import Image from "next/image";
import { SearchBar } from "@/components/products/SearchBar";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { compareHref } from "@/lib/compare";
import { formatPrice } from "@/lib/format";
import { getProducts } from "@/lib/products";
import type { ProductDetails, ProductSummary } from "@/types/product";

const MAX_OPTIONS = 6;

type ProductPickerProps = {
  /** The products already in the comparison. */
  selected: ProductDetails[];
  search?: string;
};

/** Search results or suggestions, each with a link that adds it. */
export async function ProductPicker({ selected, search }: ProductPickerProps) {
  const ids = selected.map(({ id }) => id);
  const options = await getOptions(ids, search, selected[0]?.category.slug);

  return (
    <section aria-labelledby="add-heading">
      <h2 id="add-heading" className="text-2xl font-bold tracking-[-0.02em]">
        {selected.length > 0 ? "Add another product" : "Choose a product"}
      </h2>
      <SearchBar
        action="/compare"
        defaultValue={search}
        keep={ids.length > 0 ? { ids: ids.join(",") } : {}}
        className="mt-5"
      />
      {options.length > 0 ? (
        <ul className="mt-6 grid gap-x-10 md:grid-cols-2">
          {options.map((product) => (
            <li
              key={product.id}
              className="flex items-center gap-4 border-b border-border py-4"
            >
              <div className="relative aspect-4/3 w-20 shrink-0 overflow-hidden rounded-lg bg-default">
                <Image
                  src={product.thumbnail}
                  alt=""
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="line-clamp-2 leading-snug font-semibold wrap-anywhere">
                  {product.name}
                </h3>
                <p className="mt-0.5 text-sm text-muted">
                  {product.category.name}, {formatPrice(product.finalPrice)}
                </p>
              </div>
              <ButtonLink
                href={compareHref([...ids, product.id])}
                variant="tertiary"
                aria-label={`Add ${product.name}`}
              >
                Add
              </ButtonLink>
            </li>
          ))}
        </ul>
      ) : (
        <p role="status" className="mt-6 text-muted wrap-anywhere">
          {search
            ? `Nothing else matches “${search}”. Try a different word.`
            : "There is nothing else to add yet."}
        </p>
      )}
    </section>
  );
}

/** Without a search, suggests best sellers from the same category first. */
async function getOptions(
  ids: string[],
  search: string | undefined,
  category: string | undefined,
): Promise<ProductSummary[]> {
  const { items } = await getProducts({
    search,
    sort: "best-selling",
    page: 1,
  });
  const options = items.filter(({ id }) => !ids.includes(id));
  if (search || !category) return options.slice(0, MAX_OPTIONS);

  const similar = await getProducts({ category, sort: "best-selling", page: 1 });
  const first = similar.items.filter(({ id }) => !ids.includes(id));
  const rest = options.filter((product) => product.category.slug !== category);
  return [...first, ...rest].slice(0, MAX_OPTIONS);
}
