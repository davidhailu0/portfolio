import { z } from 'zod';

export const contactSchema = z.object({
  /** Honeypot: real users leave this empty. */
  company: z.string().max(200).optional(),
  name: z.string().trim().min(2, 'required').max(80, 'required'),
  email: z.string().trim().email('invalidEmail').max(160),
  message: z.string().trim().min(20, 'shortMessage').max(5000, 'shortMessage'),
});

export type ContactValues = z.infer<typeof contactSchema>;
