import { profile } from '@/content/profile';
import { siteConfig, siteUrl } from '@/lib/site';
import type { Project } from '@/content/schema';

export function personJsonLd(locale: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: profile.role,
    description: profile.summary,
    url: `${siteUrl}/${locale}`,
    email: `mailto:${profile.email}`,
    telephone: profile.phone,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Addis Ababa',
      addressCountry: 'ET',
    },
    sameAs: profile.socials
      .filter((social) => social.icon !== 'mail')
      .map((social) => social.href),
    knowsLanguage: profile.languages.map((language) => language.name),
    knowsAbout: [
      'AI agents',
      'Retrieval-augmented generation',
      'Full-stack development',
      'Payments',
      'Workflow automation',
      'PostgreSQL',
    ],
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'Addis Ababa Science and Technology University',
    },
  };
}

export function projectJsonLd(project: Project, locale: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.name,
    description: project.tagline,
    dateCreated: project.year,
    url: `${siteUrl}/${locale}/projects/${project.slug}`,
    creator: {
      '@type': 'Person',
      name: siteConfig.name,
      url: siteUrl,
    },
    keywords: project.stack.join(', '),
  };
}

export function jsonLdScript(data: unknown) {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
