'use client';
import { Activity, DollarSign, Users } from 'lucide-react';
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, DataTable, StatCard, Tabs, TabsContent, TabsList, TabsTrigger } from '@acme/ui';
import { MainShell } from '../components/main-shell';

const chartData = [
  { month: 'Jan', value: 12000 },
  { month: 'Feb', value: 17000 },
  { month: 'Mar', value: 15500 },
  { month: 'Apr', value: 21500 },
  { month: 'May', value: 24800 },
  { month: 'Jun', value: 23300 }
];

const activityRows = [
  { id: 'a1', actor: 'Olivia R.', action: 'Approved invoice INV-221', time: '3m ago' },
  { id: 'a2', actor: 'Marcus L.', action: 'Invited 3 users', time: '22m ago' },
  { id: 'a3', actor: 'System', action: 'Nightly data sync complete', time: '1h ago' }
];

export default function DashboardPage() {
  return (
    <MainShell pathname="/" title="Dashboard Overview" subtitle="Enterprise admin starter with reusable widgets">
      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard label="Total Revenue" value="$248,230" delta="+12.4%" />
          <StatCard label="Active Users" value="12,431" delta="+4.2%" />
          <StatCard label="Orders" value="4,238" delta="+7.9%" />
          <Card>
            <CardHeader>
              <CardTitle className="text-sm text-[hsl(var(--ds-text-muted))]">System Health</CardTitle>
            </CardHeader>
            <CardContent className="text-2xl font-semibold">99.98%</CardContent>
          </Card>
        </div>

        <Tabs defaultValue="revenue">
          <TabsList>
            <TabsTrigger value="revenue"><DollarSign className="mr-2 h-4 w-4" />Revenue</TabsTrigger>
            <TabsTrigger value="users"><Users className="mr-2 h-4 w-4" />Users</TabsTrigger>
            <TabsTrigger value="activity"><Activity className="mr-2 h-4 w-4" />Activity</TabsTrigger>
          </TabsList>

          <TabsContent value="revenue">
            <Card>
              <CardHeader>
                <CardTitle>Revenue trend</CardTitle>
                <CardDescription>Last 6 months</CardDescription>
              </CardHeader>
              <CardContent className="h-[340px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Area dataKey="value" stroke="hsl(var(--ds-primary))" fill="hsl(var(--ds-primary)/.2)" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="users">
            <Card>
              <CardHeader>
                <CardTitle>User growth insight</CardTitle>
              </CardHeader>
              <CardContent>Plug cohort and retention charts here.</CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="activity">
            <DataTable
              data={activityRows}
              columns={[
                { accessorKey: 'actor', header: 'Actor' },
                { accessorKey: 'action', header: 'Action' },
                { accessorKey: 'time', header: 'Time' }
              ]}
            />
          </TabsContent>
        </Tabs>
      </div>
    </MainShell>
  );
}
