'use client';
import * as React from 'react';
import { Download, Plus, Search, SlidersHorizontal } from 'lucide-react';
import { Button } from '../components/button';
import { Input } from '../components/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/select';

export type DataTableToolbarProps = {
  search: string;
  onSearch: (value: string) => void;
  status: string;
  onStatus: (value: string) => void;
  statusOptions?: { value: string; label: string }[];
  onCreate?: () => void;
  onExport?: () => void;
};

const defaultStatusOptions = [
  { value: 'all', label: 'All statuses' },
  { value: 'active', label: 'Active' },
  { value: 'pending', label: 'Pending' },
  { value: 'inactive', label: 'Inactive' }
];

export function DataTableToolbar({ search, onSearch, status, onStatus, statusOptions = defaultStatusOptions, onCreate, onExport }: DataTableToolbarProps) {
  return (
    <div className="flex flex-col gap-3 rounded-lg border border-[hsl(var(--ds-border))] bg-[hsl(var(--ds-surface))] p-3 md:flex-row md:items-center md:justify-between">
      <div className="flex flex-1 flex-col gap-2 sm:flex-row sm:items-center">
        <div className="relative w-full sm:max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[hsl(var(--ds-text-muted))]" />
          <Input value={search} onChange={(event) => onSearch(event.target.value)} placeholder="Search records..." className="pl-9" />
        </div>
        <Select value={status} onValueChange={onStatus}>
          <SelectTrigger className="w-full sm:w-44">
            <SlidersHorizontal className="mr-2 h-4 w-4" />
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            {statusOptions.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex gap-2">
        <Button variant="outline" size="sm" onClick={onExport}>
          <Download className="mr-2 h-4 w-4" /> Export
        </Button>
        <Button size="sm" onClick={onCreate}>
          <Plus className="mr-2 h-4 w-4" /> New
        </Button>
      </div>
    </div>
  );
}
