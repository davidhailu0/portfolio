import { Hero } from '@/components/sections/hero';
import { About } from '@/components/sections/about';
import { ScrollStory } from '@/components/sections/scroll-story';
import { SelectedWork } from '@/components/sections/selected-work';
import { Skills } from '@/components/sections/skills';
import { Experience } from '@/components/sections/experience';
import { Contact } from '@/components/sections/contact';

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <ScrollStory />
      <SelectedWork />
      <Skills />
      <Experience />
      <Contact />
    </>
  );
}
