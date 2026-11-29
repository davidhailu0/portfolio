import { useTranslations } from 'next-intl';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { profile } from '@/content/profile';
import { siteConfig } from '@/lib/site';
import { SocialLinks } from '@/components/social-links';

const navItems = ['about', 'work', 'skills', 'experience', 'contact'] as const;

export function SiteFooter() {
  const t = useTranslations('Footer');
  const tNav = useTranslations('Nav');
  const year = new Date().getFullYear();

  return (
    <footer className="border-border bg-background border-t">
      <div className="container-shell py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-[1.4fr_0.6fr_0.6fr]">
          <div>
            <Link href="/" className="flex items-center gap-3">
              <span className="border-border grid size-9 place-items-center rounded-xl border font-mono text-[0.6875rem] tracking-wider">
                DH
              </span>
              <span className="text-sm font-medium tracking-tight">
                {siteConfig.name}
              </span>
            </Link>
            <p className="text-muted-foreground mt-4 max-w-xs text-sm leading-relaxed text-pretty">
              {profile.tagline}
            </p>
            <p className="mono-label mt-5 text-[0.5625rem]">{t('note')}</p>
            <SocialLinks className="mt-5" />
          </div>

          <nav aria-label="Footer">
            <p className="mono-label text-[0.5625rem]">Index</p>
            <ul className="mt-4 space-y-2.5">
              {navItems.map((id) => (
                <li key={id}>
                  <Link
                    href={`/#${id}`}
                    className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                  >
                    {tNav(id)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="mono-label text-[0.5625rem]">Elsewhere</p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href={siteConfig.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 text-sm transition-colors"
                >
                  GitHub
                  <ArrowUpRight className="size-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 text-sm transition-colors"
                >
                  LinkedIn
                  <ArrowUpRight className="size-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                >
                  Email
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.resumePath}
                  download="Dawit-Hailu-Resume.pdf"
                  className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                >
                  Resume
                </a>
              </li>
            </ul>
            <p className="mono-label text-primary mt-6 inline-flex items-center gap-2 text-[0.5rem]">
              <span className="animate-pulse-dot bg-primary size-1.5 rounded-full" />
              {t('available')}
            </p>
          </div>
        </div>

        <div className="border-border mt-12 flex flex-col gap-4 border-t pt-6 md:flex-row md:items-center md:justify-between">
          <p className="text-muted-foreground text-[0.6875rem]">
            © {year} {siteConfig.name}. {t('rights')}
          </p>
          <p className="text-muted-foreground inline-flex items-center gap-2 text-[0.6875rem]">
            <Sparkles className="size-3" />
            {t('aiNote')}
          </p>
          <p className="text-muted-foreground font-mono text-[0.5625rem] tracking-[0.1em] uppercase">
            {t('builtWith')}
          </p>
        </div>
      </div>
    </footer>
  );
}
