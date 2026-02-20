'use client';
import * as React from 'react';
import { DataTable, DataTableToolbar, DatePicker } from '@acme/ui';

const rows = [
  { id: 'ord_1', customer: 'Northline', amount: '$1200', status: 'paid', date: '2026-02-18' },
  { id: 'ord_2', customer: 'Vega Labs', amount: '$930', status: 'pending', date: '2026-02-19' }
];

export function OrdersManagementTemplate() {
  const [search, setSearch] = React.useState('');
  const [status, setStatus] = React.useState('all');
  const [date, setDate] = React.useState<Date | undefined>();

  const filtered = rows.filter((row) => {
    const matchesSearch = row.customer.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = status === 'all' || row.status === status;
    const matchesDate = !date || row.date === date.toISOString().slice(0, 10);
    return matchesSearch && matchesStatus && matchesDate;
  });

  return (
    <div className="space-y-3">
      <div className="max-w-xs">
        <DatePicker value={date} onChange={setDate} placeholder="Filter by date" />
      </div>
      <DataTable
        data={filtered}
        toolbar={
          <DataTableToolbar
            search={search}
            onSearch={setSearch}
            status={status}
            onStatus={setStatus}
            statusOptions={[
              { value: 'all', label: 'All statuses' },
              { value: 'paid', label: 'Paid' },
              { value: 'pending', label: 'Pending' }
            ]}
          />
        }
        columns={[{ accessorKey: 'id', header: 'Order ID' }, { accessorKey: 'customer', header: 'Customer' }, { accessorKey: 'amount', header: 'Amount' }, { accessorKey: 'status', header: 'Status' }]}
      />
    </div>
  );
}
