import { useTranslations } from 'next-intl';
import { ArrowLeft } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  const t = useTranslations('NotFound');

  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden pt-24">
      <div className="grid-lines pointer-events-none absolute inset-0 opacity-20" />
      <div
        aria-hidden="true"
        className="bg-primary/5 pointer-events-none absolute top-1/3 left-1/2 size-[28rem] -translate-x-1/2 rounded-full blur-3xl"
      />

      <div className="container-shell relative">
        <p className="mono-label text-primary">{t('code')}</p>
        <h1 className="text-display mt-5 max-w-3xl text-balance">{t('title')}</h1>
        <p className="text-muted-foreground mt-5 max-w-lg text-sm leading-relaxed text-pretty">
          {t('description')}
        </p>
        <Button asChild size="lg" className="mt-8 gap-2">
          <Link href="/">
            <ArrowLeft className="size-4" />
            {t('home')}
          </Link>
        </Button>
      </div>
    </section>
  );
}
