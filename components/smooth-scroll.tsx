'use client';

import { useEffect } from 'react';

export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    let disposed = false;
    let lenisInstance: import('lenis').default | null = null;
    let tickerCallback: ((time: number) => void) | null = null;
    let ticker: typeof import('gsap').default.ticker | null = null;
    let scrollToTarget: ((target: Element) => void) | null = null;

    const onAnchorClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element) || event.defaultPrevented) return;
      const anchor = event.target.closest('a');
      if (!anchor) return;
      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname !== window.location.pathname) return;
      if (!url.hash) return;

      const target = document.querySelector(url.hash);
      if (!target) return;

      event.preventDefault();
      scrollToTarget?.(target);
      window.history.pushState(null, '', url.hash);
    };

    const init = async () => {
      const [{ default: Lenis }, { default: gsap }, { ScrollTrigger }] =
        await Promise.all([
          import('lenis'),
          import('gsap'),
          import('gsap/ScrollTrigger'),
        ]);

      if (disposed) return;

      gsap.registerPlugin(ScrollTrigger);

      const lenis = new Lenis({
        lerp: 0.095,
        wheelMultiplier: 1,
        touchMultiplier: 1.4,
        smoothWheel: true,
      });
      lenisInstance = lenis;
      scrollToTarget = (target) =>
        lenis.scrollTo(target, { offset: -84, duration: 1.1 });

      lenis.on('scroll', ScrollTrigger.update);

      const raf = (time: number) => lenis.raf(time * 1000);
      tickerCallback = raf;
      ticker = gsap.ticker;
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);

      document.addEventListener('click', onAnchorClick);
    };

    /* Smooth scrolling is an enhancement: keep it off the critical path
       until the visitor actually scrolls or presses a key. */
    const events = ['wheel', 'touchstart', 'keydown'] as const;
    let started = false;
    const start = () => {
      if (started) return;
      started = true;
      events.forEach((event) => window.removeEventListener(event, start));
      void init();
    };

    events.forEach((event) => window.addEventListener(event, start, { passive: true }));

    return () => {
      disposed = true;
      events.forEach((event) => window.removeEventListener(event, start));
      document.removeEventListener('click', onAnchorClick);
      if (ticker && tickerCallback) ticker.remove(tickerCallback);
      lenisInstance?.destroy();
    };
  }, []);

  return null;
}
