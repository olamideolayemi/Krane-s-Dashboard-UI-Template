'use client';
import { Card, CardContent, CardHeader, CardTitle, StatCard } from '@acme/ui';

export function DashboardOverviewTemplate() {
  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-4">
        <StatCard label="Revenue" value="$84,200" delta="+9%" />
        <StatCard label="Users" value="12,004" delta="+4%" />
        <StatCard label="Orders" value="1,240" delta="+6%" />
        <StatCard label="Churn" value="2.3%" delta="-0.2%" positive={false} />
      </div>
      <Card>
        <CardHeader><CardTitle>Recent activity</CardTitle></CardHeader>
        <CardContent className="text-sm text-[hsl(var(--ds-text-muted))]">Drop in chart and feed components here.</CardContent>
      </Card>
    </div>
  );
}
