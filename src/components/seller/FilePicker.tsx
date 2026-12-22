"use client";

import { Button } from "@heroui/react";
import { Upload } from "lucide-react";
import { useRef, type Ref } from "react";

type FilePickerProps = {
  label: string;
  /** The button's text. */
  action: string;
  accept: string;
  isMultiple?: boolean;
  isPending: boolean;
  /** Lets the form focus the button when the field has an error. */
  buttonRef?: Ref<HTMLButtonElement>;
  describedBy?: string;
  onPick: (files: File[]) => void;
};

/** A button that opens the computer's file window. */
export function FilePicker({
  label,
  action,
  accept,
  isMultiple = false,
  isPending,
  buttonRef,
  describedBy,
  onPick,
}: FilePickerProps) {
  const input = useRef<HTMLInputElement>(null);

  return (
    <>
      <input
        ref={input}
        type="file"
        hidden
        accept={accept}
        multiple={isMultiple}
        onChange={({ target }) => {
          const files = [...(target.files ?? [])];
          // So that picking the same file again still counts as a change.
          target.value = "";
          if (files.length > 0) onPick(files);
        }}
      />
      <Button
        ref={buttonRef}
        variant="outline"
        aria-label={`${action}: ${label}`}
        aria-describedby={describedBy}
        isPending={isPending}
        onPress={() => input.current?.click()}
      >
        <Upload aria-hidden />
        {isPending ? "Uploading…" : action}
      </Button>
    </>
  );
}
