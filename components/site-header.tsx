'use client';

import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { useLocale, useTranslations } from 'next-intl';
import { Download, Menu, Search } from 'lucide-react';
import { Link, usePathname } from '@/i18n/navigation';
import { siteConfig } from '@/lib/site';
import { profile } from '@/content/profile';
import { navItems, type NavId } from '@/lib/nav';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/theme-toggle';
import { LocaleSwitcher } from '@/components/locale-switcher';

const CommandPalette = dynamic(
  () => import('@/components/command-palette').then((mod) => mod.CommandPalette),
  { ssr: false },
);

const MobileMenu = dynamic(() => import('@/components/mobile-menu'), {
  ssr: false,
});

export function SiteHeader() {
  const t = useTranslations('Nav');
  const tCommon = useTranslations('Common');
  const locale = useLocale();
  const pathname = usePathname();

  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<NavId | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    const frame = window.requestAnimationFrame(onScroll);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === 'k' && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setCommandOpen((open) => !open);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (pathname !== '/') return;

    const elements = navItems
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id as NavId);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [pathname]);

  const hrefFor = (id: NavId) => (pathname === '/' ? `#${id}` : `/${locale}/#${id}`);

  const currentSection = pathname === '/' ? activeSection : null;

  const closeMobile = (open: boolean) => {
    setMobileOpen(open);
    if (!open) menuButtonRef.current?.focus();
  };

  return (
    <>
      <a
        href="#main"
        className="focus:bg-primary focus:text-primary-foreground sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:px-4 focus:py-2"
      >
        {t('skip')}
      </a>

      <header
        className={cn(
          'glass fixed inset-x-0 top-0 z-40 border-b transition-[border-color,background-color] duration-500',
          scrolled ? 'border-border' : 'border-transparent',
        )}
      >
        <div className="container-shell flex h-16 items-center justify-between gap-4 md:h-[72px]">
          <Link
            href="/"
            className="group flex items-center gap-3"
            aria-label={`DH — ${siteConfig.name}, ${profile.role} — ${t('home')}`}
          >
            <span className="border-border bg-card/50 text-foreground group-hover:border-primary/40 relative grid size-9 place-items-center rounded-xl border font-mono text-[0.6875rem] tracking-wider transition-colors duration-300">
              DH
              <span className="bg-primary/15 absolute inset-0 -z-10 rounded-xl opacity-0 blur-lg transition-opacity duration-500 group-hover:opacity-100" />
            </span>
            <span className="hidden flex-col leading-none sm:flex">
              <span className="text-sm font-medium tracking-tight">
                {siteConfig.name}
              </span>
              <span className="mono-label mt-1 text-[0.5625rem]">{profile.role}</span>
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex">
            {navItems.map((id) => {
              const active = currentSection === id;
              return (
                <a
                  key={id}
                  href={hrefFor(id)}
                  aria-current={active ? 'true' : undefined}
                  className={cn(
                    'relative rounded-full px-3.5 py-2 text-[0.8125rem] transition-colors duration-300',
                    active
                      ? 'text-foreground'
                      : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  {t(id)}
                  <span
                    aria-hidden="true"
                    className={cn(
                      'bg-primary absolute bottom-0.5 left-1/2 size-1 -translate-x-1/2 rounded-full transition-opacity duration-300',
                      active ? 'opacity-100' : 'opacity-0',
                    )}
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-0.5">
            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              aria-label={t('command')}
              title={t('command')}
              aria-haspopup="dialog"
              aria-expanded={commandOpen}
              className="border-border bg-card/40 text-muted-foreground hover:border-primary/30 hover:text-foreground hidden items-center gap-2 rounded-full border px-2.5 py-1.5 transition-colors duration-300 md:inline-flex"
            >
              <Search className="size-3.5" />
              <span className="font-mono text-[0.625rem] tracking-[0.12em] uppercase">
                ⌘K
              </span>
            </button>

            <ThemeToggle />
            <LocaleSwitcher />

            <Button
              asChild
              variant="outline"
              size="sm"
              className="mx-1 hidden gap-1.5 xl:inline-flex"
            >
              <a href={siteConfig.resumePath} download="Dawit-Hailu-Resume.pdf">
                <Download className="size-3.5" />
                {tCommon('resume')}
              </a>
            </Button>

            <Button
              ref={menuButtonRef}
              type="button"
              variant="ghost"
              size="icon"
              className="ml-0.5 rounded-full lg:hidden"
              onClick={() => setMobileOpen(true)}
              aria-label={tCommon('menu')}
              aria-expanded={mobileOpen}
            >
              <Menu className="size-5" />
            </Button>
          </div>
        </div>
      </header>

      {commandOpen ? (
        <CommandPalette onToggle={() => setCommandOpen((v) => !v)} />
      ) : null}

      {mobileOpen ? <MobileMenu open={mobileOpen} onOpenChange={closeMobile} /> : null}
    </>
  );
}
