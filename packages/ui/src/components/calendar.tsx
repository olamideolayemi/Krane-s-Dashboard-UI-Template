'use client';
import * as React from 'react';
import { DayPicker } from 'react-day-picker';
import { cn } from '../lib/utils';

export type CalendarProps = React.ComponentProps<typeof DayPicker>;

export function Calendar({ className, classNames, showOutsideDays = true, ...props }: CalendarProps) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn('rounded-md border border-[hsl(var(--ds-border))] bg-[hsl(var(--ds-surface))] p-3', className)}
      classNames={{
        months: 'flex flex-col gap-4 sm:flex-row',
        month: 'space-y-3',
        caption: 'relative flex items-center justify-center pt-1',
        caption_label: 'text-sm font-semibold',
        nav: 'absolute inset-x-0 top-1 flex items-center justify-between px-1',
        nav_button:
          'inline-flex h-7 w-7 items-center justify-center rounded-md text-[hsl(var(--ds-text-muted))] transition hover:bg-[hsl(var(--ds-surface-muted))] hover:text-[hsl(var(--ds-text))]',
        table: 'w-full border-collapse',
        head_row: 'flex',
        head_cell: 'w-9 text-center text-xs font-medium text-[hsl(var(--ds-text-muted))]',
        row: 'mt-1 flex w-full',
        cell: 'relative h-9 w-9 p-0 text-center text-sm',
        day: 'inline-flex h-9 w-9 items-center justify-center rounded-md transition hover:bg-[hsl(var(--ds-surface-muted))]',
        day_selected:
          'bg-[hsl(var(--ds-primary))] text-[hsl(var(--ds-primary-foreground))] hover:bg-[hsl(var(--ds-primary))] hover:text-[hsl(var(--ds-primary-foreground))]',
        day_today: 'border border-[hsl(var(--ds-border))]',
        day_outside: 'text-[hsl(var(--ds-text-muted))] opacity-60',
        day_disabled: 'opacity-40',
        ...classNames
      }}
      {...props}
    />
  );
}
