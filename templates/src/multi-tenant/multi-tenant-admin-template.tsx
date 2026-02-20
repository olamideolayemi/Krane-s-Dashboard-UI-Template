'use client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, Can, DataTable, type Role } from '@acme/ui';

const tenants = [
  { id: 'tn_001', name: 'Northline Studio', plan: 'Business', users: 62, status: 'Active' },
  { id: 'tn_002', name: 'Vega Labs', plan: 'Pro', users: 18, status: 'Active' },
  { id: 'tn_003', name: 'Atlas Retail', plan: 'Enterprise', users: 204, status: 'Trial' }
];

export function MultiTenantAdminTemplate({ currentRole = 'admin' }: { currentRole?: Role }) {
  return (
    <Can role="manager" currentRole={currentRole} fallback={<p className="text-sm text-[hsl(var(--ds-text-muted))]">Not enough permissions</p>}>
      <Card>
        <CardHeader>
          <CardTitle>Tenant management</CardTitle>
          <CardDescription>Cross-tenant controls for operations and support.</CardDescription>
        </CardHeader>
        <CardContent>
          <DataTable
            data={tenants}
            columns={[
              { accessorKey: 'id', header: 'Tenant ID' },
              { accessorKey: 'name', header: 'Name' },
              { accessorKey: 'plan', header: 'Plan' },
              { accessorKey: 'users', header: 'Users' },
              { accessorKey: 'status', header: 'Status' }
            ]}
          />
        </CardContent>
      </Card>
    </Can>
  );
}
