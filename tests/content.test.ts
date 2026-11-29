import { access, readFile } from 'node:fs/promises';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { mediaEstimate, mediaManifest } from '../content/media-manifest';
import { profile } from '../content/profile';
import { getProject, projects } from '../content/projects';
import { certifications, education, experiences, skillGroups } from '../content/work';
import { projectFrontmatterSchema } from '../content/schema';

const root = process.cwd();

async function fileExists(relativePath: string) {
  try {
    await access(path.join(root, relativePath));
    return true;
  } catch {
    return false;
  }
}

describe('content', () => {
  it('has a complete profile', () => {
    expect(profile.name).toBe('Dawit Hailu');
    expect(profile.email).toContain('@');
    expect(profile.socials.length).toBeGreaterThanOrEqual(3);
    expect(profile.stats).toHaveLength(4);
  });

  it('has unique, ordered projects with valid media', () => {
    expect(projects).toHaveLength(4);
    const slugs = new Set(projects.map((project) => project.slug));
    expect(slugs.size).toBe(projects.length);

    for (const project of projects) {
      expect(project.stack.length).toBeGreaterThan(0);
      expect(project.bullets.length).toBeGreaterThanOrEqual(2);
      expect(project.media.isPlaceholder).toBe(true);
    }
  });

  it('has experience, skills and education from the resume', () => {
    expect(experiences).toHaveLength(4);
    expect(experiences[0]?.company).toBe('Alpha System Solutions');
    expect(skillGroups.length).toBe(4);
    expect(education.degree).toContain('Software Engineering');
    expect(certifications).toHaveLength(4);
  });

  it('validates every MDX frontmatter block', async () => {
    for (const project of projects) {
      const source = await readFile(
        path.join(root, 'content', 'projects', `${project.slug}.mdx`),
        'utf8',
      );
      const match = /^---\n([\s\S]*?)\n---/.exec(source);
      expect(match, `${project.slug} frontmatter`).not.toBeNull();

      const frontmatter = Object.fromEntries(
        (match?.[1] ?? '')
          .split('\n')
          .filter(Boolean)
          .map((line) => {
            const [key, ...rest] = line.split(':');
            return [key?.trim(), rest.join(':').trim()];
          }),
      );

      const parsed = projectFrontmatterSchema.safeParse({
        ...frontmatter,
        order: Number(frontmatter.order),
      });

      expect(parsed.success, `${project.slug} schema`).toBe(true);
    }
  });

  it('ships posters for every project and required hero art', async () => {
    for (const project of projects) {
      expect(await fileExists(`public${project.media.poster}`)).toBe(true);
    }

    expect(await fileExists('public/media/hero-poster.webp')).toBe(true);
    expect(await fileExists('public/media/hero-loop.mp4')).toBe(true);
    expect(await fileExists('public/media/hero-scrub.mp4')).toBe(true);
    expect(await fileExists('public/dawit-hailu-resume.pdf')).toBe(true);
  });

  it('keeps the media manifest Zod-valid and costed', () => {
    expect(mediaManifest.assets).toHaveLength(6);
    expect(mediaEstimate).toBeGreaterThan(0);
    expect(getProject('telegram-job-agent')?.name).toContain('Telegram');
  });
});
