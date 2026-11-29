import { useTranslations } from 'next-intl';
import { MapPin, Radio, Languages } from 'lucide-react';
import { profile } from '@/content/profile';
import { SectionHeading } from '@/components/section-heading';
import { AboutTerminal } from '@/components/about-terminal';
import { Reveal } from '@/components/reveal';

export function About() {
  const t = useTranslations('About');

  return (
    <section id="about" className="section-pad border-border relative border-t">
      <div className="container-shell">
        <SectionHeading eyebrow={t('eyebrow')} title={t('title')} />

        <div className="mt-12 grid items-start gap-6 md:mt-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          <Reveal>
            <AboutTerminal />
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {profile.focus.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.06} className="h-full">
                <article className="group border-border bg-card/30 hover:border-primary/25 hover:bg-card/60 h-full rounded-2xl border p-5 transition-colors duration-500">
                  <span className="mono-label text-primary text-[0.5625rem]">
                    0{index + 1}
                  </span>
                  <h3 className="mt-3 font-sans text-[0.9375rem] leading-snug tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground mt-2 text-xs leading-relaxed text-pretty">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal className="border-border mt-10 grid gap-4 border-t pt-6 sm:grid-cols-3">
          <div className="flex items-start gap-3">
            <MapPin className="text-muted-foreground mt-0.5 size-3.5" />
            <div>
              <p className="mono-label text-[0.5625rem]">{t('location')}</p>
              <p className="text-foreground/80 mt-1 text-sm">{profile.location}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Radio className="text-primary mt-0.5 size-3.5" />
            <div>
              <p className="mono-label text-[0.5625rem]">{t('status')}</p>
              <p className="text-foreground/80 mt-1 text-sm">{profile.availability}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Languages className="text-muted-foreground mt-0.5 size-3.5" />
            <div>
              <p className="mono-label text-[0.5625rem]">{t('languages')}</p>
              <p className="text-foreground/80 mt-1 text-sm">
                {profile.languages
                  .map((language) => `${language.name} (${language.level})`)
                  .join(' · ')}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
