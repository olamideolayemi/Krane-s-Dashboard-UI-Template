import { AppShell, Can, DataTable, EmptyState, ErrorState, FileUploader, FilterBar, Sidebar, StatCard, Stepper, Topbar, type SidebarItem } from '@acme/ui';

const items: SidebarItem[] = [
  { label: 'Dashboard', href: '#' },
  { label: 'Users', href: '#' }
];

export function MainShellPreview() {
  return <AppShell sidebar={<Sidebar items={items} activeHref="#" />} topbar={<Topbar title="Preview" />}><div className="text-sm">Shell content</div></AppShell>;
}

export { Can, DataTable, EmptyState, ErrorState, FileUploader, FilterBar, StatCard, Stepper };
