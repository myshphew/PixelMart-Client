"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import {
  Button,
  Checkbox,
  FieldError,
  toast,
} from "@heroui/react";
import { useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { useState } from "react";
import { Controller, useForm, type FieldPath } from "react-hook-form";
import { FormMessage } from "@/components/auth/FormMessage";
import { FormField } from "@/components/ui/FormField";
import { SelectField } from "@/components/ui/SelectField";
import { api, ApiError } from "@/lib/api";
import {
  sellerApplicationSchema,
  type SellerApplicationValues,
} from "@/lib/seller-application-schema";
import type { SellerApplication } from "@/types/account";
import type { Category } from "@/types/product";
import { applicationKey } from "./application-key";

type SellerApplicationFormProps = {
  categories: Category[];
  /** Fills the form in again after a rejection. */
  previous: SellerApplication | null;
};

export function SellerApplicationForm({
  categories,
  previous,
}: SellerApplicationFormProps) {
  const queryClient = useQueryClient();
  const [message, setMessage] = useState<string>();
  const { control, handleSubmit, setError, formState } =
    useForm<SellerApplicationValues>({
      resolver: zodResolver(sellerApplicationSchema),
      defaultValues: {
        storeName: previous?.storeName ?? "",
        storeDescription: previous?.storeDescription ?? "",
        category: previous?.category ?? "",
        portfolioUrl: previous?.portfolioUrl ?? "",
        phone: previous?.phone ?? "",
        acceptTerms: false,
      },
    });

  async function onSubmit(values: SellerApplicationValues) {
    setMessage(undefined);
    try {
      const application = await api<SellerApplication>("/seller-applications", {
        method: "POST",
        body: values,
      });
      toast.success("Your application was sent");
      queryClient.setQueryData(applicationKey, application);
    } catch (error) {
      if (!(error instanceof ApiError)) throw error;
      setMessage(error.message);
      for (const [field, text] of Object.entries(error.fields)) {
        setError(field as FieldPath<SellerApplicationValues>, { message: text });
      }
      // Already applied in another tab: show that instead of the form.
      if (error.status === 409) {
        await queryClient.invalidateQueries({ queryKey: applicationKey });
      }
    }
  }

  return (
    <form
      method="post"
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5"
    >
      <FormMessage message={message} />
      <FormField control={control} name="storeName" label="Store name" />
      <FormField
        control={control}
        name="storeDescription"
        label="About your store"
        placeholder="What do you make, and who is it for?"
        isMultiline
      />
      <SelectField
        control={control}
        name="category"
        label="Main category"
        options={categories.map(({ name, slug }) => ({
          value: slug,
          label: name,
        }))}
      />
      <FormField
        control={control}
        name="portfolioUrl"
        label="Portfolio link"
        isOptional
        type="url"
        placeholder="https://"
      />
      <FormField
        control={control}
        name="phone"
        label="Phone"
        type="tel"
        autoComplete="tel"
      />
      <Controller
        control={control}
        name="acceptTerms"
        render={({ field, fieldState }) => (
          <Checkbox
            isSelected={field.value}
            onChange={field.onChange}
            onBlur={field.onBlur}
            isInvalid={fieldState.invalid}
            validationBehavior="aria"
          >
            <Checkbox.Content>
              <Checkbox.Control className="border border-foreground/25">
                <Checkbox.Indicator />
              </Checkbox.Control>
              I accept the seller terms
            </Checkbox.Content>
            <FieldError className="text-sm text-danger">
              {fieldState.error?.message}
            </FieldError>
          </Checkbox>
        )}
      />
      <p className="text-sm text-muted">
        Read the{" "}
        <Link
          href="/terms"
          target="_blank"
          className="font-semibold text-foreground underline underline-offset-4"
        >
          Terms &amp; Conditions
        </Link>{" "}
        first. They open in a new tab.
      </p>
      <Button
        type="submit"
        size="lg"
        fullWidth
        isPending={formState.isSubmitting}
        className="h-12 md:h-12"
      >
        {formState.isSubmitting ? "Sending…" : "Send application"}
      </Button>
    </form>
  );
}
