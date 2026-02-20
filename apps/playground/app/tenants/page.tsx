'use client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, Can, DataTable } from '@acme/ui';
import { MainShell } from '../../components/main-shell';
import { useUiStore } from '../../lib/ui-store';

const tenants = [
  { id: 'tn_001', name: 'Northline Studio', plan: 'Business', users: 62, status: 'Active' },
  { id: 'tn_002', name: 'Vega Labs', plan: 'Pro', users: 18, status: 'Active' },
  { id: 'tn_003', name: 'Atlas Retail', plan: 'Enterprise', users: 204, status: 'Trial' }
];

export default function TenantsPage() {
  const role = useUiStore((state) => state.role);

  return (
    <MainShell pathname="/tenants" title="Multi-tenant Admin" subtitle="Tenant controls and global operations">
      <Can role="manager" currentRole={role} fallback={<p className="text-sm text-[hsl(var(--ds-text-muted))]">You need manager role or higher.</p>}>
        <Card>
          <CardHeader>
            <CardTitle>Tenant management</CardTitle>
            <CardDescription>Cross-tenant control panel.</CardDescription>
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
    </MainShell>
  );
}
