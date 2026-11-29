export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') ?? 'http://localhost:3000';

export const siteConfig = {
  name: 'Dawit Hailu',
  role: 'Full-Stack Software Engineer',
  location: 'Addis Ababa, Ethiopia',
  email: 'Davidhailu0@gmail.com',
  github: 'https://github.com/davidhailu0',
  linkedin: 'https://linkedin.com/in/dawit-hailu-0/',
  resumePath: '/dawit-hailu-resume.pdf',
  description:
    'Full-stack engineer in Addis Ababa building production AI agents, payment systems and workflow automation.',
};
