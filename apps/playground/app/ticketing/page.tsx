'use client';
import * as React from 'react';
import { Badge, Card, CardContent, CardHeader, CardTitle, DataTable, FilterBar } from '@acme/ui';
import { MainShell } from '../../components/main-shell';

const tickets = [
  { id: 'T-1001', subject: 'Invoice mismatch', priority: 'High', status: 'Open', assignee: 'Ava' },
  { id: 'T-1002', subject: 'Permission issue', priority: 'Medium', status: 'In Progress', assignee: 'Noah' },
  { id: 'T-1003', subject: 'Export timeout', priority: 'High', status: 'Open', assignee: 'Olivia' },
  { id: 'T-1004', subject: 'Theme bug', priority: 'Low', status: 'Resolved', assignee: 'Marcus' }
];

export default function TicketingPage() {
  const [search, setSearch] = React.useState('');
  const [status, setStatus] = React.useState('all');
  const [date, setDate] = React.useState('');

  return (
    <MainShell pathname="/ticketing" title="Ticketing" subtitle="Support queue and incident triage">
      <div className="space-y-4">
        <FilterBar search={search} onSearch={setSearch} status={status} onStatus={setStatus} date={date} onDate={setDate} />
        <Card>
          <CardHeader><CardTitle>Support queue</CardTitle></CardHeader>
          <CardContent>
            <DataTable
              data={tickets.filter((ticket) => ticket.subject.toLowerCase().includes(search.toLowerCase()))}
              columns={[
                { accessorKey: 'id', header: 'Ticket' },
                { accessorKey: 'subject', header: 'Subject' },
                {
                  accessorKey: 'priority',
                  header: 'Priority',
                  cell: ({ row }) => {
                    const value = String(row.getValue('priority'));
                    const variant = value === 'High' ? 'danger' : value === 'Medium' ? 'warning' : 'default';
                    return <Badge variant={variant as 'default' | 'warning' | 'danger'}>{value}</Badge>;
                  }
                },
                { accessorKey: 'status', header: 'Status' },
                { accessorKey: 'assignee', header: 'Assignee' }
              ]}
            />
          </CardContent>
        </Card>
      </div>
    </MainShell>
  );
}
