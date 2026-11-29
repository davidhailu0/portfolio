'use client';

import { Download, X } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import { siteConfig } from '@/lib/site';
import { navItems } from '@/lib/nav';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { ThemeToggle } from '@/components/theme-toggle';
import { LocaleSwitcher } from '@/components/locale-switcher';
import { SocialLinks } from '@/components/social-links';

type MobileMenuProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

/**
 * Split from the header so the Radix dialog only loads when the menu opens.
 */
export function MobileMenu({ open, onOpenChange }: MobileMenuProps) {
  const t = useTranslations('Nav');
  const tCommon = useTranslations('Common');
  const locale = useLocale();
  const pathname = usePathname();

  const hrefFor = (id: string) => (pathname === '/' ? `#${id}` : `/${locale}/#${id}`);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="bg-background data-[state=open]:zoom-in-100 inset-0 top-0 left-0 flex h-[100dvh] w-full max-w-none translate-x-0 translate-y-0 flex-col gap-0 overflow-y-auto rounded-none border-0 p-0"
      >
        <DialogTitle className="sr-only">{tCommon('menu')}</DialogTitle>
        <DialogDescription className="sr-only">{siteConfig.name}</DialogDescription>

        <div className="container-shell flex h-16 shrink-0 items-center justify-between">
          <Link
            href="/"
            onClick={() => onOpenChange(false)}
            className="flex items-center gap-3"
          >
            <span className="border-border grid size-9 place-items-center rounded-xl border font-mono text-[0.6875rem]">
              DH
            </span>
            <span className="text-sm font-medium">{siteConfig.name}</span>
          </Link>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => onOpenChange(false)}
            aria-label={tCommon('close')}
          >
            <X className="size-5" />
          </Button>
        </div>

        <div className="container-shell flex flex-1 flex-col pt-6 pb-12">
          <nav aria-label="Mobile" className="flex flex-col">
            {navItems.map((id, index) => (
              <a
                key={id}
                href={hrefFor(id)}
                onClick={() => onOpenChange(false)}
                className="group border-border flex items-baseline justify-between border-b py-4"
              >
                <span className="text-display group-hover:text-primary text-[2rem]! text-balance transition-colors">
                  {t(id)}
                </span>
                <span className="mono-label text-[0.5625rem]">0{index + 1}</span>
              </a>
            ))}
          </nav>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={siteConfig.resumePath}
              download="Dawit-Hailu-Resume.pdf"
              className="inline-flex"
            >
              <Button size="sm" className="gap-2">
                <Download className="size-3.5" />
                {tCommon('resume')}
              </Button>
            </a>
            <SocialLinks />
          </div>

          <Separator className="my-8" />

          <div className="flex items-center justify-between">
            <p className="mono-label">Addis Ababa, Ethiopia</p>
            <div className="flex items-center gap-1">
              <ThemeToggle />
              <LocaleSwitcher />
            </div>
          </div>

          <a
            href={`mailto:${siteConfig.email}`}
            className="text-muted-foreground hover:text-foreground mt-6 font-mono text-xs transition-colors"
          >
            {siteConfig.email}
          </a>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default MobileMenu;
