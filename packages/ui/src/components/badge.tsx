import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../lib/utils';

const badgeVariants = cva('inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium', {
  variants: {
    variant: {
      default: 'bg-[hsl(var(--ds-secondary))] text-[hsl(var(--ds-secondary-foreground))]',
      success: 'bg-[hsl(var(--ds-success)/.15)] text-[hsl(var(--ds-success))]',
      warning: 'bg-[hsl(var(--ds-warning)/.2)] text-[hsl(var(--ds-warning))]',
      danger: 'bg-[hsl(var(--ds-danger)/.15)] text-[hsl(var(--ds-danger))]',
      info: 'bg-[hsl(var(--ds-info)/.15)] text-[hsl(var(--ds-info))]'
    }
  },
  defaultVariants: { variant: 'default' }
});

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}
