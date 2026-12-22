"use client";

import { Button, SearchField } from "@heroui/react";
import { useState } from "react";
import { DataTable } from "@/components/dashboard/DataTable";
import { FilterSelect } from "@/components/dashboard/FilterSelect";
import { StatusChip } from "@/components/dashboard/StatusChip";
import { usePagedList } from "@/hooks/usePagedList";
import { formatLocalDate } from "@/lib/format";
import { roleLabels, ROLES } from "@/lib/roles";
import type { UserRow } from "@/types/account";
import { ManageUserDialog } from "./ManageUserDialog";

export function UsersTable() {
  const { query, filters, setFilter, setPage } = usePagedList<UserRow>("admin", "/users");
  const [selected, setSelected] = useState<UserRow>();

  return (
    <>
      <div className="mb-6 flex flex-wrap items-end gap-4">
        <SearchField
          aria-label="Search users by name or email"
          onSubmit={(value) => setFilter("search", value)}
          onClear={() => setFilter("search", undefined)}
          className="w-full sm:w-72"
        >
          <SearchField.Group className="h-11 rounded-xl">
            <SearchField.SearchIcon />
            <SearchField.Input placeholder="Name or email, then Enter" />
            <SearchField.ClearButton />
          </SearchField.Group>
        </SearchField>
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
        emptyTitle="No users match"
        onPageChange={setPage}
        columns={[
          {
            label: "Name",
            render: ({ name }) => <span className="font-semibold">{name}</span>,
          },
          { label: "Email", render: ({ email }) => email },
          { label: "Role", render: ({ role }) => roleLabels[role] },
          {
            label: "Status",
            render: ({ status }) => <StatusChip status={status} />,
          },
          {
            label: "Registered",
            render: ({ createdAt }) => formatLocalDate(createdAt),
          },
          {
            label: "Actions",
            render: (user) => (
              <Button
                size="sm"
                variant="outline"
                aria-label={`Manage ${user.name}`}
                onPress={() => setSelected(user)}
              >
                Manage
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
