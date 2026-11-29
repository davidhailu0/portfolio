'use client';

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ComponentType,
  type KeyboardEvent as ReactKeyboardEvent,
} from 'react';
import {
  ArrowUpRight,
  Check,
  Command,
  Copy,
  Download,
  Languages,
  Mail,
  Moon,
  Search,
  Sun,
} from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { useTheme } from 'next-themes';
import { usePathname, useRouter } from '@/i18n/navigation';
import { featuredProjects } from '@/content/projects';
import { profile } from '@/content/profile';
import { siteConfig } from '@/lib/site';
import { cn } from '@/lib/utils';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/ui/dialog';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { GitHubIcon, LinkedInIcon } from '@/components/icons';

type CommandGroup = 'navigation' | 'projects' | 'settings';

type PaletteIcon = ComponentType<{ className?: string }>;

type PaletteItem = {
  id: string;
  label: string;
  group: CommandGroup;
  icon: PaletteIcon;
  keywords?: string;
  run: () => void;
  closeOnRun?: boolean;
};

const navigationSections = [
  { id: 'about', labelKey: 'about' },
  { id: 'work', labelKey: 'work' },
  { id: 'skills', labelKey: 'skills' },
  { id: 'experience', labelKey: 'experience' },
  { id: 'contact', labelKey: 'contact' },
] as const;

type CommandPaletteProps = {
  onToggle?: () => void;
};

export function CommandPalette({ onToggle }: CommandPaletteProps = {}) {
  const [open, setOpen] = useState(false);

  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const t = useTranslations('Command');
  const tNav = useTranslations('Nav');
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();

  const goToSection = useCallback(
    (id: string) => {
      if (pathname === '/') {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        window.history.replaceState(null, '', `#${id}`);
      } else {
        router.push(`/#${id}`);
      }
    },
    [pathname, router],
  );

  const toggleTheme = useCallback(() => {
    setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
  }, [resolvedTheme, setTheme]);

  const switchLanguage = useCallback(() => {
    router.replace(pathname, { locale: locale === 'en' ? 'am' : 'en' });
  }, [locale, pathname, router]);

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  }, []);

  /* If the header wants to control open/close, toggle from here. */
  const handleToggle = () => setOpen((v) => !v);

  const items = useMemo<PaletteItem[]>(() => {
    const navigation: PaletteItem[] = navigationSections.map((section) => ({
      id: `nav-${section.id}`,
      label: tNav(section.labelKey),
      group: 'navigation',
      icon: ArrowUpRight,
      keywords: section.id,
      run: () => goToSection(section.id),
    }));

    const projectItems: PaletteItem[] = featuredProjects.map((project) => ({
      id: `project-${project.slug}`,
      label: project.name,
      group: 'projects',
      icon: ArrowUpRight,
      keywords: project.stack.join(' '),
      run: () => router.push(`/projects/${project.slug}`),
    }));

    const settings: PaletteItem[] = [
      {
        id: 'toggle-theme',
        label: t('theme'),
        group: 'settings',
        icon: resolvedTheme === 'dark' ? Sun : Moon,
        keywords: 'appearance dark light',
        run: toggleTheme,
      },
      {
        id: 'switch-language',
        label: `${t('language')} — ${locale === 'en' ? 'አማርኛ' : 'English'}`,
        group: 'settings',
        icon: Languages,
        keywords: 'locale amharic english',
        run: switchLanguage,
      },
      {
        id: 'download-resume',
        label: t('resume'),
        group: 'settings',
        icon: Download,
        keywords: 'cv pdf',
        run: () => {
          const anchor = document.createElement('a');
          anchor.href = siteConfig.resumePath;
          anchor.download = 'Dawit-Hailu-Resume.pdf';
          anchor.click();
        },
      },
      {
        id: 'copy-email',
        label: copied ? t('copied') : t('email'),
        group: 'settings',
        icon: copied ? Check : Copy,
        keywords: profile.email,
        run: () => void copyEmail(),
        closeOnRun: false,
      },
      {
        id: 'email',
        label: profile.email,
        group: 'settings',
        icon: Mail,
        keywords: 'contact mail',
        run: () => {
          window.location.href = `mailto:${profile.email}`;
        },
      },
      {
        id: 'github',
        label: 'GitHub',
        group: 'settings',
        icon: GitHubIcon,
        keywords: 'code source',
        run: () => window.open(siteConfig.github, '_blank', 'noopener'),
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        group: 'settings',
        icon: LinkedInIcon,
        keywords: 'work',
        run: () => window.open(siteConfig.linkedin, '_blank', 'noopener'),
      },
    ];

    return [...navigation, ...projectItems, ...settings];
  }, [
    copied,
    copyEmail,
    goToSection,
    locale,
    resolvedTheme,
    router,
    switchLanguage,
    t,
    tNav,
    toggleTheme,
  ]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return items;
    return items.filter((item) =>
      `${item.label} ${item.keywords ?? ''}`.toLowerCase().includes(needle),
    );
  }, [items, query]);

  useEffect(() => {
    if (open && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [open]);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const active = list.querySelector<HTMLElement>('[data-active="true"]');
    active?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex]);

  const runItem = (item: PaletteItem) => {
    item.run();
    if (item.closeOnRun !== false) onOpenChange(false);
  };

  const onInputKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((current) =>
        filtered.length ? (current + 1) % filtered.length : 0,
      );
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((current) =>
        filtered.length ? (current - 1 + filtered.length) % filtered.length : 0,
      );
    }
    if (event.key === 'Enter') {
      event.preventDefault();
      const item = filtered[activeIndex];
      if (item) runItem(item);
    }
  };

  const groups: { key: CommandGroup; label: string }[] = [
    { key: 'navigation', label: t('navigation') },
    { key: 'projects', label: t('projects') },
    { key: 'settings', label: t('settings') },
  ];

  return (
    <>
      <Tooltip>
        <TooltipTrigger asChild>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setActiveIndex(0);
              setOpen(true);
            }}
            aria-label={tNav('command')}
            className="border-border bg-card/40 text-muted-foreground hover:border-primary/30 hover:text-foreground hidden items-center gap-2 rounded-full border px-2.5 py-1.5 transition-colors duration-300 md:inline-flex"
          >
            <Search className="size-3.5" />
            <span className="font-mono text-[0.625rem] tracking-[0.12em] uppercase">
              ⌘K
            </span>
          </button>
        </TooltipTrigger>
        <TooltipContent>{tNav('command')}</TooltipContent>
      </Tooltip>

      <Dialog
        open={open}
        onOpenChange={(nextOpen) => {
          setOpen(nextOpen);
          if (!nextOpen) {
            setQuery('');
            setActiveIndex(0);
          }
        }}
      >
        <DialogContent
          showCloseButton={false}
          className="top-[12%] w-[calc(100%-1.5rem)] max-w-xl translate-y-0 gap-0 overflow-hidden p-0 sm:top-[18%]"
        >
          <DialogTitle className="sr-only">{t('title')}</DialogTitle>
          <DialogDescription className="sr-only">{t('description')}</DialogDescription>

          <div className="border-border flex items-center gap-3 border-b px-4">
            <Search className="text-muted-foreground size-4 shrink-0" />
            <input
              ref={inputRef}
              value={query}
              autoFocus
              onChange={(event) => {
                setQuery(event.target.value);
                setActiveIndex(0);
              }}
              onKeyDown={onInputKeyDown}
              placeholder={t('placeholder')}
              aria-label={t('placeholder')}
              autoComplete="off"
              spellCheck={false}
              className="placeholder:text-muted-foreground/70 h-14 w-full bg-transparent text-sm outline-none"
            />
            <kbd className="border-border text-muted-foreground hidden rounded border px-1.5 py-0.5 font-mono text-[0.5625rem] sm:inline">
              ESC
            </kbd>
          </div>

          <div
            ref={listRef}
            role="listbox"
            aria-label={t('title')}
            className="max-h-[52vh] overflow-y-auto p-2"
          >
            {filtered.length === 0 ? (
              <p className="text-muted-foreground px-3 py-8 text-center text-sm">
                {t('empty')}
              </p>
            ) : (
              groups.map((group) => {
                const groupItems = filtered.filter((item) => item.group === group.key);
                if (groupItems.length === 0) return null;

                return (
                  <div key={group.key} className="mb-2 last:mb-0">
                    <p className="mono-label px-3 py-2">{group.label}</p>
                    <ul>
                      {groupItems.map((item) => {
                        const index = filtered.indexOf(item);
                        const isActive = index === activeIndex;
                        const Icon = item.icon;
                        return (
                          <li key={item.id}>
                            <button
                              type="button"
                              role="option"
                              aria-selected={isActive}
                              data-active={isActive}
                              onMouseEnter={() => setActiveIndex(index)}
                              onClick={() => runItem(item)}
                              className={cn(
                                'flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors',
                                isActive
                                  ? 'bg-primary/10 text-foreground'
                                  : 'text-muted-foreground hover:bg-secondary/60 hover:text-foreground',
                              )}
                            >
                              <Icon className="size-3.5 shrink-0" />
                              <span className="truncate">{item.label}</span>
                              {isActive ? (
                                <ArrowUpRight className="text-primary ml-auto size-3.5" />
                              ) : null}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                );
              })
            )}
          </div>

          <div className="border-border flex items-center justify-between border-t px-4 py-2.5">
            <p className="text-muted-foreground font-mono text-[0.5625rem] tracking-wider">
              {t('hint')}
            </p>
            <Command className="text-muted-foreground size-3" />
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
