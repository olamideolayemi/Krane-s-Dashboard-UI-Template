import { AlertTriangle, Inbox } from 'lucide-react';
import { Button } from '../components/button';

export function EmptyState({ title, description, actionLabel, onAction }: { title: string; description: string; actionLabel?: string; onAction?: () => void }) {
  return (
    <div className="rounded-lg border border-dashed border-[hsl(var(--ds-border))] bg-[hsl(var(--ds-surface))] p-10 text-center">
      <Inbox className="mx-auto mb-3 h-8 w-8 text-[hsl(var(--ds-text-muted))]" />
      <h3 className="text-base font-semibold">{title}</h3>
      <p className="mx-auto mt-1 max-w-md text-sm text-[hsl(var(--ds-text-muted))]">{description}</p>
      {actionLabel ? (
        <Button className="mt-4" size="sm" onClick={onAction}>
          {actionLabel}
        </Button>
      ) : null}
    </div>
  );
}

export function ErrorState({ title, description, retry }: { title: string; description: string; retry?: () => void }) {
  return (
    <div className="rounded-lg border border-[hsl(var(--ds-danger)/.35)] bg-[hsl(var(--ds-danger)/.08)] p-10 text-center">
      <AlertTriangle className="mx-auto mb-3 h-8 w-8 text-[hsl(var(--ds-danger))]" />
      <h3 className="text-base font-semibold">{title}</h3>
      <p className="mx-auto mt-1 max-w-md text-sm text-[hsl(var(--ds-text-muted))]">{description}</p>
      {retry ? (
        <Button className="mt-4" variant="destructive" size="sm" onClick={retry}>
          Retry
        </Button>
      ) : null}
    </div>
  );
}
