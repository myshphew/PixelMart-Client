"use client";

import { ProgressBar } from "@heroui/react";
import { useMutation } from "@tanstack/react-query";
import { FileCheck } from "lucide-react";
import { useId, useState } from "react";
import { formatFileSize } from "@/lib/format";
import { FILE_ACCEPT, uploadProductFile } from "@/lib/uploads";
import type { SellerProduct } from "@/types/product";
import { FilePicker } from "./FilePicker";
import { UploadField } from "./UploadField";

type ProductFileFieldProps = {
  /** The file a saved product already has. */
  current?: Pick<SellerProduct, "fileType" | "fileSize">;
  error?: string;
  buttonRef: (button: HTMLButtonElement | null) => void;
  onChange: (uploadId: string) => void;
  onUploading: (isUploading: boolean) => void;
};

const LABEL = "Product file";

/** The file buyers download. Its type and size are read from the file. */
export function ProductFileField({
  current,
  error,
  buttonRef,
  onChange,
  onUploading,
}: ProductFileFieldProps) {
  const messageId = useId();
  const [progress, setProgress] = useState(0);
  const [file, setFile] = useState<File>();

  const upload = useMutation({
    mutationFn: (picked: File) => uploadProductFile(picked, setProgress),
    onMutate: () => {
      setProgress(0);
      onUploading(true);
    },
    onSuccess: (uploadId, picked) => {
      setFile(picked);
      onChange(uploadId);
    },
    onSettled: () => onUploading(false),
  });

  const shown = file
    ? {
        name: file.name,
        fileType: file.name.split(".").pop() ?? "",
        fileSize: file.size,
      }
    : current && { ...current, name: "Current file" };

  return (
    <UploadField
      label={LABEL}
      hint="ZIP, PDF, PSD, AI, FIG, TTF, OTF, MP3 or MP4, up to 50 MB. Only buyers can download it."
      messageId={messageId}
      error={upload.error?.message ?? error}
    >
      {shown && !upload.isPending && (
        <div className="flex items-center gap-3 rounded-xl bg-default px-4 py-3">
          <FileCheck aria-hidden className="size-5 shrink-0" />
          <p className="min-w-0 text-sm">
            <span className="block font-semibold wrap-anywhere">
              {shown.name}
            </span>
            {shown.fileType.toUpperCase()}, {formatFileSize(shown.fileSize)}
          </p>
        </div>
      )}
      {upload.isPending && (
        <ProgressBar aria-label="Uploading the product file" value={progress}>
          <ProgressBar.Output />
          <ProgressBar.Track>
            <ProgressBar.Fill />
          </ProgressBar.Track>
        </ProgressBar>
      )}
      <FilePicker
        label={LABEL}
        action={shown ? "Replace" : "Upload"}
        area={shown ? undefined : "file"}
        accept={FILE_ACCEPT}
        isPending={upload.isPending}
        buttonRef={buttonRef}
        describedBy={messageId}
        onPick={([picked]) => upload.mutate(picked)}
      />
    </UploadField>
  );
}
