import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { DataTableToolbar, KanbanBoard, toast } from '@acme/ui';

const meta: Meta<typeof DataTableToolbar> = {
  title: 'Admin/Advanced',
  component: DataTableToolbar,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: 'Advanced admin patterns for dense dashboards.\n\nCopy with `npx admin-ui add data-table-toolbar` and `npx admin-ui add kanban-board`.'
      }
    }
  }
};

export default meta;
type Story = StoryObj<typeof DataTableToolbar>;

export const Toolbar: Story = {
  render: () => {
    const [search, setSearch] = React.useState('');
    const [status, setStatus] = React.useState('all');

    return (
      <DataTableToolbar
        search={search}
        onSearch={setSearch}
        status={status}
        onStatus={setStatus}
        statusOptions={[
          { value: 'all', label: 'All statuses' },
          { value: 'active', label: 'Active' },
          { value: 'pending', label: 'Pending' }
        ]}
        onCreate={() => toast.success('Create action')}
        onExport={() => toast.success('Export action')}
      />
    );
  }
};

export const Kanban: Story = {
  render: () => (
    <KanbanBoard
      columns={[
        { id: 'todo', title: 'To do' },
        { id: 'progress', title: 'In progress' },
        { id: 'done', title: 'Done' }
      ]}
      cards={[
        { id: 'k1', title: 'Map event schema', assignee: 'Olivia', priority: 'high', columnId: 'todo' },
        { id: 'k2', title: 'Ship billing export', assignee: 'Ava', priority: 'medium', columnId: 'progress' },
        { id: 'k3', title: 'Close priority incidents', assignee: 'Marcus', priority: 'low', columnId: 'done' }
      ]}
    />
  )
};
