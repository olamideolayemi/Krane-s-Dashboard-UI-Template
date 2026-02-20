'use client';
import * as React from 'react';
import { Bell, Command, Search } from 'lucide-react';
import { Input } from '../components/input';
import { ThemeToggle } from '../components/theme-toggle';
import { Avatar, AvatarFallback } from '../components/avatar';
import { Button } from '../components/button';
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator } from '../components/command';

export function Topbar({ title, subtitle, actions }: { title: string; subtitle?: string; actions?: React.ReactNode }) {
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.key === 'k' || event.key === 'K') && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setOpen((prev) => !prev);
      }
    }

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold">{title}</h1>
          {subtitle ? <p className="text-sm text-[hsl(var(--ds-text-muted))]">{subtitle}</p> : null}
        </div>
        <div className="flex items-center gap-2">
          <div className="relative hidden md:block">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[hsl(var(--ds-text-muted))]" />
            <Input placeholder="Search..." className="w-56 pl-9" />
          </div>
          <Button variant="outline" size="sm" onClick={() => setOpen(true)}>
            <Command className="mr-2 h-4 w-4" />
            Quick Actions
          </Button>
          {actions}
          <ThemeToggle />
          <button className="rounded-md border border-[hsl(var(--ds-border))] p-2">
            <Bell className="h-4 w-4" />
          </button>
          <Avatar>
            <AvatarFallback>AD</AvatarFallback>
          </Avatar>
        </div>
      </div>

      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Type a command or jump to..." />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Navigation">
            <CommandItem>Go to Dashboard</CommandItem>
            <CommandItem>Open Users</CommandItem>
            <CommandItem>Open Orders</CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Actions">
            <CommandItem>Create user</CommandItem>
            <CommandItem>Create report</CommandItem>
            <CommandItem>Open settings</CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  );
}
