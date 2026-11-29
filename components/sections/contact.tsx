import { useTranslations } from 'next-intl';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { profile } from '@/content/profile';
import { siteConfig } from '@/lib/site';
import { Reveal } from '@/components/reveal';
import { ContactFormLazy } from '@/components/contact-form-lazy';
import { SocialLinks } from '@/components/social-links';

export function Contact() {
  const t = useTranslations('Contact');

  return (
    <section
      id="contact"
      className="section-pad border-border relative overflow-hidden border-t"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage: 'url(/media/atmosphere-contact-poster.webp)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div
        aria-hidden="true"
        className="from-background via-background/85 to-background pointer-events-none absolute inset-0 bg-gradient-to-b"
      />

      <div className="container-shell relative">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <Reveal>
            <p className="mono-label flex items-center gap-3">
              <span aria-hidden="true" className="bg-primary/60 h-px w-8" />
              {t('eyebrow')}
            </p>
            <h2 className="text-section mt-5 max-w-xl text-balance">{t('title')}</h2>
            <p className="text-muted-foreground mt-5 max-w-md text-sm leading-relaxed text-pretty">
              {t('description')}
            </p>

            <div className="mt-9 grid gap-4">
              <a
                href={`mailto:${profile.email}`}
                className="group border-border bg-card/30 hover:border-primary/30 hover:bg-card/60 flex items-center justify-between rounded-xl border px-4 py-3.5 transition-colors"
              >
                <span className="flex items-center gap-3">
                  <Mail className="text-primary size-4" />
                  <span className="text-foreground/85 text-sm">{profile.email}</span>
                </span>
                <ArrowUpRight className="text-muted-foreground size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={`tel:${profile.phone.replace(/\s/g, '')}`}
                className="group border-border bg-card/30 hover:border-primary/30 hover:bg-card/60 flex items-center justify-between rounded-xl border px-4 py-3.5 transition-colors"
              >
                <span className="flex items-center gap-3">
                  <Phone className="text-primary size-4" />
                  <span className="text-foreground/85 text-sm">{profile.phone}</span>
                </span>
                <ArrowUpRight className="text-muted-foreground size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <div className="border-border bg-card/30 flex items-center justify-between rounded-xl border px-4 py-3.5">
                <span className="flex items-center gap-3">
                  <MapPin className="text-muted-foreground size-4" />
                  <span className="text-foreground/85 text-sm">{profile.location}</span>
                </span>
                <span className="text-muted-foreground font-mono text-[0.5625rem] tracking-[0.12em] uppercase">
                  EAT / UTC+3
                </span>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <SocialLinks />
              <p className="text-muted-foreground inline-flex items-center gap-2 font-mono text-[0.5625rem] tracking-[0.12em] uppercase">
                <span className="animate-pulse-dot bg-primary size-1.5 rounded-full" />
                {t('formStatus')}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <ContactFormLazy />
            <p className="text-muted-foreground mt-4 text-center text-[0.625rem] leading-relaxed">
              {t('privacy')}{' '}
              <a
                href={`mailto:${siteConfig.email}`}
                className="underline-offset-4 hover:underline"
              >
                {siteConfig.email}
              </a>
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
