'use client';

import { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { profile } from '@/content/profile';
import { usePrefersReducedMotion } from '@/hooks/use-prefers-reduced-motion';
import { cn } from '@/lib/utils';

const command = 'whoami';

export function AboutTerminal() {
  const t = useTranslations('About');
  const reduceMotion = usePrefersReducedMotion();
  const [typed, setTyped] = useState('');
  const [finished, setFinished] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    if (reduceMotion) return;

    let index = 0;
    const interval = window.setInterval(() => {
      index += 1;
      setTyped(command.slice(0, index));

      if (index >= command.length) {
        window.clearInterval(interval);
        timeoutRef.current = window.setTimeout(() => setFinished(true), 240);
      }
    }, 78);

    return () => {
      window.clearInterval(interval);
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    };
  }, [reduceMotion]);

  const displayCommand = reduceMotion ? command : typed;
  const done = reduceMotion || finished;

  return (
    <div className="hairline border-border overflow-hidden rounded-2xl border bg-[oklch(0.115_0.012_265)] shadow-[0_30px_80px_-40px_rgba(0,0,0,0.8)]">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-[oklch(0.65_0.18_25)]" />
          <span className="size-2.5 rounded-full bg-[oklch(0.8_0.15_85)]" />
          <span className="size-2.5 rounded-full bg-[oklch(0.72_0.16_150)]" />
        </div>
        <p className="font-mono text-[0.625rem] tracking-wide text-white/70">
          {t('terminalTitle')}
        </p>
        <span className="font-mono text-[0.5625rem] tracking-[0.14em] text-white/60 uppercase">
          zsh
        </span>
      </div>

      <div className="p-5 sm:p-6">
        <div className="flex items-center gap-2 font-mono text-[0.75rem] sm:text-[0.8125rem]">
          <span className="text-primary">➜</span>
          <span className="text-accent/90">~</span>
          <span className="text-white/70">$</span>
          <span className="text-white/90">{displayCommand}</span>
          <span
            aria-hidden="true"
            className={cn(
              'bg-primary/80 ml-0.5 inline-block h-4 w-[7px]',
              done ? 'opacity-0' : 'animate-blink',
            )}
          />
        </div>

        <div
          className={cn(
            'mt-5 grid gap-4 transition-opacity duration-700',
            done ? 'opacity-100' : 'opacity-0',
          )}
        >
          <p className="max-w-xl text-sm leading-relaxed text-pretty text-white/80">
            {profile.summary}
          </p>

          <dl className="grid gap-2 font-mono text-[0.6875rem] leading-relaxed">
            <div className="flex flex-wrap gap-x-3">
              <dt className="w-20 shrink-0 text-white/65">location</dt>
              <dd className="text-white/75">{profile.location}</dd>
            </div>
            <div className="flex flex-wrap gap-x-3">
              <dt className="w-20 shrink-0 text-white/65">focus</dt>
              <dd className="text-white/75">ai agents · automation · payments</dd>
            </div>
            <div className="flex flex-wrap gap-x-3">
              <dt className="w-20 shrink-0 text-white/65">status</dt>
              <dd className="text-[oklch(0.82_0.15_195)]">{profile.availability}</dd>
            </div>
            <div className="flex flex-wrap gap-x-3">
              <dt className="w-20 shrink-0 text-white/65">languages</dt>
              <dd className="text-white/75">
                {profile.languages.map((language) => language.name).join(' · ')}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
