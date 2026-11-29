import type { Profile } from './schema';

/* Runtime validation lives in content/validate.ts so client components can
   import this data without shipping Zod. */
export const profile = {
  name: 'Dawit Hailu',
  role: 'Full-Stack Software Engineer',
  tagline: 'I build production systems where AI agents, payments, and people meet.',
  location: 'Addis Ababa, Ethiopia',
  email: 'Davidhailu0@gmail.com',
  phone: '+251 939 093 469',
  availability: 'Open to AI automation and full-stack roles',
  summary:
    'Full-stack engineer building production software since 2021, now focused on AI agents and workflow automation. I connect LLMs, APIs, databases and messaging channels — Telegram, USSD, web — into automations that run reliably in production.',
  focus: [
    {
      title: 'AI agents & LLM apps',
      description:
        'RAG assistants, tool-calling agents and provider-agnostic pipelines using Gemini and OpenAI-compatible models.',
    },
    {
      title: 'Workflow automation',
      description:
        'Telegram and event-driven automations with human-in-the-loop approval, scheduled jobs and safe retries.',
    },
    {
      title: 'Payments & integrations',
      description:
        'Bank, POS, USSD and OAuth integrations built for transaction volumes measured in thousands per day.',
    },
    {
      title: 'Production reliability',
      description:
        'Redis caching, Celery queues, Docker deployments, CI/CD and cloud monitoring behind every system.',
    },
  ],
  socials: [
    { label: 'GitHub', href: 'https://github.com/davidhailu0', icon: 'github' },
    {
      label: 'LinkedIn',
      href: 'https://linkedin.com/in/dawit-hailu-0/',
      icon: 'linkedin',
    },
    { label: 'Email', href: 'mailto:Davidhailu0@gmail.com', icon: 'mail' },
  ],
  languages: [
    { name: 'Amharic', level: 'Native' },
    { name: 'English', level: 'Professional proficiency' },
  ],
  stats: [
    { value: '4+', label: 'Years shipping production software' },
    { value: '50k+', label: 'Users served across products' },
    { value: '99.9%', label: 'Uptime maintained on AWS' },
    { value: '5k+', label: 'Transactions processed per day' },
  ],
} satisfies Profile;
