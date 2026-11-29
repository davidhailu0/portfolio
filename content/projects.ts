import type { Project } from './schema';

const rawProjects = [
  {
    slug: 'telegram-job-agent',
    name: 'Telegram Job-Application Agent',
    tagline: 'Human-approved job applications, without the tab-hopping.',
    year: '2025',
    role: 'Sole engineer — design, agents, approval flow',
    problem:
      'Job postings arrive across dozens of Telegram channels, each pointing at a different application platform. Applying means copy-pasting the same details, and one wrong click can submit the wrong role.',
    outcome:
      'A single monitored pipeline across LinkedIn, Afriwork and GeezJobs, with every submission gated behind a private Telegram approval step.',
    stack: ['Python', 'Telethon', 'Pyrogram'],
    bullets: [
      'Monitors Telegram job channels and routes each posting to a platform-specific handler.',
      'Sends postings to a private Telegram bot for human approval before anything is submitted.',
      'Uses a Telethon user-session client for Afriwork, because bots cannot message other bots — so it can press Apply on approved postings.',
    ],
    links: { repo: null, live: null },
    media: {
      poster: '/media/project-telegram-poster.webp',
      loop: '/media/project-telegram.mp4',
      alt: 'Abstract network of chat nodes branching into application routes',
      isPlaceholder: true,
    },
    accent: 'cyan',
    featured: true,
    order: 1,
  },
  {
    slug: 'rl-trading-agent',
    name: 'Reinforcement-Learning Trading Agent',
    tagline: 'Online learning with a promotion gate, not blind deployment.',
    year: '2025',
    role: 'Sole engineer — environment, model, evaluation pipeline',
    problem:
      'Trading agents are easy to overfit and dangerous to deploy. The system needed to learn continuously while refusing to promote a model that had not earned it on recent data.',
    outcome:
      'A shared-trunk RL agent trading three instruments on an MT5 demo account, with ATR-normalized risk and a rolling-evaluation gate deciding when a new snapshot goes live.',
    stack: [
      'Python',
      'PyTorch',
      'Gymnasium',
      'Stable-Baselines3',
      'MLflow',
      'PostgreSQL',
      'Redis',
    ],
    bullets: [
      'Shared network trunk with separate heads for EURUSD, GBPUSD and XAUUSD.',
      'Take-profit and stop-loss modeled as continuous, ATR-normalized outputs; position sizing capped at 0.25%–1.5% risk per trade.',
      'Continuous online learning with snapshots and a rolling-evaluation promotion gate.',
      'FinBERT news sentiment as an input feature; experiments tracked in MLflow.',
    ],
    links: { repo: null, live: null },
    media: {
      poster: '/media/project-trading-poster.webp',
      loop: '/media/project-trading.mp4',
      alt: 'Abstract luminous market ribbons in cyan and violet on black',
      isPlaceholder: true,
    },
    accent: 'violet',
    featured: true,
    order: 2,
  },
  {
    slug: 'helpdesk-ai',
    name: 'HelpDesk AI',
    tagline: 'A RAG assistant that answers only from your documents.',
    year: '2025',
    role: 'Full-stack engineer — RAG pipeline, admin and chat UI',
    problem:
      'Support teams were answering the same questions from long policy documents. A generic chatbot would confidently invent answers, which is worse than waiting.',
    outcome:
      'A provider-agnostic RAG help desk with document upload, re-indexing, retrieval-quality testing and streamed answers constrained to retrieved context.',
    stack: [
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Gemini',
      'OpenAI-compatible APIs',
    ],
    bullets: [
      'Chat and admin panels for document upload, knowledge-base re-indexing and retrieval testing.',
      'Gemini text-embedding-004 by default; cosine-similarity search passes the top 3–5 snippets to the LLM.',
      'Prompted to answer only from retrieved context, with responses streamed into the chat UI.',
      'Provider-agnostic layer: Gemini, OpenAI, OpenRouter, Groq, DeepSeek or Ollama via environment variables.',
    ],
    links: { repo: null, live: null },
    media: {
      poster: '/media/project-helpdesk-poster.webp',
      loop: '/media/project-helpdesk.mp4',
      alt: 'Abstract stacked translucent document planes with a beam of light',
      isPlaceholder: true,
    },
    accent: 'lime',
    featured: true,
    order: 3,
  },
  {
    slug: 'rovodev',
    name: 'RovoDev',
    tagline: 'A sandboxed environment for autonomous developer agents.',
    year: '2025',
    role: 'Sole engineer — environment, agent loop, CLI, Docker',
    problem:
      'Agent benchmarks reward lucky guesses. To improve a coding agent, it needs a reproducible environment with a measurable objective and a safe shell.',
    outcome:
      'A Gymnasium environment and Ollama agent that solves shell-based tasks in a sandbox, with tool calling, a markdown fallback for weaker models, and a usable CLI.',
    stack: ['Python', 'Gymnasium', 'Ollama', 'Docker', 'uv'],
    bullets: [
      'Sandboxed Gymnasium environment running shell commands in a subprocess: −1.0 per command, +100 for finding the hidden verification token.',
      'Ollama-powered agent with a run_shell tool, plus a fallback that extracts commands from markdown code blocks.',
      'Interactive CLI with slash commands, saved model selection and automatic Unix/Windows shell detection.',
    ],
    links: { repo: null, live: null },
    media: {
      poster: '/media/project-rovodev-poster.webp',
      loop: '/media/project-rovodev.mp4',
      alt: 'Abstract terminal monolith with glowing glyph columns',
      isPlaceholder: true,
    },
    accent: 'amber',
    featured: true,
    order: 4,
  },
] satisfies Project[];

export const projects: Project[] = [...rawProjects].sort((a, b) => a.order - b.order);

export const featuredProjects = projects.filter((project) => project.featured);

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
