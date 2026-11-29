import type { Metadata } from 'next';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { compileMDX } from 'next-mdx-remote/rsc';
import { hasLocale } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { ArrowLeft, ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react';
import { routing } from '@/i18n/routing';
import { Link } from '@/i18n/navigation';
import { getProject, projects } from '@/content/projects';
import { projectFrontmatterSchema } from '@/content/schema';
import { jsonLdScript, projectJsonLd } from '@/lib/seo';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Reveal } from '@/components/reveal';

type ProjectPageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    projects.map((project) => ({ locale, slug: project.slug })),
  );
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = getProject(slug);

  if (!project) return {};

  const title = project.name;
  const description = project.tagline;

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}/projects/${project.slug}`,
      languages: {
        en: `/en/projects/${project.slug}`,
        am: `/am/projects/${project.slug}`,
      },
    },
    openGraph: {
      title,
      description,
      type: 'article',
      url: `/${locale}/projects/${project.slug}`,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { locale, slug } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const project = getProject(slug);
  if (!project) notFound();

  const t = await getTranslations({ locale, namespace: 'Project' });
  const tCommon = await getTranslations({ locale, namespace: 'Common' });

  const mdxPath = path.join(
    process.cwd(),
    'content',
    'projects',
    `${project.slug}.mdx`,
  );

  let source: string;
  try {
    source = await readFile(mdxPath, 'utf8');
  } catch {
    notFound();
  }

  const { content, frontmatter } = await compileMDX({
    source,
    options: { parseFrontmatter: true },
  });

  const parsedFrontmatter = projectFrontmatterSchema.safeParse(frontmatter);
  if (!parsedFrontmatter.success) {
    throw new Error(`Invalid frontmatter in ${project.slug}.mdx`);
  }

  const index = projects.findIndex((item) => item.slug === project.slug);
  const previous = index > 0 ? projects[index - 1] : undefined;
  const next = index < projects.length - 1 ? projects[index + 1] : undefined;

  return (
    <article className="relative pt-28 pb-20 md:pt-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[70vh] bg-[radial-gradient(ellipse_at_70%_0%,var(--glow),transparent_65%)] opacity-40"
      />

      <div className="container-shell relative">
        <Reveal>
          <Link
            href="/#work"
            className="text-muted-foreground hover:text-foreground inline-flex items-center gap-2 font-mono text-[0.625rem] tracking-[0.14em] uppercase transition-colors"
          >
            <ArrowLeft className="size-3.5" />
            {tCommon('back')}
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-2.5">
            <Badge variant="default">{project.year}</Badge>
            {project.stack.slice(0, 3).map((tech) => (
              <Badge key={tech} variant="outline">
                {tech}
              </Badge>
            ))}
          </div>

          <h1 className="text-display mt-5 max-w-4xl text-balance">
            {parsedFrontmatter.data.title}
          </h1>
          <p className="text-lede text-muted-foreground mt-5 max-w-2xl text-pretty">
            {parsedFrontmatter.data.summary}
          </p>
        </Reveal>

        <Reveal className="mt-10 md:mt-14">
          <div className="dark hairline bg-card relative aspect-[16/9] overflow-hidden rounded-2xl">
            <Image
              src={project.media.poster}
              alt={project.media.alt}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
            <div className="from-background/45 absolute inset-0 bg-gradient-to-t via-transparent to-transparent" />
            <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between gap-3">
              <span className="text-foreground/80 font-mono text-[0.5625rem] tracking-[0.14em] uppercase">
                {project.role}
              </span>
              {project.media.isPlaceholder ? (
                <span className="border-border bg-background/55 text-muted-foreground inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[0.5rem] tracking-[0.1em] uppercase backdrop-blur-sm">
                  <Sparkles className="size-2.5" />
                  AI-assisted
                </span>
              ) : null}
            </div>
          </div>
          {project.media.isPlaceholder ? (
            <p className="text-muted-foreground mt-3 text-xs">{t('visualNote')}</p>
          ) : null}
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-[0.32fr_1fr] lg:gap-16">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <dl className="grid gap-6">
              <div>
                <dt className="mono-label text-[0.5625rem]">{t('role')}</dt>
                <dd className="text-foreground/80 mt-1.5 text-sm">{project.role}</dd>
              </div>
              <div>
                <dt className="mono-label text-[0.5625rem]">{t('stack')}</dt>
                <dd className="mt-2.5 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <Badge key={tech} variant="outline">
                      {tech}
                    </Badge>
                  ))}
                </dd>
              </div>
              <div>
                <dt className="mono-label text-[0.5625rem]">{t('problem')}</dt>
                <dd className="text-muted-foreground mt-1.5 text-sm leading-relaxed">
                  {project.problem}
                </dd>
              </div>
              <div>
                <dt className="mono-label text-[0.5625rem]">{t('outcome')}</dt>
                <dd className="text-muted-foreground mt-1.5 text-sm leading-relaxed">
                  {project.outcome}
                </dd>
              </div>
            </dl>

            <div className="border-border mt-7 flex flex-col gap-2 border-t pt-5">
              {project.links.repo ? (
                <a
                  href={project.links.repo}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-muted-foreground hover:text-foreground inline-flex items-center gap-2 text-sm transition-colors"
                >
                  Repository
                  <ArrowUpRight className="size-3.5" />
                </a>
              ) : null}
              {project.links.live ? (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-muted-foreground hover:text-foreground inline-flex items-center gap-2 text-sm transition-colors"
                >
                  Live demo
                  <ArrowUpRight className="size-3.5" />
                </a>
              ) : null}
              {!project.links.repo && !project.links.live ? (
                <p className="text-muted-foreground text-xs leading-relaxed">
                  {t('linksSoon')}
                </p>
              ) : null}
            </div>
          </aside>

          <div className="case-study">
            <Reveal>{content}</Reveal>
          </div>
        </div>

        <nav
          aria-label="Project navigation"
          className="border-border mt-16 grid gap-4 border-t pt-8 sm:grid-cols-2"
        >
          {previous ? (
            <Link
              href={`/projects/${previous.slug}`}
              className="group border-border hover:border-primary/30 hover:bg-card/40 rounded-2xl border p-5 transition-colors"
            >
              <span className="mono-label inline-flex items-center gap-2 text-[0.5625rem]">
                <ArrowLeft className="size-3" />
                {t('previous')}
              </span>
              <p className="group-hover:text-primary mt-2 font-sans text-lg tracking-tight">
                {previous.name}
              </p>
            </Link>
          ) : (
            <span />
          )}

          {next ? (
            <Link
              href={`/projects/${next.slug}`}
              className="group border-border hover:border-primary/30 hover:bg-card/40 rounded-2xl border p-5 text-right transition-colors sm:col-start-2"
            >
              <span className="mono-label inline-flex items-center gap-2 text-[0.5625rem]">
                {t('next')}
                <ArrowRight className="size-3" />
              </span>
              <p className="group-hover:text-primary mt-2 font-sans text-lg tracking-tight">
                {next.name}
              </p>
            </Link>
          ) : null}
        </nav>

        <div className="mt-10">
          <Button asChild variant="outline">
            <Link href="/#work">{tCommon('back')}</Link>
          </Button>
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript(projectJsonLd(project, locale)),
        }}
      />
    </article>
  );
}
