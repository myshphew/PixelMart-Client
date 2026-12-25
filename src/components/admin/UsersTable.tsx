"use client";

import { Button } from "@heroui/react";
import { useState } from "react";
import { DataTable } from "@/components/dashboard/DataTable";
import { FilterSelect } from "@/components/dashboard/FilterSelect";
import { SearchBox } from "@/components/dashboard/SearchBox";
import { StatusChip } from "@/components/dashboard/StatusChip";
import { usePagedList } from "@/hooks/usePagedList";
import { formatLocalDate } from "@/lib/format";
import { roleLabels, ROLES } from "@/lib/roles";
import type { UserRow } from "@/types/account";
import { ManageUserDialog } from "./ManageUserDialog";

export function UsersTable() {
  const { query, filters, setFilter, setPage } = usePagedList<UserRow>(
    "admin",
    "/users",
    { search: undefined, role: undefined, status: undefined },
  );
  const [selected, setSelected] = useState<UserRow>();

  return (
    <>
      <div className="mb-6 flex flex-wrap items-end gap-4">
        <SearchBox
          value={filters.search}
          placeholder="Name or email, then Enter"
          onSearch={(value) => setFilter("search", value)}
        />
        <FilterSelect
          label="Role"
          value={filters.role}
          onChange={(role) => setFilter("role", role)}
          options={ROLES.map((role) => ({ value: role, label: roleLabels[role] }))}
        />
        <FilterSelect
          label="Status"
          value={filters.status}
          onChange={(status) => setFilter("status", status)}
          options={[
            { value: "active", label: "Active" },
            { value: "blocked", label: "Blocked" },
          ]}
        />
      </div>

      <DataTable
        label="Users"
        query={query}
        getId={(user) => user.id}
        onOpen={setSelected}
        emptyTitle="No users match"
        onPageChange={setPage}
        columns={[
          {
            label: "Name",
            render: ({ name }) => <span className="font-semibold">{name}</span>,
            onPhones: {
              label: "User",
              render: ({ name, email, role, createdAt }) => (
                <>
                  <span className="block font-semibold wrap-anywhere">
                    {name}
                  </span>
                  <span className="mt-1 block wrap-anywhere text-muted">
                    {email}
                  </span>
                  <span className="block text-muted">
                    {roleLabels[role]}, {formatLocalDate(createdAt)}
                  </span>
                </>
              ),
            },
          },
          {
            label: "Email",
            onPhones: "hidden",
            render: ({ email }) => (
              <span className="whitespace-nowrap">{email}</span>
            ),
          },
          {
            label: "Role",
            onPhones: "hidden",
            render: ({ role }) => roleLabels[role],
          },
          {
            label: "Status",
            render: ({ status }) => <StatusChip status={status} />,
          },
          {
            label: "Registered",
            onPhones: "hidden",
            render: ({ createdAt }) => (
              <span className="whitespace-nowrap">
                {formatLocalDate(createdAt)}
              </span>
            ),
          },
          {
            label: "Actions",
            onPhones: "hidden",
            render: (user) => (
              <Button
                size="sm"
                variant="outline"
                aria-label={`View details of ${user.name}`}
                onPress={() => setSelected(user)}
              >
                View details
              </Button>
            ),
          },
        ]}
      />

      {selected && (
        <ManageUserDialog
          user={selected}
          onClose={() => setSelected(undefined)}
        />
      )}
    </>
  );
}
