import type { Meta, StoryObj } from '@storybook/react';
import { Can, DataTable, EmptyState, ErrorState, FileUploader, FilterBar, MainShellPreview, StatCard, Stepper } from './admin-storybook-wrappers';

const meta: Meta = {
  title: 'Admin/Overview',
  tags: ['autodocs']
};

export default meta;
type Story = StoryObj;

export const AdminBundle: Story = {
  render: () => (
    <div className="grid gap-4 p-4">
      <MainShellPreview />
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard label="Revenue" value="$93,102" delta="+14%" />
        <StatCard label="Sessions" value="18,239" delta="+6%" />
        <StatCard label="Errors" value="12" delta="-18%" positive={false} />
      </div>
      <FilterBar search="" onSearch={() => undefined} status="all" onStatus={() => undefined} date="" onDate={() => undefined} />
      <DataTable
        data={[
          { id: '1', name: 'Olivia', role: 'Admin' },
          { id: '2', name: 'Noah', role: 'Editor' }
        ]}
        columns={[{ accessorKey: 'name', header: 'Name' }, { accessorKey: 'role', header: 'Role' }]}
      />
      <Stepper items={['Workspace', 'Security', 'Billing']} current={1} />
      <FileUploader />
      <Can role="admin" currentRole="editor" fallback={<ErrorState title="Unauthorized" description="Role is not allowed" />}>
        <div>Admin-only content</div>
      </Can>
      <EmptyState title="No records" description="Add your first record." actionLabel="Create" />
    </div>
  )
};
