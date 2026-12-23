"use client";

import { Button, Skeleton } from "@heroui/react";
import type { UseQueryResult } from "@tanstack/react-query";
import type { ReactNode } from "react";
import { FormMessage } from "@/components/auth/FormMessage";
import { Dialog } from "@/components/ui/Dialog";

type DetailsDialogProps<T> = {
  title: string;
  query: UseQueryResult<T>;
  onClose: () => void;
  children: (data: T) => ReactNode;
};

/** A dialog that loads its content, with loading and error states. */
export function DetailsDialog<T>({
  title,
  query,
  onClose,
  children,
}: DetailsDialogProps<T>) {
  const { data, error, refetch } = query;

  return (
    <Dialog title={title} onClose={onClose}>
      {data ? (
        children(data)
      ) : error ? (
        <>
          <FormMessage message={error.message} />
          <Button className="mt-4" onPress={() => refetch()}>
            Try again
          </Button>
        </>
      ) : (
        <Skeleton className="h-72 rounded-xl" />
      )}
    </Dialog>
  );
}

/** Label and value pairs. Empty values are left out. */
export function Facts({ facts }: { facts: [string, ReactNode][] }) {
  return (
    <dl className="space-y-3">
      {facts
        .filter(([, value]) => value)
        .map(([label, value]) => (
          <div key={label}>
            <dt className="text-sm text-muted">{label}</dt>
            <dd className="wrap-anywhere">{value}</dd>
          </div>
        ))}
    </dl>
  );
}
