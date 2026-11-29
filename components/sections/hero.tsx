import { ArrowDown, ArrowUpRight, Download } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { profile } from '@/content/profile';
import { siteConfig } from '@/lib/site';
import { Button } from '@/components/ui/button';
import { HeroVisual } from '@/components/hero-visual';
import { Reveal } from '@/components/reveal';
import { SocialLinks } from '@/components/social-links';

const marqueeStack = [
  'Python',
  'TypeScript',
  'Next.js',
  'FastAPI',
  'Django',
  'Node.js',
  'NestJS',
  'React Native',
  'Docker',
  'Dokploy',
  'PostgreSQL',
  'Celery',
  'Redis',
  'AWS',
];

export function Hero() {
  const t = useTranslations('Hero');
  const tCommon = useTranslations('Common');

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="dark bg-background text-foreground relative flex min-h-[100svh] items-end overflow-hidden pt-28 pb-10 md:pb-14"
    >
      <HeroVisual />

      <div className="container-shell relative z-10">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,0.55fr)] lg:items-end">
          <div>
            <Reveal>
              <p className="mono-label border-border bg-background/40 inline-flex items-center gap-2.5 rounded-full border px-3 py-1.5 backdrop-blur-sm">
                <span className="animate-pulse-dot bg-primary size-1.5 rounded-full" />
                {profile.availability}
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <h1 id="hero-title" className="text-hero mt-6 text-balance">
                Dawit <span className="text-gradient">Hailu</span>
              </h1>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="text-foreground/85 mt-6 max-w-xl text-[clamp(1.05rem,1.6vw,1.35rem)] leading-relaxed text-pretty">
                {profile.tagline}
              </p>
              <p className="text-muted-foreground mt-4 max-w-xl text-sm leading-relaxed text-pretty">
                {profile.summary}
              </p>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button asChild size="lg" className="group">
                  <Link href="/#work">
                    {t('ctaWork')}
                    <ArrowUpRight className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/#contact">{t('ctaContact')}</Link>
                </Button>
                <a
                  href={siteConfig.resumePath}
                  download="Dawit-Hailu-Resume.pdf"
                  className="text-muted-foreground hover:text-foreground hidden items-center gap-2 px-2 text-sm transition-colors sm:inline-flex"
                >
                  <Download className="size-3.5" />
                  {tCommon('resume')}
                </a>
              </div>
              <SocialLinks className="mt-6" />
            </Reveal>
          </div>

          <Reveal delay={0.32} className="hidden lg:block">
            <div className="border-border bg-background/35 rounded-2xl border p-5 backdrop-blur-md">
              <p className="mono-label mb-5">{t('statsLabel')}</p>
              <dl className="grid grid-cols-2 gap-x-6 gap-y-7">
                {profile.stats.map((stat) => (
                  <div key={stat.label}>
                    <dt className="sr-only">{stat.label}</dt>
                    <dd>
                      <span className="text-foreground block font-sans text-3xl tracking-tight">
                        {stat.value}
                      </span>
                      <span className="text-muted-foreground mt-1.5 block text-xs leading-relaxed">
                        {stat.label}
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>

        <div className="border-border mt-12 flex items-center justify-between gap-4 border-t pt-4">
          <a
            href="#about"
            className="group text-muted-foreground hover:text-foreground inline-flex items-center gap-3 font-mono text-[0.625rem] tracking-[0.16em] uppercase transition-colors"
          >
            <span className="border-border group-hover:border-primary/40 grid size-7 place-items-center rounded-full border transition-colors">
              <ArrowDown className="size-3" />
            </span>
            {t('scroll')}
          </a>
          <p className="mono-label hidden sm:block">Addis Ababa · 9.03°N 38.74°E</p>
        </div>
      </div>

      <div className="border-border/60 bg-background/30 absolute inset-x-0 bottom-0 hidden h-9 overflow-hidden border-t backdrop-blur-sm md:block">
        <div className="animate-marquee flex w-max items-center gap-8 px-6">
          {[...marqueeStack, ...marqueeStack].map((item, index) => (
            <span
              key={`${item}-${index}`}
              className="text-muted-foreground/70 font-mono text-[0.5625rem] tracking-[0.16em] uppercase"
            >
              {item}
              <span className="text-primary/40 ml-8">/</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
