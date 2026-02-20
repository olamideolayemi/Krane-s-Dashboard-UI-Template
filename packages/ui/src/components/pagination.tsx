'use client';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from './button';

export function Pagination({ page, totalPages, onPageChange }: { page: number; totalPages: number; onPageChange: (value: number) => void }) {
  if (totalPages < 2) return null;

  return (
    <nav className="flex items-center gap-2" aria-label="Pagination">
      <Button variant="outline" size="sm" onClick={() => onPageChange(Math.max(1, page - 1))} disabled={page === 1}>
        <ChevronLeft className="mr-1 h-4 w-4" /> Prev
      </Button>
      <span className="text-sm text-[hsl(var(--ds-text-muted))]">
        Page {page} / {totalPages}
      </span>
      <Button variant="outline" size="sm" onClick={() => onPageChange(Math.min(totalPages, page + 1))} disabled={page === totalPages}>
        Next <ChevronRight className="ml-1 h-4 w-4" />
      </Button>
    </nav>
  );
}
