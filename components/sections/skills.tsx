'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { skillGroups } from '@/content/work';
import { SectionHeading } from '@/components/section-heading';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Reveal } from '@/components/reveal';

export function Skills() {
  const t = useTranslations('Skills');
  const [active, setActive] = useState(skillGroups[0]?.id ?? '');

  return (
    <section id="skills" className="section-pad border-border relative border-t">
      <div className="container-shell">
        <SectionHeading
          eyebrow={t('eyebrow')}
          title={t('title')}
          description={t('description')}
        />

        <Reveal className="mt-10 md:mt-14">
          <Tabs value={active} onValueChange={setActive} className="gap-6">
            <TabsList aria-label={t('tabsLabel')} className="w-full sm:w-auto">
              {skillGroups.map((group) => (
                <TabsTrigger key={group.id} value={group.id}>
                  {group.label}
                </TabsTrigger>
              ))}
            </TabsList>

            {skillGroups.map((group) => (
              <TabsContent key={group.id} value={group.id}>
                <div className="border-border mb-6 flex flex-col gap-2 border-b pb-5 sm:flex-row sm:items-baseline sm:justify-between">
                  <p className="text-muted-foreground max-w-2xl text-sm leading-relaxed text-pretty">
                    {group.blurb}
                  </p>
                  <span className="mono-label shrink-0 text-[0.5625rem]">
                    0{skillGroups.indexOf(group) + 1} / 0{skillGroups.length}
                  </span>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                  {group.groups.map((subgroup) => (
                    <div
                      key={subgroup.title}
                      className="border-border bg-card/30 hover:border-primary/20 rounded-2xl border p-5 transition-colors duration-500"
                    >
                      <h3 className="text-muted-foreground font-mono text-[0.625rem] tracking-[0.16em] uppercase">
                        {subgroup.title}
                      </h3>
                      <ul className="mt-4 flex flex-wrap gap-1.5">
                        {subgroup.items.map((item) => (
                          <li key={item}>
                            <span className="border-border bg-background/40 text-muted-foreground hover:border-primary/30 hover:text-foreground inline-block rounded-md border px-2 py-1 font-mono text-[0.625rem] leading-none transition-colors">
                              {item}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </Reveal>
      </div>
    </section>
  );
}
