"use client";

import { Button } from "@heroui/react";
import { Upload } from "lucide-react";
import { useRef, type Ref } from "react";

const areaClass =
  "h-auto w-full flex-col gap-2 rounded-xl border-2 border-dashed border-muted/50 whitespace-normal hover:border-foreground/60 md:h-auto";

const areas = {
  /** The shape every product image is shown in. */
  image: `aspect-4/3 ${areaClass}`,
  file: `py-8 ${areaClass}`,
};

type FilePickerProps = {
  label: string;
  /** The button's text. */
  action: string;
  accept: string;
  isMultiple?: boolean;
  /** Draws a dashed area to fill instead of a plain button. */
  area?: "image" | "file";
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
  area,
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
        className={area && areas[area]}
        onPress={() => input.current?.click()}
      >
        <Upload aria-hidden className={area && "size-5"} />
        {isPending ? "Uploading…" : action}
      </Button>
    </>
  );
}
