"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@heroui/react";
import { useForm } from "react-hook-form";
import { FormField } from "@/components/ui/FormField";
import { reasonSchema } from "./reason-schema";

type RejectFormProps = {
  isDisabled: boolean;
  onReject: (reason: string) => void;
};

export function RejectForm({ isDisabled, onReject }: RejectFormProps) {
  const { control, handleSubmit } = useForm({
    resolver: zodResolver(reasonSchema),
    defaultValues: { reason: "" },
  });

  return (
    <form
      noValidate
      onSubmit={handleSubmit(({ reason }) => onReject(reason))}
      className="space-y-3"
    >
      <FormField
        control={control}
        name="reason"
        label="Reason for rejection"
        isMultiline
      />
      <Button type="submit" variant="danger" fullWidth isDisabled={isDisabled}>
        Reject
      </Button>
    </form>
  );
}
