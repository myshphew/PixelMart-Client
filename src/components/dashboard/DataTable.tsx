"use client";

import { Button, Skeleton, Table } from "@heroui/react";
import type { UseQueryResult } from "@tanstack/react-query";
import type { ReactNode } from "react";
import { EmptyState } from "@/components/ui/EmptyState";
import type { Page } from "@/types/account";

type Column<T> = { label: string; render: (row: T) => ReactNode };

type DataTableProps<T> = {
  label: string;
  /** The first column names the row for screen readers. */
  columns: Column<T>[];
  query: UseQueryResult<Page<T>>;
  getId: (row: T) => string;
  emptyTitle: string;
  emptyAction?: ReactNode;
  onPageChange: (page: number) => void;
};

/** A paginated table with its loading, error and empty states. */
export function DataTable<T extends object>({
  label,
  columns,
  query,
  getId,
  emptyTitle,
  emptyAction,
  onPageChange,
}: DataTableProps<T>) {
  const { data, error, isPlaceholderData, refetch } = query;

  if (error && !data) {
    return (
      <EmptyState
        title="We couldn’t load this"
        description={error.message}
        action={<Button onPress={() => refetch()}>Try again</Button>}
      />
    );
  }
  if (!data) return <Skeleton className="h-80 rounded-xl" />;
  if (data.items.length === 0) {
    return <EmptyState title={emptyTitle} action={emptyAction} />;
  }

  const { page, totalPages, total } = data;

  return (
    <div className={isPlaceholderData ? "opacity-60" : undefined}>
      <Table className="rounded-xl">
        <Table.ScrollContainer>
          <Table.Content aria-label={label} className="min-w-2xl">
            <Table.Header>
              {columns.map((column, index) => (
                <Table.Column key={column.label} isRowHeader={index === 0}>
                  {column.label}
                </Table.Column>
              ))}
            </Table.Header>
            <Table.Body>
              {data.items.map((row) => (
                <Table.Row key={getId(row)} id={getId(row)}>
                  {columns.map((column) => (
                    <Table.Cell key={column.label}>
                      {column.render(row)}
                    </Table.Cell>
                  ))}
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Content>
        </Table.ScrollContainer>
      </Table>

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
    </div>
  );
}
