'use client';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Button, Card, CardContent, CardHeader, CardTitle, Input, Label, Switch, Tabs, TabsContent, TabsList, TabsTrigger, Textarea, toast } from '@acme/ui';
import { MainShell } from '../../components/main-shell';

const schema = z.object({
  company: z.string().min(2),
  supportEmail: z.string().email(),
  locale: z.string().min(2),
  notes: z.string().optional()
});

type SettingsValues = z.infer<typeof schema>;

export default function SettingsPage() {
  const form = useForm<SettingsValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      company: 'Acme Ops',
      supportEmail: 'support@acme.com',
      locale: 'en-US',
      notes: 'Enterprise tenant'
    }
  });

  return (
    <MainShell pathname="/settings" title="Settings" subtitle="Tabbed settings forms">
      <Tabs defaultValue="general">
        <TabsList>
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="billing">Billing</TabsTrigger>
        </TabsList>

        <TabsContent value="general">
          <Card>
            <CardHeader>
              <CardTitle>Organization profile</CardTitle>
            </CardHeader>
            <CardContent>
              <form className="grid gap-4 max-w-xl" onSubmit={form.handleSubmit(() => toast.success('Settings saved'))}>
                <div>
                  <Label>Company</Label>
                  <Input {...form.register('company')} />
                </div>
                <div>
                  <Label>Support email</Label>
                  <Input {...form.register('supportEmail')} />
                </div>
                <div>
                  <Label>Locale</Label>
                  <Input {...form.register('locale')} />
                </div>
                <div>
                  <Label>Notes</Label>
                  <Textarea {...form.register('notes')} />
                </div>
                <Button type="submit" className="w-fit">Save changes</Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security">
          <Card>
            <CardHeader>
              <CardTitle>Security options</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 max-w-xl">
              <div className="flex items-center justify-between rounded-md border p-3">
                <div>
                  <p className="font-medium">Require MFA</p>
                  <p className="text-sm text-[hsl(var(--ds-text-muted))]">Force multi-factor authentication for all users.</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between rounded-md border p-3">
                <div>
                  <p className="font-medium">Session timeout</p>
                  <p className="text-sm text-[hsl(var(--ds-text-muted))]">Expire inactive sessions after 30 minutes.</p>
                </div>
                <Switch />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="billing">
          <Card>
            <CardHeader>
              <CardTitle>Billing plan</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-[hsl(var(--ds-text-muted))]">
              <p>Current plan: Business</p>
              <p>Renewal date: March 24, 2026</p>
              <Button variant="outline">Manage subscription</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </MainShell>
  );
}
