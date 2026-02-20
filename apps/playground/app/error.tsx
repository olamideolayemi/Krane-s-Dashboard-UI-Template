'use client';
import { Button } from '@acme/ui';

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 text-center">
      <h1 className="text-2xl font-semibold">Something went wrong</h1>
      <p className="text-[hsl(var(--ds-text-muted))]">An unexpected error occurred while loading this screen.</p>
      <Button onClick={reset}>Try again</Button>
    </div>
  );
}
