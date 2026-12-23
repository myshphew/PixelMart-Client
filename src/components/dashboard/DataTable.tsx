"use client";

import { Button, Skeleton, Table } from "@heroui/react";
import type { UseQueryResult } from "@tanstack/react-query";
import type { ReactNode } from "react";
import { EmptyState } from "@/components/ui/EmptyState";
import type { Page } from "@/types/account";
import { PageControls } from "./PageControls";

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

/**
 * This column stays in view when the table is wider than the screen. Not on
 * phones, where it would cover most of the table. The extra pixel hides a gap
 * browsers can leave at the edge.
 */
const ACTIONS = "Actions";
const pinned = "sm:sticky sm:-end-px sm:z-10 sm:border-s sm:border-separator";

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

  return (
    <div className={isPlaceholderData ? "opacity-60" : undefined}>
      <Table className="rounded-xl">
        <Table.ScrollContainer>
          <Table.Content aria-label={label} className="min-w-2xl">
            <Table.Header>
              {columns.map((column, index) => (
                <Table.Column
                  key={column.label}
                  isRowHeader={index === 0}
                  className={
                    column.label === ACTIONS
                      ? `${pinned} bg-surface-secondary`
                      : undefined
                  }
                >
                  {column.label}
                </Table.Column>
              ))}
            </Table.Header>
            <Table.Body>
              {data.items.map((row) => (
                <Table.Row key={getId(row)} id={getId(row)}>
                  {columns.map((column) => (
                    <Table.Cell
                      key={column.label}
                      className={
                        column.label === ACTIONS
                          ? `${pinned} bg-surface!`
                          : undefined
                      }
                    >
                      {column.render(row)}
                    </Table.Cell>
                  ))}
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Content>
        </Table.ScrollContainer>
      </Table>

      <PageControls data={data} onPageChange={onPageChange} />
    </div>
  );
}
