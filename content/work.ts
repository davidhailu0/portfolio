import type { Certification, Education, Experience, SkillGroup } from './schema';

const rawExperience = [
  {
    company: 'Alpha System Solutions',
    role: 'Full Stack Developer',
    period: 'Aug 2024 — Mar 2025',
    location: 'Addis Ababa',
    summary:
      'A restaurant management platform for 1,000+ users, from authentication to real-time analytics.',
    highlights: [
      'Built a restaurant management platform for 1,000+ users with Google, Facebook and OTP sign-in, using React.js and Spring Boot.',
      'Designed AI-driven recommendation engines, a rating system and real-time KPI dashboards.',
      'Automated background tasks with Celery and Redis; cut average API response time by 15% with Redis caching.',
      'Ran deployment and cloud infrastructure on AWS, keeping uptime at 99.9% through proactive monitoring.',
    ],
    stack: ['React.js', 'Spring Boot', 'Celery', 'Redis', 'AWS'],
  },
  {
    company: 'ZamZam Bank',
    role: 'Full Stack Developer',
    period: 'Dec 2023 — Jul 2024',
    location: 'Addis Ababa',
    summary:
      'Payments infrastructure serving 5,000+ transactions a day across web and USSD.',
    highlights: [
      'Built a POS Payments web service processing 5,000+ transactions a day; raised transaction efficiency by 25%.',
      'Integrated airline and school-fee payments into the bank USSD app, contributing to a 10% rise in digital payment adoption.',
      'Built the Hajj Payment Portal in React.js and Spring Boot for payments across all bank branches, plus its architecture documentation.',
      'Built the frontend and backend of the Online Statement Transaction System.',
    ],
    stack: ['React.js', 'Spring Boot', 'USSD', 'Payments'],
  },
  {
    company: 'Beacon Business Group',
    role: 'Full Stack Developer',
    period: 'Aug 2022 — Jun 2023',
    location: 'Addis Ababa',
    summary: 'Four Next.js products reaching 50,000+ users on a shared backend.',
    highlights: [
      'Built four Next.js web applications for a combined 50,000+ users, lifting engagement by 25%.',
      'Built an Express.js GraphQL API on MongoDB that improved data processing efficiency by 30%.',
      'Redesigned the architecture so a Telegram bot (Telegraf.js) and a Flutter app share one backend, growing the user base by 18%.',
      'Set up a Jenkins CI/CD pipeline that cut manual deployment effort by 40%; deployed Docker containers behind Nginx.',
      'Reached 94% test coverage with Cypress, reducing bug fixes by 35%.',
      'Worked with 3 designers and 2 backend engineers to ship integrated features.',
    ],
    stack: ['Next.js', 'Express.js', 'GraphQL', 'MongoDB', 'Flutter', 'Jenkins'],
  },
  {
    company: 'Zhewu Tech',
    role: 'Full Stack Engineer',
    period: 'May 2021 — Sep 2021',
    location: 'Addis Ababa',
    summary: 'Finance and logistics apps on Spring Boot, Flutter and Google Cloud.',
    highlights: [
      'Built a finance-tracking WeChat applet on a Spring Boot API and MySQL, improving data processing efficiency by 15%.',
      'Built a driver-tracking Flutter app on Google Cloud that reduced operating costs by 20%.',
      'Wrote test cases covering 95% of the mobile app functional requirements.',
    ],
    stack: ['Spring Boot', 'MySQL', 'Flutter', 'Google Cloud'],
  },
] satisfies Experience[];

const rawSkills = [
  {
    id: 'ai',
    label: 'AI & Automation',
    blurb: 'Agents, retrieval pipelines and automation that hold up outside a demo.',
    groups: [
      {
        title: 'AI & LLMs',
        items: [
          'Google Gemini',
          'OpenAI API',
          'OpenRouter',
          'Groq',
          'Ollama',
          'Prompt engineering',
          'RAG',
          'Embeddings & cosine search',
          'Tool calling',
          'Agent loops',
        ],
      },
      {
        title: 'Machine learning',
        items: [
          'Hugging Face',
          'FinBERT',
          'Whisper fine-tuning',
          'PyTorch',
          'TensorFlow / Keras',
          'scikit-learn',
          'Gymnasium',
          'Stable-Baselines3',
          'MLflow',
        ],
      },
      {
        title: 'Agents & bots',
        items: [
          'Telethon',
          'Pyrogram',
          'Telegraf.js',
          'Human-in-the-loop approval',
          'Scheduled & event-driven jobs',
        ],
      },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    blurb: 'APIs, payments and integrations built for real transaction volumes.',
    groups: [
      {
        title: 'Languages',
        items: [
          'Python',
          'TypeScript',
          'JavaScript',
          'Java',
          'Dart',
          'Go',
          'Rust',
          'C#',
          'C++',
        ],
      },
      {
        title: 'Frameworks',
        items: [
          'FastAPI',
          'Django',
          'Node.js',
          'Express.js',
          'NestJS',
          'Spring Boot',
          'Laravel',
        ],
      },
      {
        title: 'Integrations',
        items: [
          'REST APIs',
          'GraphQL',
          'OAuth (Google, Facebook)',
          'OTP authentication',
          'USSD',
          'POS & bank payments',
        ],
      },
    ],
  },
  {
    id: 'data',
    label: 'Data & Cloud',
    blurb: 'Queues, caching and deployment pipelines that keep services responsive.',
    groups: [
      {
        title: 'Queues & data',
        items: ['Celery', 'Redis', 'PostgreSQL', 'MongoDB', 'MySQL'],
      },
      {
        title: 'Cloud & DevOps',
        items: [
          'AWS',
          'Google Cloud',
          'Docker',
          'Docker Compose',
          'Dokploy',
          'Nginx',
          'Jenkins',
          'GitHub Actions',
        ],
      },
      {
        title: 'Testing',
        items: ['Cypress', 'pytest', 'Test coverage reporting'],
      },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend & Mobile',
    blurb: 'Interfaces that make complex automation understandable.',
    groups: [
      {
        title: 'Frontend',
        items: ['React', 'Next.js', 'Redux', 'Tailwind CSS', 'HTML5', 'CSS3'],
      },
      {
        title: 'Mobile',
        items: ['Flutter', 'React Native'],
      },
      {
        title: 'Collaboration',
        items: ['Figma', 'Git', 'Agile delivery', 'Architecture documentation'],
      },
    ],
  },
] satisfies SkillGroup[];

export const experiences: Experience[] = rawExperience;
export const skillGroups: SkillGroup[] = rawSkills;

export const education = {
  degree: 'B.Sc. in Software Engineering',
  school: 'Addis Ababa Science and Technology University',
  period: 'Sep 2018 — Jun 2022',
  details: ['GPA 3.84', "Dean's List (Spring 2021)"],
  capstone:
    'Capstone: a real-time traffic management system built in Java and Spring Boot.',
} satisfies Education;

export const certifications: Certification[] = [
  {
    name: 'IBM Data Science Professional Certificate',
    issuer: 'Coursera',
    note: 'Applied Pandas, NumPy and scikit-learn to real datasets.',
  },
  {
    name: 'Agile Project Management Fundamentals',
    issuer: 'Coursera',
    note: 'Apr — Jun 2023',
  },
  {
    name: 'Effective Communication Skills',
    issuer: 'LinkedIn Learning',
    note: 'Jan — Mar 2023',
  },
  {
    name: 'Data Structures and Algorithms',
    issuer: 'freeCodeCamp',
    note: 'Plus front-end development certification.',
  },
] satisfies Certification[];
