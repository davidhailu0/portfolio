import { ImageResponse } from 'next/og';

export const alt = 'Dawit Hailu — Full-Stack Software Engineer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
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
          'radial-gradient(circle at 82% 12%, rgba(62, 224, 230, 0.22), transparent 52%), radial-gradient(circle at 12% 90%, rgba(168, 85, 247, 0.16), transparent 55%), linear-gradient(135deg, #05060a 0%, #0a0f17 100%)',
        padding: '70px 76px',
        color: '#f5f7fa',
        fontFamily: 'sans-serif',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: 20,
          letterSpacing: 5,
          color: '#8e99aa',
        }}
      >
        <span>DAWIT HAILU / PORTFOLIO</span>
        <span>ADDIS ABABA · ET</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            fontSize: 20,
            letterSpacing: 4,
            color: '#5ee7e1',
          }}
        >
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: 999,
              backgroundColor: '#5ee7e1',
            }}
          />
          AI AGENTS / PAYMENTS / AUTOMATION
        </div>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            fontSize: 92,
            lineHeight: 0.95,
            letterSpacing: -4,
          }}
        >
          <span>Full-stack engineer.</span>
          <span style={{ color: '#a9b3c2' }}>Production systems.</span>
        </div>
        <div
          style={{
            fontSize: 28,
            lineHeight: 1.4,
            color: '#9aa5b4',
            maxWidth: 820,
          }}
        >
          I build systems where AI agents, payments and people meet.
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: 20,
          color: '#8e99aa',
        }}
      >
        <span>GITHUB / DAVIDHAILU0</span>
        <span>LINKEDIN / DAWIT-HAILU-0</span>
      </div>
    </div>,
    size,
  );
}
