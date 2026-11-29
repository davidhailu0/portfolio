import { z } from 'zod';

export const localeSchema = z.enum(['en', 'am']);
export type Locale = z.infer<typeof localeSchema>;

export const socialSchema = z.object({
  label: z.string().min(1),
  href: z.string().url(),
  icon: z.enum(['github', 'linkedin', 'mail']),
});

export const statSchema = z.object({
  value: z.string().min(1),
  label: z.string().min(1),
});

export const profileSchema = z.object({
  name: z.string().min(1),
  role: z.string().min(1),
  tagline: z.string().min(1),
  location: z.string().min(1),
  email: z.string().email(),
  phone: z.string().min(1),
  availability: z.string().min(1),
  summary: z.string().min(1),
  focus: z.array(
    z.object({
      title: z.string().min(1),
      description: z.string().min(1),
    }),
  ),
  socials: z.array(socialSchema),
  languages: z.array(z.object({ name: z.string(), level: z.string() })),
  stats: z.array(statSchema),
});

export const mediaRefSchema = z.object({
  poster: z.string().startsWith('/'),
  loop: z.string().startsWith('/').nullable(),
  alt: z.string().min(1),
  /** Generated placeholder until the real product screenshot is supplied. */
  isPlaceholder: z.boolean(),
});

export const projectSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  name: z.string().min(1),
  tagline: z.string().min(1),
  year: z.string().min(4),
  role: z.string().min(1),
  problem: z.string().min(1),
  outcome: z.string().min(1),
  stack: z.array(z.string().min(1)).min(1),
  bullets: z.array(z.string().min(1)).min(2),
  links: z.object({
    repo: z.string().url().nullable(),
    live: z.string().url().nullable(),
  }),
  media: mediaRefSchema,
  accent: z.enum(['cyan', 'violet', 'lime', 'amber']),
  featured: z.boolean(),
  order: z.number().int().nonnegative(),
});

export const experienceSchema = z.object({
  company: z.string().min(1),
  role: z.string().min(1),
  period: z.string().min(1),
  location: z.string().min(1),
  summary: z.string().min(1),
  highlights: z.array(z.string().min(1)).min(1),
  stack: z.array(z.string().min(1)).min(1),
});

export const skillGroupSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  blurb: z.string().min(1),
  groups: z.array(
    z.object({
      title: z.string().min(1),
      items: z.array(z.string().min(1)).min(1),
    }),
  ),
});

export const educationSchema = z.object({
  degree: z.string().min(1),
  school: z.string().min(1),
  period: z.string().min(1),
  details: z.array(z.string().min(1)),
  capstone: z.string().min(1),
});

export const certificationSchema = z.object({
  name: z.string().min(1),
  issuer: z.string().min(1),
  note: z.string().min(1),
});

export const projectFrontmatterSchema = z.object({
  title: z.string().min(1),
  summary: z.string().min(1),
  order: z.number().int().nonnegative(),
});

export type Profile = z.infer<typeof profileSchema>;
export type Project = z.infer<typeof projectSchema>;
export type Experience = z.infer<typeof experienceSchema>;
export type SkillGroup = z.infer<typeof skillGroupSchema>;
export type Education = z.infer<typeof educationSchema>;
export type Certification = z.infer<typeof certificationSchema>;
export type ProjectFrontmatter = z.infer<typeof projectFrontmatterSchema>;
