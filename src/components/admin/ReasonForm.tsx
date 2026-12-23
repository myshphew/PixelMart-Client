"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@heroui/react";
import { useForm } from "react-hook-form";
import { FormField } from "@/components/ui/FormField";
import { reasonSchema } from "./reason-schema";

type ReasonFormProps = {
  label?: string;
  submitLabel?: string;
  isDisabled: boolean;
  onSubmit: (reason: string) => void;
};

/** For rejecting or removing something, which always needs a reason. */
export function ReasonForm({
  label = "Reason for rejection",
  submitLabel = "Reject",
  isDisabled,
  onSubmit,
}: ReasonFormProps) {
  const { control, handleSubmit } = useForm({
    resolver: zodResolver(reasonSchema),
    defaultValues: { reason: "" },
  });

  return (
    <form
      noValidate
      onSubmit={handleSubmit(({ reason }) => onSubmit(reason))}
      className="space-y-3"
    >
      <FormField control={control} name="reason" label={label} isMultiline />
      <Button type="submit" variant="danger" fullWidth isDisabled={isDisabled}>
        {submitLabel}
      </Button>
    </form>
  );
}
