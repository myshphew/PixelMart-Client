import type { ReactNode } from "react";

type UploadFieldProps = {
  label: string;
  hint: string;
  /** Links the hint and error to the button. */
  messageId: string;
  error?: string;
  children: ReactNode;
};

/** The label, hint and error around something to upload. */
export function UploadField({
  label,
  hint,
  messageId,
  error,
  children,
}: UploadFieldProps) {
  return (
    <div role="group" aria-label={label}>
      <p className="text-sm font-semibold">{label}</p>
      <div id={messageId}>
        <p className="mt-1 text-sm text-pretty text-muted">{hint}</p>
        <p role="alert" className="text-sm text-danger">
          {error}
        </p>
      </div>
      <div className="mt-3 space-y-3">{children}</div>
    </div>
  );
}
