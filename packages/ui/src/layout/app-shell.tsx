'use client';
import * as React from 'react';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { cn } from '../lib/utils';

export function AppShell({ sidebar, topbar, children }: { sidebar: React.ReactNode; topbar: React.ReactNode; children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-[hsl(var(--ds-bg))] text-[hsl(var(--ds-text))]">
      <div className="grid min-h-screen grid-cols-1 lg:grid-cols-[260px_1fr]">
        <aside className="border-r border-[hsl(var(--ds-border))] bg-[hsl(var(--ds-surface))]">{sidebar}</aside>
        <div className="flex min-h-screen flex-col">
          <header className="sticky top-0 z-20 border-b border-[hsl(var(--ds-border))] bg-[hsl(var(--ds-surface))]/95 px-6 py-4 backdrop-blur">{topbar}</header>
          <AnimatePresence mode="wait" initial={false}>
            <motion.main
              key={pathname}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              className={cn('flex-1 p-6')}
            >
              {children}
            </motion.main>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
