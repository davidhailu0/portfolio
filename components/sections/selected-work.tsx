import { useTranslations } from 'next-intl';
import { Sparkles } from 'lucide-react';
import { featuredProjects } from '@/content/projects';
import { SectionHeading } from '@/components/section-heading';
import { ProjectCard } from '@/components/project-card';
import { Reveal } from '@/components/reveal';
import { cn } from '@/lib/utils';

const spanClasses = [
  'lg:col-span-7',
  'lg:col-span-5',
  'lg:col-span-5',
  'lg:col-span-7',
];

export function SelectedWork() {
  const t = useTranslations('Work');

  return (
    <section id="work" className="section-pad relative">
      <div className="container-shell">
        <SectionHeading
          eyebrow={t('eyebrow')}
          title={t('title')}
          description={t('description')}
        />
        <div className="mt-12 grid grid-cols-1 gap-5 md:mt-16 lg:grid-cols-12 lg:gap-6">
          {featuredProjects.map((project, index) => (
            <Reveal
              key={project.slug}
              delay={(index % 2) * 0.08}
              className={cn('min-w-0', spanClasses[index] ?? 'lg:col-span-6')}
            >
              <ProjectCard project={project} index={index} />
            </Reveal>
          ))}
        </div>

        <Reveal className="border-border mt-8 flex items-start gap-2.5 border-t pt-5">
          <Sparkles className="text-muted-foreground/60 mt-0.5 size-3.5 shrink-0" />
          <p className="text-muted-foreground max-w-2xl text-xs leading-relaxed">
            {t('note')}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
