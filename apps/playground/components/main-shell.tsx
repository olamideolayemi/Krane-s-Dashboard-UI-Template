'use client';
import * as React from 'react';
import { AppShell, Sidebar, Topbar, type SidebarItem } from '@acme/ui';
import { Building2, ChartBar, Home, LifeBuoy, Settings, ShoppingCart, Users } from 'lucide-react';

const navItems: SidebarItem[] = [
  { label: 'Dashboard', href: '/', icon: <Home className="h-4 w-4" /> },
  { label: 'CRM', href: '/crm', icon: <Building2 className="h-4 w-4" /> },
  { label: 'Analytics', href: '/analytics', icon: <ChartBar className="h-4 w-4" /> },
  { label: 'Ticketing', href: '/ticketing', icon: <LifeBuoy className="h-4 w-4" /> },
  { label: 'Tenants', href: '/tenants', icon: <Building2 className="h-4 w-4" /> },
  { label: 'Users', href: '/users', icon: <Users className="h-4 w-4" /> },
  { label: 'Orders', href: '/orders', icon: <ShoppingCart className="h-4 w-4" /> },
  {
    label: 'Settings',
    icon: <Settings className="h-4 w-4" />,
    children: [
      { label: 'General', href: '/settings' },
      { label: 'Auth', href: '/auth/login' }
    ]
  }
];

export function MainShell({ children, pathname, title, subtitle }: { children: React.ReactNode; pathname: string; title: string; subtitle?: string }) {
  return <AppShell sidebar={<Sidebar items={navItems} activeHref={pathname} />} topbar={<Topbar title={title} subtitle={subtitle} />}>{children}</AppShell>;
}
