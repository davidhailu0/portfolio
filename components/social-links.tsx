import { profile } from '@/content/profile';
import { GitHubIcon, LinkedInIcon } from '@/components/icons';
import { Mail } from 'lucide-react';
import { cn } from '@/lib/utils';

const icons = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  mail: Mail,
};

export function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className={cn('flex items-center gap-1.5', className)}>
      {profile.socials.map((social) => {
        const Icon = icons[social.icon];
        return (
          <li key={social.label}>
            <a
              href={social.href}
              target={social.icon === 'mail' ? undefined : '_blank'}
              rel={social.icon === 'mail' ? undefined : 'noreferrer noopener'}
              aria-label={social.label}
              className="border-border text-muted-foreground hover:border-primary/40 hover:bg-primary/5 hover:text-foreground inline-flex size-9 items-center justify-center rounded-full border transition-colors duration-300"
            >
              <Icon className="size-4" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
