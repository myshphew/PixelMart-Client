"use client";

import { Label, ListBox, Select } from "@heroui/react";

type FilterSelectProps<T extends string> = {
  label: string;
  /** undefined means no filter. */
  value: T | undefined;
  onChange: (value: T | undefined) => void;
  options: { value: T; label: string }[];
  /** Its width. */
  className?: string;
};

const ALL = "all";

export function FilterSelect<T extends string>({
  label,
  value,
  onChange,
  options,
  className = "w-40",
}: FilterSelectProps<T>) {
  return (
    <Select
      value={value ?? ALL}
      onChange={(key) => onChange(key === ALL ? undefined : (key as T))}
      className={className}
    >
      <Label className="text-sm font-semibold">{label}</Label>
      <Select.Trigger className="min-h-11 items-center rounded-xl">
        <Select.Value />
        <Select.Indicator />
      </Select.Trigger>
      <Select.Popover>
        <ListBox>
          {[{ value: ALL, label: "All" }, ...options].map((option) => (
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
  );
}
