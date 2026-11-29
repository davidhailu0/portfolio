'use client';

import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';

const ContactForm = dynamic(
  () => import('@/components/contact-form').then((mod) => mod.ContactForm),
  {
    ssr: false,
    loading: () => <FormSkeleton />,
  },
);

function FormSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="border-border bg-card/40 min-h-[480px] animate-pulse rounded-2xl border p-5 sm:min-h-[440px] sm:p-7"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="bg-secondary/50 h-16 rounded-lg" />
        <div className="bg-secondary/50 h-16 rounded-lg" />
      </div>
      <div className="bg-secondary/50 mt-5 h-32 rounded-lg" />
      <div className="bg-secondary/50 mt-5 h-10 w-40 rounded-full" />
    </div>
  );
}

/**
 * React Hook Form and its Zod resolver are only needed once someone reaches
 * the form, so they stay out of the initial bundle.
 */
export function ContactFormLazy() {
  const hostRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host || visible) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        setVisible(true);
        observer.disconnect();
      },
      { rootMargin: '600px 0px' },
    );

    observer.observe(host);
    return () => observer.disconnect();
  }, [visible]);

  return (
    <div ref={hostRef} className="min-h-[480px] sm:min-h-[440px]">
      {visible ? <ContactForm /> : <FormSkeleton />}
    </div>
  );
}
