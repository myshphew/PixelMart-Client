import type { ReactNode } from "react";

type EmptyStateProps = {
  title: string;
  description?: string;
  action?: ReactNode;
};

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    // Smaller corners in a pop-up, so they fit inside the pop-up's own.
    <div className="flex flex-col items-center nest-6 border border-dashed border-border px-6 py-16 text-center in-[[role=dialog]]:rounded-3xl">
      <p className="text-lg font-semibold">{title}</p>
      {description && <p className="mt-1 text-muted">{description}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
