'use client';

import { useEffect, useRef } from 'react';
import { useTranslations } from 'next-intl';
import { MoveDown } from 'lucide-react';
import { Reveal } from '@/components/reveal';

export function ScrollStory() {
  const t = useTranslations('Story');
  const sectionRef = useRef<HTMLElement>(null);
  const beatsRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);

  const beats = [
    {
      label: t('beat1Label'),
      title: t('beat1Title'),
      body: t('beat1Body'),
    },
    {
      label: t('beat2Label'),
      title: t('beat2Title'),
      body: t('beat2Body'),
    },
    {
      label: t('beat3Label'),
      title: t('beat3Title'),
      body: t('beat3Body'),
    },
  ];

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let cancelled = false;
    let context: { revert: () => void } | undefined;
    let observer: IntersectionObserver | undefined;

    const init = async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import('gsap'),
        import('gsap/ScrollTrigger'),
      ]);

      if (cancelled) return;

      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        const mediaQuery = gsap.matchMedia();

        mediaQuery.add('(min-width: 1024px)', () => {
          const section = sectionRef.current;
          const beatElements = beatsRef.current
            ? Array.from(beatsRef.current.querySelectorAll<HTMLElement>('[data-beat]'))
            : [];

          if (!section || beatElements.length === 0) return;

          gsap.set(beatElements, { autoAlpha: 0, y: 18 });

          const video = videoRef.current;

          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: 'top top',
              end: '+=190%',
              pin: true,
              scrub: 0.7,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                if (progressRef.current) {
                  progressRef.current.style.transform = `scaleX(${self.progress})`;
                }

                if (video && Number.isFinite(video.duration) && video.duration > 0) {
                  video.currentTime = self.progress * (video.duration - 0.06);
                }
              },
            },
          });

          beatElements.forEach((beat, index) => {
            timeline.to(
              beat,
              { autoAlpha: 1, y: 0, duration: 0.35, ease: 'power2.out' },
              index,
            );

            if (index < beatElements.length - 1) {
              timeline.to(
                beat,
                { autoAlpha: 0, y: -10, duration: 0.25, ease: 'power2.in' },
                index + 0.62,
              );
            }
          });

          timeline.to({}, { duration: 0.4 });
        });

        return () => mediaQuery.kill();
      }, sectionRef);

      context = ctx;
    };

    /* GSAP is a large chunk; only evaluate it when the story is close. */
    const section = sectionRef.current;
    if (section) {
      observer = new IntersectionObserver(
        (entries) => {
          if (!entries[0]?.isIntersecting) return;
          observer?.disconnect();
          observer = undefined;
          void init();
        },
        { rootMargin: '600px 0px' },
      );
      observer.observe(section);
    }

    return () => {
      cancelled = true;
      observer?.disconnect();
      context?.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="story-title"
      className="border-border bg-surface/30 relative overflow-hidden border-y"
    >
      <div className="container-shell flex min-h-[100svh] flex-col justify-center py-20 lg:py-24">
        <Reveal className="max-w-2xl">
          <p className="mono-label flex items-center gap-3">
            <span aria-hidden="true" className="bg-primary/60 h-px w-8" />
            {t('eyebrow')}
          </p>
          <h2 id="story-title" className="text-section mt-5 text-balance">
            {t('title')}
          </h2>
          <p className="text-muted-foreground mt-5 max-w-xl text-sm leading-relaxed text-pretty">
            {t('lead')}
          </p>
        </Reveal>

        <div className="mt-12 grid items-center gap-10 lg:mt-14 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-16">
          <div className="relative">
            <div className="dark hairline bg-card relative aspect-[4/3] overflow-hidden rounded-2xl">
              <video
                ref={videoRef}
                src="/media/hero-scrub.mp4"
                poster="/media/hero-poster.webp"
                muted
                playsInline
                preload="metadata"
                aria-hidden="true"
                tabIndex={-1}
                className="h-full w-full object-cover"
              />

              <div className="from-background/70 to-background/20 pointer-events-none absolute inset-0 bg-gradient-to-t via-transparent" />

              <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between gap-3">
                <span className="border-border bg-background/55 text-muted-foreground inline-flex items-center gap-2 rounded-full border px-2.5 py-1 font-mono text-[0.5625rem] tracking-[0.14em] uppercase backdrop-blur-sm">
                  <MoveDown className="size-3" />
                  {t('scrubLabel')}
                </span>
                <span className="text-muted-foreground font-mono text-[0.5625rem]">
                  REEL / 01
                </span>
              </div>

              <div className="bg-border absolute right-0 bottom-0 left-0 h-px">
                <span
                  ref={progressRef}
                  className="bg-primary block h-px origin-left scale-x-0"
                />
              </div>
            </div>

            <div
              aria-hidden="true"
              className="bg-primary/5 pointer-events-none absolute -inset-6 -z-10 rounded-full blur-3xl"
            />
          </div>

          <div ref={beatsRef} className="flex flex-col gap-8 lg:gap-10">
            {beats.map((beat) => (
              <div
                key={beat.label}
                data-beat
                className="border-border border-l pl-5 lg:pl-6"
              >
                <p className="mono-label text-primary">{beat.label}</p>
                <h3 className="mt-2.5 font-sans text-xl tracking-tight text-balance sm:text-2xl">
                  {beat.title}
                </h3>
                <p className="text-muted-foreground mt-2.5 max-w-md text-sm leading-relaxed text-pretty">
                  {beat.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
