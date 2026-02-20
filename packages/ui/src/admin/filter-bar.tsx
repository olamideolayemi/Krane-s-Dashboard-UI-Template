'use client';
import * as React from 'react';
import { Calendar, Search } from 'lucide-react';
import { Input } from '../components/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/select';

export function FilterBar({
  search,
  onSearch,
  status,
  onStatus,
  date,
  onDate
}: {
  search: string;
  onSearch: (value: string) => void;
  status: string;
  onStatus: (value: string) => void;
  date: string;
  onDate: (value: string) => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-3 rounded-lg border border-[hsl(var(--ds-border))] bg-[hsl(var(--ds-surface))] p-3">
      <div className="relative min-w-[220px] flex-1">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[hsl(var(--ds-text-muted))]" />
        <Input placeholder="Search" value={search} onChange={(event) => onSearch(event.target.value)} className="pl-9" />
      </div>

      <Select value={status} onValueChange={onStatus}>
        <SelectTrigger className="w-[180px]">
          <SelectValue placeholder="Status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All</SelectItem>
          <SelectItem value="paid">Paid</SelectItem>
          <SelectItem value="pending">Pending</SelectItem>
          <SelectItem value="failed">Failed</SelectItem>
        </SelectContent>
      </Select>

      <div className="relative">
        <Calendar className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[hsl(var(--ds-text-muted))]" />
        <Input type="date" value={date} onChange={(event) => onDate(event.target.value)} className="pl-9" />
      </div>
    </div>
  );
}
