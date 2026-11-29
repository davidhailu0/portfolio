import * as React from 'react';
import { cn } from '@/lib/utils';

function Textarea({ className, ...props }: React.ComponentProps<'textarea'>) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        'border-input bg-background/40 text-foreground placeholder:text-muted-foreground/70 focus-visible:border-primary/50 focus-visible:ring-ring/25 flex min-h-32 w-full rounded-xl border px-3.5 py-3 text-sm shadow-sm transition-colors outline-none focus-visible:ring-2 disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      {...props}
    />
  );
}

export { Textarea };
