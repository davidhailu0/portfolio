import type { CSSProperties, ReactNode } from 'react';
import { cn } from '@/lib/utils';

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: 'div' | 'li';
};

/**
 * Progressive enhancement: browsers with scroll-driven animations get a
 * view-timeline reveal; everyone else (and reduced-motion users) sees the
 * content immediately. No JavaScript, no hydration, no LCP delay.
 */
export function Reveal({ children, className, delay = 0, as = 'div' }: RevealProps) {
  const Tag = as;
  const style = {
    '--reveal-start': `${Math.min(18, 2 + delay * 40)}%`,
  } as CSSProperties;

  return (
    <Tag className={cn('reveal', className)} style={style}>
      {children}
    </Tag>
  );
}
