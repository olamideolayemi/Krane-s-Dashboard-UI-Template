'use client';
import * as React from 'react';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { cn } from '../lib/utils';

export type SidebarItem = {
  label: string;
  href?: string;
  icon?: React.ReactNode;
  children?: SidebarItem[];
};

export function Sidebar({ items, activeHref, title = 'Admin UI' }: { items: SidebarItem[]; activeHref?: string; title?: string }) {
  const [openMap, setOpenMap] = React.useState<Record<string, boolean>>({});

  return (
    <div className="h-full p-4">
      <div className="mb-6 px-2 text-lg font-semibold">{title}</div>
      <nav className="space-y-1">
        {items.map((item) => (
          <SidebarNode
            key={item.label}
            item={item}
            activeHref={activeHref}
            open={Boolean(openMap[item.label])}
            onToggle={() => setOpenMap((prev) => ({ ...prev, [item.label]: !prev[item.label] }))}
          />
        ))}
      </nav>
    </div>
  );
}

function SidebarNode({ item, activeHref, open, onToggle }: { item: SidebarItem; activeHref?: string; open: boolean; onToggle: () => void }) {
  const isActive = item.href && activeHref === item.href;

  if (item.children?.length) {
    return (
      <div>
        <button
          onClick={onToggle}
          className="flex w-full items-center justify-between rounded-md px-3 py-2 text-sm font-medium text-[hsl(var(--ds-text-muted))] hover:bg-[hsl(var(--ds-surface-muted))]"
        >
          <span className="inline-flex items-center gap-2">
            {item.icon}
            {item.label}
          </span>
          <ChevronDown className={cn('h-4 w-4 transition', open ? 'rotate-180' : '')} />
        </button>
        <AnimatePresence initial={false}>
          {open ? (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="overflow-hidden"
            >
              <div className="mt-1 space-y-1 pl-3">
                {item.children.map((child) => (
                  <SidebarNode key={child.label} item={child} activeHref={activeHref} open={false} onToggle={() => undefined} />
                ))}
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    );
  }

  if (!item.href) {
    return null;
  }

  return (
    <Link
      href={item.href}
      className={cn(
        'flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition',
        isActive
          ? 'bg-[hsl(var(--ds-primary)/.12)] text-[hsl(var(--ds-primary))]'
          : 'text-[hsl(var(--ds-text-muted))] hover:bg-[hsl(var(--ds-surface-muted))]'
      )}
    >
      {item.icon}
      {item.label}
    </Link>
  );
}
