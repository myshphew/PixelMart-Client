"use client";

import { FieldError, Label, ListBox, Select } from "@heroui/react";
import {
  Controller,
  type Control,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";

type SelectFieldProps<T extends FieldValues> = {
  control: Control<T>;
  name: FieldPath<T>;
  label: string;
  options: { value: string; label: string }[];
};

/** A labelled dropdown connected to React Hook Form, with its error. */
export function SelectField<T extends FieldValues>({
  control,
  name,
  label,
  options,
}: SelectFieldProps<T>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <Select
          fullWidth
          placeholder="Choose one"
          value={field.value || null}
          onChange={field.onChange}
          onBlur={field.onBlur}
          isInvalid={fieldState.invalid}
          validationBehavior="aria"
        >
          <Label className="font-semibold">{label}</Label>
          <Select.Trigger
            ref={field.ref}
            className="min-h-12 items-center rounded-xl border border-foreground/25 px-4 text-base shadow-none"
          >
            <Select.Value />
            <Select.Indicator />
          </Select.Trigger>
          <FieldError className="text-sm">
            {fieldState.error?.message}
          </FieldError>
          <Select.Popover>
            <ListBox>
              {options.map((option) => (
                <ListBox.Item
                  key={option.value}
                  id={option.value}
                  textValue={option.label}
                >
                  {option.label}
                  <ListBox.ItemIndicator />
                </ListBox.Item>
              ))}
            </ListBox>
          </Select.Popover>
        </Select>
      )}
    />
  );
}
