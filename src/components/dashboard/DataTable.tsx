"use client";

import {
  Button,
  Skeleton,
  Table,
  useScrollShadow,
  type ScrollShadowVisibility,
} from "@heroui/react";
import type { UseQueryResult } from "@tanstack/react-query";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import {
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
  type RefObject,
} from "react";
import { EmptyState } from "@/components/ui/EmptyState";
import type { Page } from "@/types/account";
import { PageControls } from "./PageControls";

type Column<T> = {
  label: string;
  render: (row: T) => ReactNode;
  /** Money and counts line up on the right. */
  isNumber?: boolean;
  /**
   * Lets a table fit on a phone instead of scrolling: leave the column out, or
   * show other content that covers for the ones left out.
   */
  onPhones?: "hidden" | { label: string; render: (row: T) => ReactNode };
};

type RowsProps<T> = {
  label: string;
  /** The first column names the row for screen readers. */
  columns: Column<T>[];
  getId: (row: T) => string;
  /**
   * Where a row's details are: a page or a dialog. On phones the first column
   * opens it, as the Actions column isn’t shown there.
   */
  getHref?: (row: T) => string;
  onOpen?: (row: T) => void;
};

type DataTableProps<T> = RowsProps<T> & {
  query: UseQueryResult<Page<T>>;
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
const pinned = "sm:sticky sm:-end-px sm:z-10";

/**
 * Its cells can't be see-through, as others scroll under them. These are the
 * solid versions of the row's two backgrounds.
 */
const pinnedCell =
  "bg-surface! in-[tr:hover]:bg-[color-mix(in_oklab,var(--surface)_40%,var(--surface-secondary))]!";

/** Shows that more columns are hidden: beside Actions, or at the edge on phones. */
const shade = "bg-linear-to-l from-black/12 to-transparent dark:from-black/45";
const pinnedShade =
  "sm:before:pointer-events-none sm:before:absolute sm:before:inset-y-0 sm:before:end-full sm:before:w-5 sm:before:bg-linear-to-l sm:before:from-black/12 sm:before:to-transparent dark:sm:before:from-black/45";

/** The styles round the last cell, which can be a hidden one on phones. */
const phoneCorners =
  "max-sm:in-[tr:first-child]:rounded-se-(--radius-2xl) max-sm:in-[tr:last-child]:rounded-ee-(--radius-2xl)";

/**
 * Lets Tab go through the buttons in every row. The table would take it from
 * the first row straight past the last.
 */
function tabThroughRows(event: KeyboardEvent<HTMLElement>) {
  // A dialog opened from a row is outside the table, and handles Tab itself.
  const isInTable = event.currentTarget.contains(event.target as Node);
  if (event.key === "Tab" && isInTable) event.stopPropagation();
}

/** A paginated table with its loading, error and empty states. */
export function DataTable<T extends object>({
  query,
  emptyTitle,
  emptyAction,
  onPageChange,
  ...rows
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
  if (!data) return <Skeleton className="h-80 nest-1/3xl" />;
  if (data.items.length === 0) {
    return <EmptyState title={emptyTitle} action={emptyAction} />;
  }

  return (
    <div className={isPlaceholderData ? "opacity-60" : undefined}>
      <Rows items={data.items} {...rows} />
      <PageControls data={data} onPageChange={onPageChange} />
    </div>
  );
}

function Rows<T extends object>({
  items,
  label,
  columns,
  getId,
  getHref,
  onOpen,
}: RowsProps<T> & { items: T[] }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState<ScrollShadowVisibility>("none");
  useScrollShadow({
    // The hook waits until the element exists.
    containerRef: scrollRef as RefObject<HTMLDivElement>,
    orientation: "horizontal",
    offset: 0,
    visibility: "auto",
    isEnabled: true,
    onVisibilityChange: setHidden,
  });
  const hasMore = hidden === "right" || hidden === "both";
  const pinnedClass = hasMore ? `${pinned} ${pinnedShade}` : pinned;
  const fitsPhones = columns.some(({ onPhones }) => onPhones);
  const lastOnPhones = columns.findLastIndex(
    ({ onPhones }) => onPhones !== "hidden",
  );

  return (
    <Table className="nest-1/3xl" onKeyDownCapture={tabThroughRows}>
      <Table.ScrollContainer ref={scrollRef}>
        <Table.Content
          aria-label={label}
          className={fitsPhones ? "sm:min-w-2xl" : "min-w-2xl"}
        >
          <Table.Header>
            {columns.map((column, index) => (
              <Table.Column
                key={column.label}
                isRowHeader={index === 0}
                className={`${
                  column.label === ACTIONS
                    ? `${pinnedClass} w-px bg-surface-secondary pe-3`
                    : `whitespace-nowrap ${column.isNumber ? "text-end" : ""}`
                } ${column.onPhones === "hidden" ? "max-sm:hidden" : ""} ${
                  index === lastOnPhones
                    ? "max-sm:w-px max-sm:after:hidden"
                    : ""
                }`}
              >
                <ForScreen
                  phone={isObject(column.onPhones) && column.onPhones.label}
                >
                  {column.label}
                </ForScreen>
              </Table.Column>
            ))}
          </Table.Header>
          {/* The corner cells read this. Actions stays narrow, with 12px on every
              side of its buttons, so their 12px corners add up to 24px. */}
          <Table.Body className="[--radius-2xl:var(--radius-3xl)]">
            {items.map((row) => (
              <Table.Row key={getId(row)} id={getId(row)}>
                {columns.map((column, index) => (
                  <Table.Cell
                    key={column.label}
                    className={`in-[tr:last-child]:border-b-0 ${
                      column.label === ACTIONS
                        ? `${pinnedClass} ${pinnedCell} pe-3`
                        : column.isNumber
                          ? "text-end"
                          : ""
                    } ${column.onPhones === "hidden" ? "max-sm:hidden" : ""} ${
                      index === lastOnPhones ? phoneCorners : ""
                    }`}
                  >
                    {index === 0 && (getHref || onOpen) ? (
                      <>
                        <span className="max-sm:hidden">
                          {column.render(row)}
                        </span>
                        <RowOpener
                          href={getHref?.(row)}
                          onOpen={() => onOpen?.(row)}
                        >
                          {isObject(column.onPhones)
                            ? column.onPhones.render(row)
                            : column.render(row)}
                        </RowOpener>
                      </>
                    ) : (
                      <ForScreen
                        phone={
                          isObject(column.onPhones) &&
                          column.onPhones.render(row)
                        }
                      >
                        {column.render(row)}
                      </ForScreen>
                    )}
                  </Table.Cell>
                ))}
              </Table.Row>
            ))}
          </Table.Body>
        </Table.Content>
      </Table.ScrollContainer>
      {hasMore && (
        <span
          aria-hidden
          className={`pointer-events-none absolute inset-y-0 end-0 z-10 w-8 sm:hidden ${shade}`}
        />
      )}
    </Table>
  );
}

const isObject = <T extends object>(value?: T | string): value is T =>
  typeof value === "object";

type ForScreenProps = {
  /** Shown on phones in place of the children. */
  phone: ReactNode;
  children: ReactNode;
};

function ForScreen({ phone, children }: ForScreenProps) {
  if (!phone) return children;
  return (
    <>
      <div className="max-sm:hidden">{children}</div>
      <div className="sm:hidden">{phone}</div>
    </>
  );
}

type RowOpenerProps = {
  /** Without a page to go to, it opens a dialog. */
  href?: string;
  onOpen: () => void;
  children: ReactNode;
};

/** The first cell as a link or button, on phones only. */
function RowOpener({ href, onOpen, children }: RowOpenerProps) {
  const className =
    "-my-1 flex min-h-11 w-full cursor-pointer items-center justify-between gap-2 rounded-lg text-start focus-visible:outline-2 focus-visible:outline-focus sm:hidden";
  const content = (
    <>
      <span className="min-w-24">
        <span className="sr-only">View </span>
        {children}
      </span>
      <ChevronRight aria-hidden className="size-4 shrink-0 text-muted" />
    </>
  );

  return href ? (
    <Link href={href} className={className}>
      {content}
    </Link>
  ) : (
    <button type="button" onClick={onOpen} className={className}>
      {content}
    </button>
  );
}
