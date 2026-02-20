import { Check } from 'lucide-react';
import { cn } from '../lib/utils';

export function Stepper({ items, current }: { items: string[]; current: number }) {
  return (
    <ol className="grid gap-3">
      {items.map((item, index) => {
        const complete = index < current;
        const active = index === current;
        return (
          <li key={item} className="flex items-start gap-3">
            <span
              className={cn(
                'mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full border text-xs font-semibold',
                complete && 'border-[hsl(var(--ds-success))] bg-[hsl(var(--ds-success))] text-white',
                active && !complete && 'border-[hsl(var(--ds-primary))] bg-[hsl(var(--ds-primary)/.14)] text-[hsl(var(--ds-primary))]',
                !active && !complete && 'border-[hsl(var(--ds-border))] text-[hsl(var(--ds-text-muted))]'
              )}
            >
              {complete ? <Check className="h-3.5 w-3.5" /> : index + 1}
            </span>
            <span className={cn('text-sm', active ? 'font-medium' : 'text-[hsl(var(--ds-text-muted))]')}>{item}</span>
          </li>
        );
      })}
    </ol>
  );
}
