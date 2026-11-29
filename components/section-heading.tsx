import { cn } from '@/lib/utils';
import { Reveal } from '@/components/reveal';

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
  align?: 'left' | 'center';
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
  align = 'left',
}: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        'flex flex-col gap-5',
        align === 'center' && 'items-center text-center',
        className,
      )}
    >
      <p className="mono-label flex items-center gap-3">
        <span aria-hidden="true" className="bg-primary/60 h-px w-8" />
        {eyebrow}
      </p>
      <div
        className={cn(
          'flex flex-col gap-5',
          align === 'center'
            ? 'items-center'
            : 'md:flex-row md:items-end md:justify-between',
        )}
      >
        <h2 className="text-section max-w-2xl text-balance">{title}</h2>
        {description ? (
          <p className="text-lede text-muted-foreground max-w-md text-pretty">
            {description}
          </p>
        ) : null}
      </div>
    </Reveal>
  );
}
