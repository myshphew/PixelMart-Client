"use client";

import { Button } from "@heroui/react";
import { useState } from "react";
import { DataTable } from "@/components/dashboard/DataTable";
import { FilterSelect } from "@/components/dashboard/FilterSelect";
import { StatusChip } from "@/components/dashboard/StatusChip";
import { usePagedList } from "@/hooks/usePagedList";
import { formatLocalDate } from "@/lib/format";
import type { ApplicationRow } from "@/types/account";
import { ReviewApplicationDialog } from "./ReviewApplicationDialog";

export function ApplicationsTable() {
  const { query, filters, setFilter, setPage } = usePagedList<ApplicationRow>(
    "admin",
    "/seller-applications",
    { status: "pending" },
  );
  const [selected, setSelected] = useState<ApplicationRow>();

  return (
    <>
      <div className="mb-6">
        <FilterSelect
          label="Status"
          value={filters.status}
          onChange={(status) => setFilter("status", status)}
          options={[
            { value: "pending", label: "Pending" },
            { value: "approved", label: "Approved" },
            { value: "rejected", label: "Rejected" },
          ]}
        />
      </div>

      <DataTable
        label="Seller applications"
        query={query}
        getId={(row) => row.userId}
        onOpen={setSelected}
        emptyTitle={
          filters.status === "pending"
            ? "No applications to review"
            : "No applications match"
        }
        onPageChange={setPage}
        columns={[
          {
            label: "Applicant",
            render: ({ name, email }) => (
              <>
                <span className="block font-semibold">{name}</span>
                <span className="whitespace-nowrap text-muted">{email}</span>
              </>
            ),
            onPhones: {
              label: "Applicant",
              render: ({ name, email, application }) => (
                <>
                  <span className="block font-semibold wrap-anywhere">
                    {application.storeName}
                  </span>
                  <span className="mt-1 block wrap-anywhere text-muted">
                    {name}
                  </span>
                  <span className="block wrap-anywhere text-muted">{email}</span>
                  <span className="block text-muted">
                    {formatLocalDate(application.submittedAt)}
                  </span>
                </>
              ),
            },
          },
          {
            label: "Store",
            onPhones: "hidden",
            render: ({ application }) => application.storeName,
          },
          {
            label: "Submitted",
            onPhones: "hidden",
            render: ({ application }) => (
              <span className="whitespace-nowrap">
                {formatLocalDate(application.submittedAt)}
              </span>
            ),
          },
          {
            label: "Status",
            render: ({ application }) => (
              <StatusChip status={application.status} />
            ),
          },
          {
            label: "Actions",
            onPhones: "hidden",
            render: (row) => (
              <Button
                size="sm"
                variant="outline"
                aria-label={`View ${row.application.storeName}`}
                onPress={() => setSelected(row)}
              >
                {row.application.status === "pending" ? "Review" : "View"}
              </Button>
            ),
          },
        ]}
      />

      {selected && (
        <ReviewApplicationDialog
          row={selected}
          onClose={() => setSelected(undefined)}
        />
      )}
    </>
  );
}
