'use client';
import * as React from 'react';
import { DataTable, DataTableToolbar } from '@acme/ui';

const users = [
  { id: '1', name: 'Olivia Ray', email: 'olivia@acme.com', role: 'Admin' },
  { id: '2', name: 'Noah Hart', email: 'noah@acme.com', role: 'Editor' }
];

export function UsersManagementTemplate() {
  const [search, setSearch] = React.useState('');
  const [status, setStatus] = React.useState('all');

  return (
    <DataTable
      data={users.filter((user) => {
        const text = `${user.name} ${user.email} ${user.role}`.toLowerCase();
        const matchesSearch = text.includes(search.toLowerCase());
        const matchesStatus = status === 'all' || user.role.toLowerCase() === status;
        return matchesSearch && matchesStatus;
      })}
      toolbar={
        <DataTableToolbar
          search={search}
          onSearch={setSearch}
          status={status}
          onStatus={setStatus}
          statusOptions={[
            { value: 'all', label: 'All roles' },
            { value: 'admin', label: 'Admin' },
            { value: 'editor', label: 'Editor' }
          ]}
        />
      }
      columns={[{ accessorKey: 'name', header: 'Name' }, { accessorKey: 'email', header: 'Email' }, { accessorKey: 'role', header: 'Role' }]}
    />
  );
}
