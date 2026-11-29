'use server';

import { headers } from 'next/headers';
import { Resend } from 'resend';
import { contactSchema } from '@/lib/contact-schema';

export type ContactResult = {
  status: 'success' | 'error' | 'not-configured' | 'rate-limited' | 'invalid';
};

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;

type Bucket = { count: number; resetAt: number };

const buckets = new Map<string, Bucket>();

function isRateLimited(ip: string) {
  const now = Date.now();
  const bucket = buckets.get(ip);

  if (!bucket || bucket.resetAt < now) {
    buckets.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  bucket.count += 1;
  return bucket.count > RATE_LIMIT_MAX;
}

function readString(value: unknown) {
  return typeof value === 'string' ? value : '';
}

export async function sendContactMessage(input: unknown): Promise<ContactResult> {
  const raw =
    typeof input === 'object' && input !== null
      ? (input as Record<string, unknown>)
      : {};

  // Honeypot: pretend everything worked, send nothing.
  if (readString(raw.company).trim().length > 0) {
    return { status: 'success' };
  }

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    return { status: 'invalid' };
  }

  const requestHeaders = await headers();
  const forwardedFor = requestHeaders.get('x-forwarded-for');
  const ip = forwardedFor?.split(',')[0]?.trim() || 'unknown';

  if (isRateLimited(ip)) {
    return { status: 'rate-limited' };
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return { status: 'not-configured' };
  }

  const to = process.env.CONTACT_TO_EMAIL ?? 'Davidhailu0@gmail.com';
  const from = process.env.CONTACT_FROM_EMAIL ?? 'Portfolio <onboarding@resend.dev>';

  const { name, email, message } = parsed.data;

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: email,
      subject: `Portfolio inquiry from ${name}`,
      text: [`Name: ${name}`, `Email: ${email}`, '', message].join('\n'),
    });

    if (error) {
      return { status: 'error' };
    }

    return { status: 'success' };
  } catch {
    return { status: 'error' };
  }
}
