"use client";

import { Button } from "@heroui/react";
import type { Page } from "@/types/account";

type PageControlsProps = {
  data: Page<unknown>;
  onPageChange: (page: number) => void;
};

/** How many there are, with Previous and Next when they need more pages. */
export function PageControls({ data, onPageChange }: PageControlsProps) {
  const { page, totalPages, total } = data;

  return (
    <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
      <p aria-live="polite" className="text-sm text-muted">
        {total} in total, page {page} of {totalPages}
      </p>
      {totalPages > 1 && (
        <div className="flex gap-2">
          <Button
            variant="outline"
            isDisabled={page <= 1}
            onPress={() => onPageChange(page - 1)}
          >
            Previous
          </Button>
          <Button
            variant="outline"
            isDisabled={page >= totalPages}
            onPress={() => onPageChange(page + 1)}
          >
            Next
          </Button>
        </div>
      )}
    </div>
  );
}
