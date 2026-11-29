import { ImageResponse } from 'next/og';
import { getProject } from '@/content/projects';

export const alt = 'Case study — Dawit Hailu';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function ProjectOpengraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        backgroundColor: '#05060a',
        backgroundImage:
          'radial-gradient(circle at 78% 8%, rgba(62, 224, 230, 0.22), transparent 50%), linear-gradient(135deg, #05060a 0%, #0a1018 100%)',
        padding: '70px 76px',
        color: '#f5f7fa',
        fontFamily: 'sans-serif',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: 20,
          letterSpacing: 5,
          color: '#8e99aa',
        }}
      >
        <span>CASE STUDY</span>
        <span>{project?.year ?? '2025'}</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        <div
          style={{
            fontSize: 20,
            letterSpacing: 4,
            color: '#5ee7e1',
          }}
        >
          {(project?.stack.slice(0, 4) ?? []).join(' / ').toUpperCase()}
        </div>
        <div
          style={{
            fontSize: 82,
            lineHeight: 0.98,
            letterSpacing: -3,
            maxWidth: 980,
          }}
        >
          {project?.name ?? 'Selected work'}
        </div>
        <div
          style={{
            fontSize: 28,
            lineHeight: 1.4,
            color: '#9aa5b4',
            maxWidth: 900,
          }}
        >
          {project?.tagline ?? 'Full-stack engineering case study.'}
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: 20,
          color: '#8e99aa',
        }}
      >
        <span>DAWIT HAILU</span>
        <span>FULL-STACK SOFTWARE ENGINEER</span>
      </div>
    </div>,
    size,
  );
}
