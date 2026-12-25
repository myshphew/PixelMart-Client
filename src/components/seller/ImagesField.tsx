"use client";

import { Button } from "@heroui/react";
import { useMutation } from "@tanstack/react-query";
import { X } from "lucide-react";
import Image from "next/image";
import { useEffect, useId, useRef } from "react";
import { IMAGE_ACCEPT, uploadImage } from "@/lib/uploads";
import { FilePicker } from "./FilePicker";
import { UploadField } from "./UploadField";

const columns = "grid grid-cols-2 gap-3 sm:grid-cols-3";

type ImagesFieldProps = {
  label: string;
  hint: string;
  images: string[];
  max: number;
  /** The form's error for this field. */
  error?: string;
  buttonRef: (button: HTMLButtonElement | null) => void;
  /** Gets the current images, as several uploads can finish in any order. */
  onChange: (update: (images: string[]) => string[]) => void;
  onUploading: (isUploading: boolean) => void;
};

/** Uploads images as soon as they are picked, and shows them. */
export function ImagesField({
  label,
  hint,
  images,
  max,
  error,
  buttonRef,
  onChange,
  onUploading,
}: ImagesFieldProps) {
  const messageId = useId();
  const room = max - images.length;
  const isEmpty = images.length === 0;
  const isSingle = max === 1;
  const list = useRef<HTMLUListElement>(null);
  const focused = useRef<Element>(null);

  // The last image takes the upload button's place, so the list gets its focus.
  useEffect(() => {
    if (focused.current && !focused.current.isConnected) list.current?.focus();
    focused.current = null;
  }, [images.length]);

  const upload = useMutation({
    mutationFn: async (files: File[]) => {
      if (max > 1 && files.length > room) {
        throw new Error(`You can add ${room} more. Pick fewer images.`);
      }
      // One after another, so they keep the order they were picked in.
      for (const file of files) {
        const url = await uploadImage(file);
        focused.current = document.activeElement;
        onChange((current) => (max === 1 ? [url] : [...current, url]));
      }
    },
    onMutate: () => onUploading(true),
    onSettled: () => onUploading(false),
  });

  const picker = {
    label,
    accept: IMAGE_ACCEPT,
    isMultiple: !isSingle,
    isPending: upload.isPending,
    buttonRef,
    describedBy: messageId,
    onPick: upload.mutate,
  };

  return (
    <UploadField
      label={label}
      hint={hint}
      messageId={messageId}
      error={upload.error?.message ?? error}
    >
      {!(isSingle && isEmpty) && (
        <ul
          ref={list}
          tabIndex={-1}
          className={`rounded-xl outline-offset-4 focus-visible:outline-2 focus-visible:outline-focus ${columns}`}
        >
          {images.map((src, index) => (
            <li key={src} className="relative">
              <Image
                src={src}
                alt={`${label}, image ${index + 1}`}
                width={320}
                height={240}
                className="aspect-4/3 w-full rounded-xl bg-default object-cover"
              />
              <Button
                isIconOnly
                size="sm"
                variant="secondary"
                aria-label={`Remove image ${index + 1}: ${label}`}
                onPress={() =>
                  onChange((current) => current.filter((url) => url !== src))
                }
                className="absolute top-1 right-1 rounded-lg bg-surface text-foreground"
              >
                <X aria-hidden />
              </Button>
            </li>
          ))}
          {!isSingle && room > 0 && (
            <li>
              <FilePicker
                {...picker}
                action={isEmpty ? "Upload" : "Add more"}
                area="image"
              />
            </li>
          )}
        </ul>
      )}
      {/* One button for both states, so it keeps the focus after an upload. */}
      {isSingle && (
        <div className={isEmpty ? columns : undefined}>
          <FilePicker
            {...picker}
            action={isEmpty ? "Upload" : "Replace"}
            area={isEmpty ? "image" : undefined}
          />
        </div>
      )}
    </UploadField>
  );
}
