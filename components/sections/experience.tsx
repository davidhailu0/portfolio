import { useTranslations } from 'next-intl';
import { ArrowUpRight, Award, GraduationCap, Languages } from 'lucide-react';
import { certifications, education, experiences } from '@/content/work';
import { profile } from '@/content/profile';
import { SectionHeading } from '@/components/section-heading';
import { Reveal } from '@/components/reveal';
import { Badge } from '@/components/ui/badge';

export function Experience() {
  const t = useTranslations('Experience');
  const tEdu = useTranslations('Education');

  return (
    <section id="experience" className="section-pad border-border relative border-t">
      <div className="container-shell">
        <SectionHeading
          eyebrow={t('eyebrow')}
          title={t('title')}
          description={t('description')}
        />

        <ol className="mt-12 md:mt-16">
          {experiences.map((item, index) => (
            <Reveal as="li" key={`${item.company}-${item.period}`}>
              <article className="group border-border relative grid gap-5 border-l pb-12 pl-6 last:pb-0 md:grid-cols-[0.34fr_1fr] md:gap-10 md:pl-10">
                <span
                  aria-hidden="true"
                  className="border-primary/50 bg-background group-hover:bg-primary absolute top-1.5 -left-[4.5px] size-2 rounded-full border transition-colors duration-500"
                />

                <div className="flex flex-col gap-1.5">
                  <p className="text-muted-foreground font-mono text-[0.625rem] tracking-[0.12em] uppercase">
                    {item.period}
                  </p>
                  <p className="text-muted-foreground font-mono text-[0.5625rem] tracking-[0.14em] uppercase">
                    {item.location}
                  </p>
                  {index === 0 ? (
                    <span className="bg-primary text-primary-foreground mt-2 inline-flex w-fit items-center gap-1.5 rounded-full px-2 py-0.5 font-mono text-[0.5rem] tracking-[0.12em] uppercase">
                      <span className="animate-pulse-dot bg-primary-foreground size-1 rounded-full" />
                      Latest
                    </span>
                  ) : null}
                </div>

                <div>
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="font-sans text-xl tracking-tight">{item.role}</h3>
                    <span className="text-muted-foreground text-sm">
                      {item.company}
                    </span>
                  </div>

                  <p className="text-muted-foreground mt-2.5 max-w-2xl text-sm leading-relaxed text-pretty">
                    {item.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {item.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="text-muted-foreground flex gap-3 text-[0.8125rem] leading-relaxed"
                      >
                        <span
                          aria-hidden="true"
                          className="bg-primary/50 mt-[0.6em] h-px w-3 shrink-0"
                        />
                        <span className="text-pretty">{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {item.stack.map((tech) => (
                      <li key={tech}>
                        <Badge variant="outline">{tech}</Badge>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </ol>

        <div className="border-border mt-16 grid gap-4 border-t pt-10 lg:grid-cols-3">
          <Reveal className="lg:col-span-2">
            <article className="border-border bg-card/30 flex h-full flex-col rounded-2xl border p-6">
              <div className="flex items-center gap-2.5">
                <GraduationCap className="text-primary size-4" />
                <p className="mono-label text-[0.5625rem]">{tEdu('eyebrow')}</p>
              </div>
              <h3 className="mt-4 font-sans text-lg tracking-tight">
                {education.degree}
              </h3>
              <p className="text-foreground/75 mt-1 text-sm">{education.school}</p>
              <p className="text-muted-foreground mt-1 font-mono text-[0.625rem] tracking-[0.1em] uppercase">
                {education.period}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {education.details.map((detail) => (
                  <Badge key={detail} variant="outline">
                    {detail}
                  </Badge>
                ))}
              </div>
              <p className="text-muted-foreground mt-4 text-xs leading-relaxed">
                {education.capstone}
              </p>
            </article>
          </Reveal>

          <Reveal delay={0.08}>
            <article className="border-border bg-card/30 flex h-full flex-col rounded-2xl border p-6">
              <div className="flex items-center gap-2.5">
                <Languages className="text-accent size-4" />
                <p className="mono-label text-[0.5625rem]">{tEdu('languages')}</p>
              </div>
              <ul className="mt-4 space-y-3">
                {profile.languages.map((language) => (
                  <li key={language.name}>
                    <p className="text-foreground/85 text-sm">{language.name}</p>
                    <p className="text-muted-foreground text-[0.6875rem]">
                      {language.level}
                    </p>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        </div>

        <Reveal className="mt-4">
          <div className="border-border bg-card/30 rounded-2xl border p-6">
            <div className="flex items-center gap-2.5">
              <Award className="text-primary size-4" />
              <p className="mono-label text-[0.5625rem]">{tEdu('certifications')}</p>
            </div>
            <ul className="mt-5 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
              {certifications.map((certification) => (
                <li key={certification.name} className="group">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-foreground/85 text-[0.8125rem] leading-snug">
                      {certification.name}
                    </h4>
                    <ArrowUpRight className="text-muted-foreground/40 group-hover:text-primary mt-0.5 size-3 shrink-0 transition-colors" />
                  </div>
                  <p className="text-muted-foreground mt-1 font-mono text-[0.5625rem] tracking-[0.1em] uppercase">
                    {certification.issuer} · {certification.note}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
