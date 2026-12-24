"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@heroui/react";
import { useState, type ReactNode } from "react";
import {
  Controller,
  useForm,
  useWatch,
  type Control,
  type FieldPath,
} from "react-hook-form";
import { FormMessage } from "@/components/auth/FormMessage";
import { cardClass, cardGapClass } from "@/components/dashboard/styles";
import { FormField } from "@/components/ui/FormField";
import { SelectField } from "@/components/ui/SelectField";
import { ApiError } from "@/lib/api";
import { formatPrice } from "@/lib/format";
import {
  getProductSchema,
  splitWords,
  toCents,
  toDollars,
  type ProductValues,
} from "@/lib/product-schema";
import type { Category, ProductInput, SellerProduct } from "@/types/product";
import { ImagesField } from "./ImagesField";
import { ProductFileField } from "./ProductFileField";

/** Cards below each other, with the same gap as beside each other. */
const columnClass = "space-y-4 sm:space-y-6";

const emptyValues: ProductValues = {
  name: "",
  category: "",
  shortDescription: "",
  description: "",
  tags: "",
  software: "",
  thumbnail: "",
  previewImages: [],
  uploadId: "",
  regularPrice: "",
  discountPrice: "",
};

const toValues = (product: SellerProduct): ProductValues => ({
  name: product.name,
  category: product.category.slug,
  shortDescription: product.shortDescription,
  description: product.description,
  tags: product.tags.join(", "),
  software: product.software.join(", "),
  thumbnail: product.thumbnail,
  previewImages: product.previewImages,
  uploadId: "",
  regularPrice: toDollars(product.regularPrice),
  discountPrice:
    product.discountPrice === null ? "" : toDollars(product.discountPrice),
});

type ProductFormProps = {
  categories: Category[];
  /** Fills the form in, to edit a saved product. */
  product?: SellerProduct;
  /** Saves the product. ApiErrors are shown in the form. */
  onSave: (input: ProductInput) => Promise<void>;
};

export function ProductForm({
  categories,
  product,
  onSave,
}: ProductFormProps) {
  const [message, setMessage] = useState<string>();
  const [uploads, setUploads] = useState(0);
  const { control, handleSubmit, setError, setValue, getValues, formState } =
    useForm<ProductValues>({
      resolver: zodResolver(getProductSchema(Boolean(product))),
      defaultValues: product ? toValues(product) : emptyValues,
    });

  // The server decides in the same way.
  const needsReview =
    product?.status !== "approved" ||
    Object.entries(formState.dirtyFields).some(
      ([name, isDirty]) =>
        !["tags", "software"].includes(name) && [isDirty].flat().some(Boolean),
    );
  const leavesShop = product?.status === "approved" && needsReview;

  const trackUpload = (isUploading: boolean) =>
    setUploads((count) => count + (isUploading ? 1 : -1));

  async function onSubmit(values: ProductValues) {
    setMessage(undefined);
    try {
      await onSave({
        ...values,
        uploadId: values.uploadId || undefined,
        tags: splitWords(values.tags),
        software: splitWords(values.software),
        regularPrice: toCents(values.regularPrice),
        discountPrice: values.discountPrice
          ? toCents(values.discountPrice)
          : null,
      });
    } catch (error) {
      if (!(error instanceof ApiError)) throw error;
      setMessage(error.message);
      for (const [path, text] of Object.entries(error.fields)) {
        // "tags.0" belongs to the tags field.
        const field = path.split(".")[0] as FieldPath<ProductValues>;
        setError(field, { message: text });
      }
    }
  }

  return (
    <form
      method="post"
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className={`grid max-w-2xl grid-cols-1 items-start xl:max-w-none xl:grid-cols-[minmax(0,1fr)_22rem] ${cardGapClass}`}
    >
      <div className={columnClass}>
        <Group title="Basics">
          <FormField control={control} name="name" label="Product name" />
          <SelectField
            control={control}
            name="category"
            label="Category"
            options={categories.map(({ name, slug }) => ({
              value: slug,
              label: name,
            }))}
          />
          <FormField
            control={control}
            name="shortDescription"
            label="Short description"
            placeholder="One sentence, shown at the top of the page"
          />
          <FormField
            control={control}
            name="description"
            label="Full description"
            placeholder="What’s included, and what do buyers need to use it?"
            isMultiline
          />
          <FormField
            control={control}
            name="tags"
            label="Tags"
            isOptional
            placeholder="dashboard, dark mode"
          >
            <Hint>Separate them with commas. Up to 10.</Hint>
          </FormField>
          <FormField
            control={control}
            name="software"
            label="Works with"
            isOptional
            placeholder="Figma, Sketch"
          >
            <Hint>Software that opens your files, separated with commas.</Hint>
          </FormField>
        </Group>

        <Group title="Images">
          <Controller
            control={control}
            name="thumbnail"
            render={({ field, fieldState }) => (
              <ImagesField
                label="Thumbnail"
                hint="JPG, PNG or WebP, up to 4 MB. Shown at a 4:3 shape."
                images={field.value ? [field.value] : []}
                max={1}
                error={fieldState.error?.message}
                buttonRef={field.ref}
                onChange={(update) => field.onChange(update([])[0] ?? "")}
                onUploading={trackUpload}
              />
            )}
          />
          <Controller
            control={control}
            name="previewImages"
            render={({ field, fieldState }) => (
              <ImagesField
                label="Preview images"
                hint="1 to 6 images that show what’s inside."
                images={field.value}
                max={6}
                error={fieldState.error?.message}
                buttonRef={field.ref}
                onChange={(update) =>
                  setValue("previewImages", update(getValues("previewImages")), {
                    shouldDirty: true,
                    shouldValidate: formState.isSubmitted,
                  })
                }
                onUploading={trackUpload}
              />
            )}
          />
        </Group>
      </div>

      {/* Stays in view on wide screens, so the price and button are always near. */}
      <div className={`xl:sticky xl:top-10 ${columnClass}`}>
        <Group title="File">
          <Controller
            control={control}
            name="uploadId"
            render={({ field, fieldState }) => (
              <ProductFileField
                current={product}
                error={fieldState.error?.message}
                buttonRef={field.ref}
                onChange={field.onChange}
                onUploading={trackUpload}
              />
            )}
          />
        </Group>

        <Group title="Price">
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-1">
            <FormField
              control={control}
              name="regularPrice"
              label="Regular price in USD"
              inputMode="decimal"
              placeholder="24"
            />
            <FormField
              control={control}
              name="discountPrice"
              label="Discount price"
              isOptional
              inputMode="decimal"
              placeholder="18"
            />
          </div>
          <Earnings control={control} />
        </Group>

        <div role="status">
          {leavesShop && (
            <p className="rounded-xl border border-warning/50 bg-warning/10 px-4 py-3 text-sm text-pretty">
              <span className="font-semibold">
                Saving takes this product off sale.
              </span>{" "}
              These changes need a review. It returns to the shop once an admin
              approves them.
            </p>
          )}
        </div>
        <FormMessage message={message} />
        <Button
          type="submit"
          isDisabled={uploads > 0}
          isPending={formState.isSubmitting}
        >
          {uploads > 0
            ? "Waiting for uploads…"
            : formState.isSubmitting
              ? "Saving…"
              : needsReview
                ? "Send for review"
                : "Save changes"}
        </Button>
      </div>
    </form>
  );
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section
      aria-label={title}
      className={`space-y-5 ${cardClass}`}
    >
      <h2 className="font-semibold">{title}</h2>
      {children}
    </section>
  );
}

const Hint = ({ children }: { children: string }) => (
  <p className="text-sm text-muted">{children}</p>
);

/** Rounded the same way as on the server. */
function Earnings({ control }: { control: Control<ProductValues> }) {
  const [regular, discount] = useWatch({
    control,
    name: ["regularPrice", "discountPrice"],
  });
  const price = toCents(regular);
  const reduced = toCents(discount);
  const cents = reduced > 0 && reduced < price ? reduced : price;
  if (!(cents >= 100)) {
    return <Hint>You earn 90% of each sale. PixelMart keeps 10%.</Hint>;
  }
  const earnings = cents - Math.round(cents * 0.1);
  return (
    <Hint>
      {`You earn ${formatPrice(earnings)} from each sale. PixelMart keeps 10%.`}
    </Hint>
  );
}
