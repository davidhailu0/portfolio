'use client';

import { useTransition } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Languages } from 'lucide-react';
import { usePathname, useRouter } from '@/i18n/navigation';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

export function LocaleSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const t = useTranslations('Command');
  const [isPending, startTransition] = useTransition();

  const nextLocale = locale === 'en' ? 'am' : 'en';

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          disabled={isPending}
          aria-label={`${nextLocale === 'en' ? 'EN' : 'አማ'} — ${t('language')}: ${nextLocale === 'en' ? 'English' : 'አማርኛ'}`}
          onClick={() =>
            startTransition(() => {
              router.replace(pathname, { locale: nextLocale });
            })
          }
          className="gap-1.5 px-2 font-mono text-[0.6875rem] tracking-wider"
        >
          <Languages className="size-3.5" />
          {nextLocale === 'en' ? 'EN' : 'አማ'}
        </Button>
      </TooltipTrigger>
      <TooltipContent>{t('language')}</TooltipContent>
    </Tooltip>
  );
}
