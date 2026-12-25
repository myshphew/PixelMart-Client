"use client";

import { Button } from "@heroui/react";
import { Eye, EyeOff } from "lucide-react";
import { useState, type ComponentProps } from "react";
import type { FieldValues } from "react-hook-form";
import { FormField } from "@/components/ui/FormField";

type PasswordFieldProps<T extends FieldValues> = Omit<
  ComponentProps<typeof FormField<T>>,
  "type" | "label" | "suffix"
>;

export function PasswordField<T extends FieldValues>(
  props: PasswordFieldProps<T>,
) {
  const [isVisible, setIsVisible] = useState(false);
  const Icon = isVisible ? EyeOff : Eye;

  return (
    // The blocks beside the form look away while someone is in here.
    <div data-password>
      <FormField
        {...props}
        label="Password"
        type={isVisible ? "text" : "password"}
        suffix={
          <Button
            isIconOnly
            variant="ghost"
            aria-label={isVisible ? "Hide password" : "Show password"}
            onPress={() => setIsVisible(!isVisible)}
            className="size-10 rounded-lg md:size-10"
          >
            <Icon />
          </Button>
        }
      />
    </div>
  );
}
