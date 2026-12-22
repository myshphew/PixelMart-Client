"use client";

import { FieldError, InputGroup, Label, TextField } from "@heroui/react";
import type { ComponentProps, ReactNode } from "react";
import {
  Controller,
  type Control,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";

type FormFieldProps<T extends FieldValues> = {
  control: Control<T>;
  name: FieldPath<T>;
  label: string;
  isOptional?: boolean;
  /** A taller box for longer text. */
  isMultiline?: boolean;
  /** Shown inside the input, at its end. */
  suffix?: ReactNode;
  /** Shown under the input. */
  children?: ReactNode;
} & Pick<
  ComponentProps<typeof InputGroup.Input>,
  "type" | "autoComplete" | "placeholder" | "inputMode"
>;

/** A labelled text input connected to React Hook Form, with its error. */
export function FormField<T extends FieldValues>({
  control,
  name,
  label,
  isOptional = false,
  isMultiline = false,
  suffix,
  children,
  ...inputProps
}: FormFieldProps<T>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <TextField
          fullWidth
          name={field.name}
          value={field.value ?? ""}
          onChange={field.onChange}
          onBlur={field.onBlur}
          isInvalid={fieldState.invalid}
          validationBehavior="aria"
        >
          <Label className="font-semibold">
            {label}
            {isOptional && (
              <span className="font-normal text-muted"> (optional)</span>
            )}
          </Label>
          <InputGroup
            fullWidth
            className={`rounded-xl border border-foreground/25 shadow-none ${isMultiline ? "h-auto" : "h-12"}`}
          >
            {isMultiline ? (
              <InputGroup.TextArea
                ref={field.ref}
                rows={4}
                placeholder={inputProps.placeholder}
                className="min-w-0 px-4 py-3 text-base sm:text-base"
              />
            ) : (
              <InputGroup.Input
                ref={field.ref}
                className="min-w-0 px-4 text-base sm:text-base"
                {...inputProps}
              />
            )}
            {suffix && (
              <InputGroup.Suffix className="pe-1.5">{suffix}</InputGroup.Suffix>
            )}
          </InputGroup>
          <FieldError className="text-sm">{fieldState.error?.message}</FieldError>
          {children}
        </TextField>
      )}
    />
  );
}
