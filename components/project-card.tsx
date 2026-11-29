'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import type { Project } from '@/content/schema';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

const accentClass = {
  cyan: 'bg-primary',
  violet: 'bg-accent',
  lime: 'bg-[oklch(0.78_0.16_140)]',
  amber: 'bg-[oklch(0.8_0.15_75)]',
} as const;

const glowClass = {
  cyan: 'group-hover:shadow-[0_0_80px_-30px_var(--glow)]',
  violet: 'group-hover:shadow-[0_0_80px_-30px_var(--accent)]',
  lime: 'group-hover:shadow-[0_0_80px_-30px_oklch(0.78_0.16_140_/_0.5)]',
  amber: 'group-hover:shadow-[0_0_80px_-30px_oklch(0.8_0.15_75_/_0.5)]',
} as const;

type ProjectCardProps = {
  project: Project;
  index: number;
};

export function ProjectCard({ project, index }: ProjectCardProps) {
  const t = useTranslations('Common');
  const videoRef = useRef<HTMLVideoElement>(null);
  const cardRef = useRef<HTMLAnchorElement>(null);

  const play = () => {
    void videoRef.current?.play().catch(() => {
      // Autoplay refused; the poster stays in place.
    });
  };

  const pause = () => {
    const video = videoRef.current;
    if (!video) return;
    video.pause();
    video.currentTime = 0;
  };

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const coarsePointer = window.matchMedia('(hover: none)').matches;
    if (!coarsePointer) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) play();
          else pause();
        }
      },
      { threshold: 0.55 },
    );

    observer.observe(card);
    return () => observer.disconnect();
  }, []);

  return (
    <Link
      ref={cardRef}
      href={`/projects/${project.slug}`}
      onMouseEnter={play}
      onMouseLeave={pause}
      onFocus={play}
      onBlur={pause}
      className={cn(
        'group border-border bg-card/40 hover:border-foreground/20 relative block overflow-hidden rounded-2xl border transition-[border-color,box-shadow,transform] duration-500 hover:-translate-y-1',
        glowClass[project.accent],
      )}
    >
      <div className="dark bg-background text-foreground relative aspect-[16/10] overflow-hidden">
        <Image
          src={project.media.poster}
          alt={project.media.alt}
          fill
          sizes="(min-width: 1024px) 58vw, 100vw"
          className="ease-out-expo object-cover transition-transform duration-[1.2s] group-hover:scale-[1.035]"
        />

        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          tabIndex={-1}
          className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100 group-focus-visible:opacity-100"
        >
          {project.media.loop ? (
            <source
              src={project.media.loop.replace(/\.mp4$/, '.webm')}
              type="video/webm"
            />
          ) : null}
          {project.media.loop ? (
            <source src={project.media.loop} type="video/mp4" />
          ) : null}
        </video>

        <div className="from-card via-card/10 absolute inset-0 bg-gradient-to-t to-transparent opacity-90" />
        <div className="from-background/10 to-background/60 absolute inset-0 bg-gradient-to-br via-transparent" />

        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-5">
          <span className="border-border bg-background/60 text-foreground/85 inline-flex items-center gap-2 rounded-full border px-2 py-1 font-mono text-[0.5625rem] tracking-[0.16em] uppercase backdrop-blur-sm">
            <span
              aria-hidden="true"
              className={cn('size-1.5 rounded-full', accentClass[project.accent])}
            />
            0{index + 1} / {project.year}
          </span>
          <span className="border-border bg-background/40 text-muted-foreground group-hover:border-primary/40 group-hover:text-foreground grid size-8 place-items-center rounded-full border backdrop-blur-sm transition-all duration-300">
            <ArrowUpRight className="size-3.5" />
          </span>
        </div>

        <div className="absolute right-5 bottom-5 left-5">
          <h3 className="font-sans text-[clamp(1.2rem,2.2vw,1.75rem)] leading-tight tracking-tight text-balance">
            {project.name}
          </h3>
        </div>
      </div>

      <div className="flex flex-col gap-4 p-5 pt-4">
        <p className="mono-label text-[0.5625rem] leading-relaxed">{project.role}</p>
        <p className="text-muted-foreground max-w-lg text-sm leading-relaxed text-pretty">
          {project.tagline}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {project.stack.slice(0, 4).map((tech) => (
            <Badge key={tech} variant="outline">
              {tech}
            </Badge>
          ))}
          {project.stack.length > 4 ? (
            <Badge variant="outline">+{project.stack.length - 4}</Badge>
          ) : null}
        </div>

        <span className="text-foreground/80 group-hover:text-primary mt-1 inline-flex items-center gap-1.5 font-mono text-[0.625rem] tracking-[0.12em] uppercase transition-colors">
          {t('caseStudy')}
          <ArrowUpRight className="size-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </Link>
  );
}
