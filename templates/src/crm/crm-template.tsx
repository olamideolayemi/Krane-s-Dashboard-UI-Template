'use client';
import { Card, CardContent, CardHeader, CardTitle, DataTable, FilterBar, KanbanBoard, StatCard } from '@acme/ui';
import * as React from 'react';

const leads = [
  { id: 'l1', name: 'Northline Studio', owner: 'Olivia', stage: 'Qualified', value: '$18,000' },
  { id: 'l2', name: 'Vega Labs', owner: 'Marcus', stage: 'Proposal', value: '$9,500' },
  { id: 'l3', name: 'Pixelpoint', owner: 'Ava', stage: 'Negotiation', value: '$22,300' }
];

const boardColumns = [
  { id: 'new', title: 'New' },
  { id: 'qualified', title: 'Qualified' },
  { id: 'proposal', title: 'Proposal' }
];

const boardCards = [
  { id: 'c1', title: 'Northline expansion', assignee: 'Olivia', priority: 'high' as const, columnId: 'qualified' },
  { id: 'c2', title: 'Vega renewal', assignee: 'Marcus', priority: 'medium' as const, columnId: 'proposal' },
  { id: 'c3', title: 'Atlas onboarding', assignee: 'Ava', priority: 'low' as const, columnId: 'new' }
];

export function CrmTemplate() {
  const [search, setSearch] = React.useState('');
  const [status, setStatus] = React.useState('all');
  const [date, setDate] = React.useState('');

  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-4">
        <StatCard label="Pipeline" value="$428,300" delta="+6.2%" />
        <StatCard label="Open deals" value="48" delta="+3.1%" />
        <StatCard label="Win rate" value="37%" delta="+1.4%" />
        <StatCard label="Avg cycle" value="22 days" delta="-8%" positive={false} />
      </div>

      <FilterBar search={search} onSearch={setSearch} status={status} onStatus={setStatus} date={date} onDate={setDate} />

      <Card>
        <CardHeader>
          <CardTitle>Lead pipeline</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable
            data={leads.filter((lead) => lead.name.toLowerCase().includes(search.toLowerCase()))}
            columns={[
              { accessorKey: 'name', header: 'Account' },
              { accessorKey: 'owner', header: 'Owner' },
              { accessorKey: 'stage', header: 'Stage' },
              { accessorKey: 'value', header: 'Deal Value' }
            ]}
          />
        </CardContent>
      </Card>

      <KanbanBoard columns={boardColumns} cards={boardCards} />
    </div>
  );
}
