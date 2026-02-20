import * as React from 'react';
import { ChevronRight } from 'lucide-react';
import Link from 'next/link';

type Crumb = { label: string; href?: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex items-center gap-2 text-sm text-[hsl(var(--ds-text-muted))]">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`} className="inline-flex items-center gap-2">
              {item.href && !isLast ? <Link href={item.href}>{item.label}</Link> : <span className={isLast ? 'font-medium text-[hsl(var(--ds-text))]' : ''}>{item.label}</span>}
              {!isLast ? <ChevronRight className="h-3.5 w-3.5" /> : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
