'use client';
import * as React from 'react';
import { Badge, Card, CardContent, CardHeader, CardTitle, DataTable, DataTableToolbar, DatePicker } from '@acme/ui';
import { MainShell } from '../../components/main-shell';

const allRows = [
  { id: 'o1', customer: 'Northline Studio', amount: '$2,340', status: 'paid', date: '2026-02-17' },
  { id: 'o2', customer: 'Vega Labs', amount: '$1,120', status: 'pending', date: '2026-02-18' },
  { id: 'o3', customer: 'Alpine Retail', amount: '$780', status: 'failed', date: '2026-02-18' },
  { id: 'o4', customer: 'Pixelpoint', amount: '$4,830', status: 'paid', date: '2026-02-19' }
];

export default function OrdersPage() {
  const [search, setSearch] = React.useState('');
  const [status, setStatus] = React.useState('all');
  const [date, setDate] = React.useState<Date | undefined>();

  const rows = allRows.filter((row) => {
    const matchesSearch = row.customer.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = status === 'all' || row.status === status;
    const matchesDate = !date || row.date === date.toISOString().slice(0, 10);
    return matchesSearch && matchesStatus && matchesDate;
  });

  return (
    <MainShell pathname="/orders" title="Orders & Transactions" subtitle="Filterable table + detail summary">
      <div className="space-y-4">
        <DataTable
          data={rows}
          toolbar={
            <DataTableToolbar
              search={search}
              onSearch={setSearch}
              status={status}
              onStatus={setStatus}
              statusOptions={[
                { value: 'all', label: 'All statuses' },
                { value: 'paid', label: 'Paid' },
                { value: 'pending', label: 'Pending' },
                { value: 'failed', label: 'Failed' }
              ]}
            />
          }
          columns={[
            { accessorKey: 'id', header: 'Order ID' },
            { accessorKey: 'customer', header: 'Customer' },
            { accessorKey: 'amount', header: 'Amount' },
            {
              accessorKey: 'status',
              header: 'Status',
              cell: ({ row }) => {
                const statusValue = String(row.getValue('status'));
                const variant = statusValue === 'paid' ? 'success' : statusValue === 'pending' ? 'warning' : 'danger';
                return <Badge variant={variant as 'success' | 'warning' | 'danger'}>{statusValue}</Badge>;
              }
            }
          ]}
        />

        <Card>
          <CardHeader>
            <CardTitle>Details panel</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-[hsl(var(--ds-text-muted))]">
            <p>Connect row click state to render full transaction details here.</p>
            <div className="max-w-xs">
              <DatePicker value={date} onChange={setDate} placeholder="Filter by settlement date" />
            </div>
          </CardContent>
        </Card>
      </div>
    </MainShell>
  );
}
