# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: portfolio.spec.ts >> command palette opens with the keyboard
- Location: tests/e2e/portfolio.spec.ts:43:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByPlaceholder('Type a command or search…')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByPlaceholder('Type a command or search…') with timeout 5000ms
  - waiting for getByPlaceholder('Type a command or search…')

```

```yaml
- link "Skip to content":
    - /url: '#main'
- banner:
    - link "DH — Dawit Hailu, Full-Stack Software Engineer — Home":
        - /url: /en
        - text: DH Dawit Hailu Full-Stack Software Engineer
    - navigation "Primary":
        - link "About":
            - /url: '#about'
        - link "Work":
            - /url: '#work'
        - link "Skills":
            - /url: '#skills'
        - link "Experience":
            - /url: '#experience'
        - link "Contact":
            - /url: '#contact'
    - button "Open command palette": ⌘K
    - button "Toggle theme"
    - 'button "አማ — Switch language: አማርኛ"': አማ
    - link "Résumé":
        - /url: /dawit-hailu-resume.pdf
- main:
    - region "Dawit Hailu":
        - paragraph: Open to AI automation and full-stack roles
        - heading "Dawit Hailu" [level=1]
        - paragraph: I build production systems where AI agents, payments, and people meet.
        - paragraph: Full-stack engineer building production software since 2021, now focused on AI agents and workflow automation. I connect LLMs, APIs, databases and messaging channels — Telegram, USSD, web — into automations that run reliably in production.
        - link "Selected work":
            - /url: /en#work
        - link "Let's talk":
            - /url: /en#contact
        - link "Résumé":
            - /url: /dawit-hailu-resume.pdf
        - list:
            - listitem:
                - link "GitHub":
                    - /url: https://github.com/davidhailu0
            - listitem:
                - link "LinkedIn":
                    - /url: https://linkedin.com/in/dawit-hailu-0/
            - listitem:
                - link "Email":
                    - /url: mailto:Davidhailu0@gmail.com
        - paragraph: At a glance
        - term: Years shipping production software
        - definition: 4+ Years shipping production software
        - term: Users served across products
        - definition: 50k+ Users served across products
        - term: Uptime maintained on AWS
        - definition: 99.9% Uptime maintained on AWS
        - term: Transactions processed per day
        - definition: 5k+ Transactions processed per day
        - link "Scroll to explore":
            - /url: '#about'
        - paragraph: Addis Ababa · 9.03°N 38.74°E
        - text: Python/ TypeScript/ Next.js/ FastAPI/ Django/ Node.js/ NestJS/ React Native/ Docker/ Dokploy/ PostgreSQL/ Celery/ Redis/ AWS/ Python/ TypeScript/ Next.js/ FastAPI/ Django/ Node.js/ NestJS/ React Native/ Docker/ Dokploy/ PostgreSQL/ Celery/ Redis/ AWS/
    - paragraph: About
    - heading "Engineered in production." [level=2]
    - paragraph: 'dawit@portfolio: ~'
    - text: zsh ➜ ~ $
    - paragraph: Full-stack engineer building production software since 2021, now focused on AI agents and workflow automation. I connect LLMs, APIs, databases and messaging channels — Telegram, USSD, web — into automations that run reliably in production.
    - term: location
    - definition: Addis Ababa, Ethiopia
    - term: focus
    - definition: ai agents · automation · payments
    - term: status
    - definition: Open to AI automation and full-stack roles
    - term: languages
    - definition: Amharic · English
    - article:
        - text: '01'
        - heading "AI agents & LLM apps" [level=3]
        - paragraph: RAG assistants, tool-calling agents and provider-agnostic pipelines using Gemini and OpenAI-compatible models.
    - article:
        - text: '02'
        - heading "Workflow automation" [level=3]
        - paragraph: Telegram and event-driven automations with human-in-the-loop approval, scheduled jobs and safe retries.
    - article:
        - text: '03'
        - heading "Payments & integrations" [level=3]
        - paragraph: Bank, POS, USSD and OAuth integrations built for transaction volumes measured in thousands per day.
    - article:
        - text: '04'
        - heading "Production reliability" [level=3]
        - paragraph: Redis caching, Celery queues, Docker deployments, CI/CD and cloud monitoring behind every system.
    - paragraph: Location
    - paragraph: Addis Ababa, Ethiopia
    - paragraph: Status
    - paragraph: Open to AI automation and full-stack roles
    - paragraph: Languages
    - paragraph: Amharic (Native) · English (Professional proficiency)
    - region "The boring parts are the product.":
        - paragraph: How I build
        - heading "The boring parts are the product." [level=2]
        - paragraph: AI demos are easy. Systems that survive real traffic, bad networks and human approval steps are not. I work from the data model outward.
        - text: Scroll to scrub REEL / 01
        - paragraph: 01 / Data
        - heading "Schema before screen." [level=3]
        - paragraph: Payments, job postings and knowledge bases all start as a data model. Get transactions, indexes and state transitions right and the rest of the product gets simpler.
        - paragraph: 02 / Throughput
        - heading "Move the slow parts off the request." [level=3]
        - paragraph: Celery queues and Redis caching keep APIs responsive while scraping, document indexing and model calls happen in the background.
        - paragraph: 03 / Trust
        - heading "Keep a human in the loop." [level=3]
        - paragraph: Agents get autonomy where it is safe. Anything that applies, pays or publishes waits for an explicit approval, with a visible audit trail.
    - paragraph: Selected work
    - heading "Systems, not screenshots." [level=2]
    - paragraph: Four builds across agents, trading, retrieval and sandboxed environments. Each one shipped with an approval gate, a data model and a way to measure it.
    - link "Abstract network of chat nodes branching into application routes 01 / 2025 Telegram Job-Application Agent Sole engineer — design, agents, approval flow Human-approved job applications, without the tab-hopping. Python Telethon Pyrogram Read case study":
        - /url: /en/projects/telegram-job-agent
        - img "Abstract network of chat nodes branching into application routes"
        - text: 01 / 2025
        - heading "Telegram Job-Application Agent" [level=3]
        - paragraph: Sole engineer — design, agents, approval flow
        - paragraph: Human-approved job applications, without the tab-hopping.
        - text: Python Telethon Pyrogram Read case study
    - link "Abstract luminous market ribbons in cyan and violet on black 02 / 2025 Reinforcement-Learning Trading Agent Sole engineer — environment, model, evaluation pipeline Online learning with a promotion gate, not blind deployment. Python PyTorch Gymnasium Stable-Baselines3 +3 Read case study":
        - /url: /en/projects/rl-trading-agent
        - img "Abstract luminous market ribbons in cyan and violet on black"
        - text: 02 / 2025
        - heading "Reinforcement-Learning Trading Agent" [level=3]
        - paragraph: Sole engineer — environment, model, evaluation pipeline
        - paragraph: Online learning with a promotion gate, not blind deployment.
        - text: Python PyTorch Gymnasium Stable-Baselines3 +3 Read case study
    - link "Abstract stacked translucent document planes with a beam of light 03 / 2025 HelpDesk AI Full-stack engineer — RAG pipeline, admin and chat UI A RAG assistant that answers only from your documents. Next.js TypeScript Tailwind CSS Gemini +1 Read case study":
        - /url: /en/projects/helpdesk-ai
        - img "Abstract stacked translucent document planes with a beam of light"
        - text: 03 / 2025
        - heading "HelpDesk AI" [level=3]
        - paragraph: Full-stack engineer — RAG pipeline, admin and chat UI
        - paragraph: A RAG assistant that answers only from your documents.
        - text: Next.js TypeScript Tailwind CSS Gemini +1 Read case study
    - link "Abstract terminal monolith with glowing glyph columns 04 / 2025 RovoDev Sole engineer — environment, agent loop, CLI, Docker A sandboxed environment for autonomous developer agents. Python Gymnasium Ollama Docker +1 Read case study":
        - /url: /en/projects/rovodev
        - img "Abstract terminal monolith with glowing glyph columns"
        - text: 04 / 2025
        - heading "RovoDev" [level=3]
        - paragraph: Sole engineer — environment, agent loop, CLI, Docker
        - paragraph: A sandboxed environment for autonomous developer agents.
        - text: Python Gymnasium Ollama Docker +1 Read case study
    - paragraph: Project visuals are AI-assisted placeholders until final product screenshots are supplied.
    - paragraph: Capabilities
    - heading "The stack behind the systems." [level=2]
    - paragraph: 'Grouped by the problem being solved, not by logo count. The common thread: typed interfaces, observable queues and deployments that can be repeated.'
    - tablist "Skill groups":
        - tab "AI & Automation" [selected]
        - tab "Backend"
        - tab "Data & Cloud"
        - tab "Frontend & Mobile"
    - tabpanel "AI & Automation":
        - paragraph: Agents, retrieval pipelines and automation that hold up outside a demo.
        - text: 01 / 04
        - heading "AI & LLMs" [level=3]
        - list:
            - listitem: Google Gemini
            - listitem: OpenAI API
            - listitem: OpenRouter
            - listitem: Groq
            - listitem: Ollama
            - listitem: Prompt engineering
            - listitem: RAG
            - listitem: Embeddings & cosine search
            - listitem: Tool calling
            - listitem: Agent loops
        - heading "Machine learning" [level=3]
        - list:
            - listitem: Hugging Face
            - listitem: FinBERT
            - listitem: Whisper fine-tuning
            - listitem: PyTorch
            - listitem: TensorFlow / Keras
            - listitem: scikit-learn
            - listitem: Gymnasium
            - listitem: Stable-Baselines3
            - listitem: MLflow
        - heading "Agents & bots" [level=3]
        - list:
            - listitem: Telethon
            - listitem: Pyrogram
            - listitem: Telegraf.js
            - listitem: Human-in-the-loop approval
            - listitem: Scheduled & event-driven jobs
    - paragraph: Experience
    - heading "A record of shipping." [level=2]
    - paragraph: Four years across banking, restaurant operations, agency products and AI tooling — usually owning the path from database to deployment.
    - list:
        - listitem:
            - article:
                - paragraph: Aug 2024 — Mar 2025
                - paragraph: Addis Ababa
                - text: Latest
                - heading "Full Stack Developer" [level=3]
                - text: Alpha System Solutions
                - paragraph: A restaurant management platform for 1,000+ users, from authentication to real-time analytics.
                - list:
                    - listitem: Built a restaurant management platform for 1,000+ users with Google, Facebook and OTP sign-in, using React.js and Spring Boot.
                    - listitem: Designed AI-driven recommendation engines, a rating system and real-time KPI dashboards.
                    - listitem: Automated background tasks with Celery and Redis; cut average API response time by 15% with Redis caching.
                    - listitem: Ran deployment and cloud infrastructure on AWS, keeping uptime at 99.9% through proactive monitoring.
                - list:
                    - listitem: React.js
                    - listitem: Spring Boot
                    - listitem: Celery
                    - listitem: Redis
                    - listitem: AWS
        - listitem:
            - article:
                - paragraph: Dec 2023 — Jul 2024
                - paragraph: Addis Ababa
                - heading "Full Stack Developer" [level=3]
                - text: ZamZam Bank
                - paragraph: Payments infrastructure serving 5,000+ transactions a day across web and USSD.
                - list:
                    - listitem: Built a POS Payments web service processing 5,000+ transactions a day; raised transaction efficiency by 25%.
                    - listitem: Integrated airline and school-fee payments into the bank USSD app, contributing to a 10% rise in digital payment adoption.
                    - listitem: Built the Hajj Payment Portal in React.js and Spring Boot for payments across all bank branches, plus its architecture documentation.
                    - listitem: Built the frontend and backend of the Online Statement Transaction System.
                - list:
                    - listitem: React.js
                    - listitem: Spring Boot
                    - listitem: USSD
                    - listitem: Payments
        - listitem:
            - article:
                - paragraph: Aug 2022 — Jun 2023
                - paragraph: Addis Ababa
                - heading "Full Stack Developer" [level=3]
                - text: Beacon Business Group
                - paragraph: Four Next.js products reaching 50,000+ users on a shared backend.
                - list:
                    - listitem: Built four Next.js web applications for a combined 50,000+ users, lifting engagement by 25%.
                    - listitem: Built an Express.js GraphQL API on MongoDB that improved data processing efficiency by 30%.
                    - listitem: Redesigned the architecture so a Telegram bot (Telegraf.js) and a Flutter app share one backend, growing the user base by 18%.
                    - listitem: Set up a Jenkins CI/CD pipeline that cut manual deployment effort by 40%; deployed Docker containers behind Nginx.
                    - listitem: Reached 94% test coverage with Cypress, reducing bug fixes by 35%.
                    - listitem: Worked with 3 designers and 2 backend engineers to ship integrated features.
                - list:
                    - listitem: Next.js
                    - listitem: Express.js
                    - listitem: GraphQL
                    - listitem: MongoDB
                    - listitem: Flutter
                    - listitem: Jenkins
        - listitem:
            - article:
                - paragraph: May 2021 — Sep 2021
                - paragraph: Addis Ababa
                - heading "Full Stack Engineer" [level=3]
                - text: Zhewu Tech
                - paragraph: Finance and logistics apps on Spring Boot, Flutter and Google Cloud.
                - list:
                    - listitem: Built a finance-tracking WeChat applet on a Spring Boot API and MySQL, improving data processing efficiency by 15%.
                    - listitem: Built a driver-tracking Flutter app on Google Cloud that reduced operating costs by 20%.
                    - listitem: Wrote test cases covering 95% of the mobile app functional requirements.
                - list:
                    - listitem: Spring Boot
                    - listitem: MySQL
                    - listitem: Flutter
                    - listitem: Google Cloud
    - article:
        - paragraph: Education & certifications
        - heading "B.Sc. in Software Engineering" [level=3]
        - paragraph: Addis Ababa Science and Technology University
        - paragraph: Sep 2018 — Jun 2022
        - text: GPA 3.84 Dean's List (Spring 2021)
        - paragraph: 'Capstone: a real-time traffic management system built in Java and Spring Boot.'
    - article:
        - paragraph: Languages
        - list:
            - listitem:
                - paragraph: Amharic
                - paragraph: Native
            - listitem:
                - paragraph: English
                - paragraph: Professional proficiency
    - paragraph: Certifications
    - list:
        - listitem:
            - heading "IBM Data Science Professional Certificate" [level=4]
            - paragraph: Coursera · Applied Pandas, NumPy and scikit-learn to real datasets.
        - listitem:
            - heading "Agile Project Management Fundamentals" [level=4]
            - paragraph: Coursera · Apr — Jun 2023
        - listitem:
            - heading "Effective Communication Skills" [level=4]
            - paragraph: LinkedIn Learning · Jan — Mar 2023
        - listitem:
            - heading "Data Structures and Algorithms" [level=4]
            - paragraph: freeCodeCamp · Plus front-end development certification.
    - paragraph: Contact
    - heading "Let's build something that runs in production." [level=2]
    - paragraph: Tell me what you are automating, what is breaking, or what you want to ship. I read everything and reply from Addis Ababa.
    - link "Davidhailu0@gmail.com":
        - /url: mailto:Davidhailu0@gmail.com
    - link "+251 939 093 469":
        - /url: tel:+251939093469
    - text: Addis Ababa, Ethiopia EAT / UTC+3
    - list:
        - listitem:
            - link "GitHub":
                - /url: https://github.com/davidhailu0
        - listitem:
            - link "LinkedIn":
                - /url: https://linkedin.com/in/dawit-hailu-0/
        - listitem:
            - link "Email":
                - /url: mailto:Davidhailu0@gmail.com
    - paragraph: Replies within two business days
    - paragraph:
        - text: Your details are only used to reply. No newsletter, no tracking.
        - link "Davidhailu0@gmail.com":
            - /url: mailto:Davidhailu0@gmail.com
- contentinfo:
    - link "DH Dawit Hailu":
        - /url: /en
    - paragraph: I build production systems where AI agents, payments, and people meet.
    - paragraph: Designed and built in Addis Ababa.
    - list:
        - listitem:
            - link "GitHub":
                - /url: https://github.com/davidhailu0
        - listitem:
            - link "LinkedIn":
                - /url: https://linkedin.com/in/dawit-hailu-0/
        - listitem:
            - link "Email":
                - /url: mailto:Davidhailu0@gmail.com
    - navigation "Footer":
        - paragraph: Index
        - list:
            - listitem:
                - link "About":
                    - /url: /en#about
            - listitem:
                - link "Work":
                    - /url: /en#work
            - listitem:
                - link "Skills":
                    - /url: /en#skills
            - listitem:
                - link "Experience":
                    - /url: /en#experience
            - listitem:
                - link "Contact":
                    - /url: /en#contact
    - paragraph: Elsewhere
    - list:
        - listitem:
            - link "GitHub":
                - /url: https://github.com/davidhailu0
        - listitem:
            - link "LinkedIn":
                - /url: https://linkedin.com/in/dawit-hailu-0/
        - listitem:
            - link "Email":
                - /url: mailto:Davidhailu0@gmail.com
        - listitem:
            - link "Resume":
                - /url: /dawit-hailu-resume.pdf
    - paragraph: Available for select work
    - paragraph: © 2026 Dawit Hailu. All rights reserved.
    - paragraph: Visuals are AI-assisted placeholders and are labelled as such.
    - paragraph: Built with Next.js, Three.js and too much coffee.
```

# Test source

```ts
  1  | import AxeBuilder from '@axe-core/playwright';
  2  | import { expect, test } from '@playwright/test';
  3  |
  4  | test('home page renders and is accessible', async ({ page }) => {
  5  |   await page.goto('/en');
  6  |
  7  |   await expect(
  8  |     page.getByRole('heading', { level: 1, name: /Dawit Hailu/i }),
  9  |   ).toBeVisible();
  10 |   await expect(page.getByRole('link', { name: /selected work/i }).first()).toBeVisible();
  11 |
  12 |   for (const id of ['about', 'work', 'skills', 'experience', 'contact']) {
  13 |     await page.locator(`#${id}`).scrollIntoViewIfNeeded();
  14 |     await page.waitForTimeout(500);
  15 |   }
  16 |
  17 |   const results = await new AxeBuilder({ page })
  18 |     .withTags(['wcag2a', 'wcag2aa', 'wcag22aa'])
  19 |     .analyze();
  20 |
  21 |   expect(results.violations).toEqual([]);
  22 | });
  23 |
  24 | test('light theme is accessible', async ({ page }) => {
  25 |   await page.emulateMedia({ colorScheme: 'light' });
  26 |   await page.addInitScript(() => {
  27 |     window.localStorage.setItem('theme', 'light');
  28 |   });
  29 |   await page.goto('/en');
  30 |
  31 |   for (const id of ['about', 'work', 'skills', 'experience', 'contact']) {
  32 |     await page.locator(`#${id}`).scrollIntoViewIfNeeded();
  33 |     await page.waitForTimeout(400);
  34 |   }
  35 |
  36 |   const results = await new AxeBuilder({ page })
  37 |     .withTags(['wcag2a', 'wcag2aa', 'wcag22aa'])
  38 |     .analyze();
  39 |
  40 |   expect(results.violations).toEqual([]);
  41 | });
  42 |
  43 | test('command palette opens with the keyboard', async ({ page }) => {
  44 |   await page.goto('/en');
  45 |   await page.keyboard.press('Control+k');
  46 |
  47 |   await expect(
  48 |     page.getByPlaceholder('Type a command or search…'),
> 49 |   ).toBeVisible();
     |     ^ Error: expect(locator).toBeVisible() failed
  50 |
  51 |   await page.keyboard.press('Escape');
  52 |   await expect(
  53 |     page.getByPlaceholder('Type a command or search…'),
  54 |   ).toBeHidden();
  55 | });
  56 |
  57 | test('case study route works and 404 has personality', async ({ page }) => {
  58 |   await page.goto('/en/projects/telegram-job-agent');
  59 |   await expect(
  60 |     page.getByRole('heading', { level: 1, name: /Telegram Job-Application Agent/i }),
  61 |   ).toBeVisible();
  62 |
  63 |   await page.goto('/en/projects/does-not-exist');
  64 |   await expect(page.getByText(/signal lost/i)).toBeVisible();
  65 | });
  66 |
```
