'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import { Check, Loader2, Send } from 'lucide-react';
import { contactSchema, type ContactValues } from '@/lib/contact-schema';
import { siteConfig } from '@/lib/site';
import { sendContactMessage } from '@/app/actions/contact';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

type FormStatus = 'idle' | 'success' | 'error' | 'not-configured' | 'rate-limited';

function fieldMessage(
  key: 'name' | 'email' | 'message',
  message: string | undefined,
  t: ReturnType<typeof useTranslations<'Contact'>>,
) {
  if (!message) return null;

  if (message === 'invalidEmail') return t('invalidEmail');
  if (message === 'shortMessage') return t('shortMessage');
  return t('required');
}

export function ContactForm() {
  const t = useTranslations('Contact');
  const [status, setStatus] = useState<FormStatus>('idle');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: '', email: '', message: '', company: '' },
  });

  const onSubmit = async (values: ContactValues) => {
    setStatus('idle');

    try {
      const result = await sendContactMessage(values);

      if (result.status === 'success') {
        setStatus('success');
        reset();
        return;
      }

      setStatus(result.status === 'invalid' ? 'error' : result.status);
    } catch {
      setStatus('error');
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="border-border bg-card/50 relative overflow-hidden rounded-2xl border p-5 backdrop-blur-sm sm:p-7"
    >
      <div
        aria-hidden="true"
        className="bg-primary/10 pointer-events-none absolute -top-24 -right-24 size-56 rounded-full blur-3xl"
      />

      <div className="relative grid gap-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="grid gap-2">
            <Label htmlFor="contact-name">{t('name')}</Label>
            <Input
              id="contact-name"
              autoComplete="name"
              placeholder={t('namePlaceholder')}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'contact-name-error' : undefined}
              {...register('name')}
            />
            {errors.name ? (
              <p
                id="contact-name-error"
                role="alert"
                className="text-destructive text-[0.6875rem]"
              >
                {fieldMessage('name', errors.name.message, t)}
              </p>
            ) : null}
          </div>

          <div className="grid gap-2">
            <Label htmlFor="contact-email">{t('email')}</Label>
            <Input
              id="contact-email"
              type="email"
              autoComplete="email"
              placeholder={t('emailPlaceholder')}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'contact-email-error' : undefined}
              {...register('email')}
            />
            {errors.email ? (
              <p
                id="contact-email-error"
                role="alert"
                className="text-destructive text-[0.6875rem]"
              >
                {fieldMessage('email', errors.email.message, t)}
              </p>
            ) : null}
          </div>
        </div>

        <div className="grid gap-2">
          <Label htmlFor="contact-message">{t('message')}</Label>
          <Textarea
            id="contact-message"
            placeholder={t('messagePlaceholder')}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'contact-message-error' : undefined}
            {...register('message')}
          />
          {errors.message ? (
            <p
              id="contact-message-error"
              role="alert"
              className="text-destructive text-[0.6875rem]"
            >
              {fieldMessage('message', errors.message.message, t)}
            </p>
          ) : null}
        </div>

        <div
          aria-hidden="true"
          className="absolute top-0 left-[-9999px] h-px w-px overflow-hidden"
        >
          <label htmlFor="contact-company">{t('honeypot')}</label>
          <input
            id="contact-company"
            tabIndex={-1}
            autoComplete="off"
            {...register('company')}
          />
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <Button type="submit" size="lg" disabled={isSubmitting} className="min-w-44">
            {isSubmitting ? (
              <>
                <Loader2 className="animate-spin" />
                {t('sending')}
              </>
            ) : (
              <>
                <Send />
                {t('send')}
              </>
            )}
          </Button>
          <p className="text-muted-foreground font-mono text-[0.5625rem] tracking-[0.1em] uppercase">
            {t('direct')}{' '}
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-muted-foreground hover:text-foreground tracking-normal normal-case underline-offset-4 hover:underline"
            >
              {siteConfig.email}
            </a>
          </p>
        </div>

        <div aria-live="polite" aria-atomic="true">
          {status === 'success' ? (
            <p className="text-primary flex items-start gap-2 text-sm">
              <Check className="mt-0.5 size-4 shrink-0" />
              {t('success')}
            </p>
          ) : null}
          {status === 'not-configured' ? (
            <p className="text-muted-foreground text-sm">
              {t('notConfigured')}{' '}
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-foreground underline underline-offset-4"
              >
                {siteConfig.email}
              </a>
              .
            </p>
          ) : null}
          {status === 'error' ? (
            <p className="text-destructive text-sm">
              {t('error')}{' '}
              <a
                href={`mailto:${siteConfig.email}`}
                className="underline underline-offset-4"
              >
                {siteConfig.email}
              </a>
            </p>
          ) : null}
          {status === 'rate-limited' ? (
            <p className="text-destructive text-sm">
              {t('rateLimited')} {t('error')}
            </p>
          ) : null}
        </div>
      </div>
    </form>
  );
}
