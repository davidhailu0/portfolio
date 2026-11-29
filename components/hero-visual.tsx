'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';

const HeroScene = dynamic(() => import('@/components/three/hero-scene'), {
  ssr: false,
  loading: () => null,
});

function supportsWebGL() {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      canvas.getContext('webgl2') ||
      canvas.getContext('webgl') ||
      canvas.getContext('experimental-webgl'),
    );
  } catch {
    return false;
  }
}

export function HeroVisual() {
  const [showScene, setShowScene] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion || !supportsWebGL()) return;

    let cancelled = false;
    let timer = 0;

    /* Let the poster and text paint before probing the GPU. */
    timer = window.setTimeout(() => {
      void import('detect-gpu')
        .then(({ getGPUTier }) => getGPUTier({ failIfMajorPerformanceCaveat: true }))
        .then((tier) => {
          if (!cancelled && tier.tier >= 2) setShowScene(true);
        })
        .catch(() => {
          // Measurement failed: keep the poster and save the GPU work.
        });
    }, 1200);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      <Image
        src="/media/hero-poster.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-75"
      />

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_68%_38%,transparent_0%,rgba(5,6,10,0.35)_52%,rgba(5,6,10,0.92)_100%)]" />
      <div className="from-background/55 via-background/20 to-background absolute inset-0 bg-gradient-to-b" />

      {showScene ? (
        <div className="pointer-events-none absolute inset-0 opacity-90">
          <HeroScene />
        </div>
      ) : null}

      <div className="grid-lines absolute inset-0 opacity-25" />
    </div>
  );
}
