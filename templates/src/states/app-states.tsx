import { EmptyState, ErrorState, Skeleton } from '@acme/ui';

export function NotFoundTemplate() {
  return <ErrorState title="404" description="Requested page does not exist." />;
}

export function ErrorTemplate() {
  return <ErrorState title="Application error" description="Unable to load data." retry={() => undefined} />;
}

export function LoadingTemplate() {
  return (
    <div className="space-y-3">
      <Skeleton className="h-8 w-48" />
      <Skeleton className="h-24" />
      <Skeleton className="h-24" />
    </div>
  );
}

export function EmptyTemplate() {
  return <EmptyState title="No data yet" description="Create your first record to get started." actionLabel="Create" />;
}
