'use client';
import { Button, Input, Label, Tabs, TabsContent, TabsList, TabsTrigger, Textarea } from '@acme/ui';

export function SettingsTemplate() {
  return (
    <Tabs defaultValue="general" className="space-y-4">
      <TabsList>
        <TabsTrigger value="general">General</TabsTrigger>
        <TabsTrigger value="security">Security</TabsTrigger>
      </TabsList>

      <TabsContent value="general" className="space-y-3 max-w-xl">
        <div><Label>Company</Label><Input defaultValue="Acme Ops" /></div>
        <div><Label>Support Email</Label><Input defaultValue="support@acme.com" /></div>
        <div><Label>Notes</Label><Textarea defaultValue="Enterprise tenant" /></div>
        <Button>Save</Button>
      </TabsContent>

      <TabsContent value="security">
        <p className="text-sm text-[hsl(var(--ds-text-muted))]">Add MFA, session and API key controls here.</p>
      </TabsContent>
    </Tabs>
  );
}
