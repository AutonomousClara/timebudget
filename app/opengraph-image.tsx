import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export const alt = 'TimeBudget - Gerencie seu tempo como dinheiro';
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 128,
          background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
        }}
      >
        <div style={{ fontSize: 200, marginBottom: 20 }}>⏰</div>
        <div
          style={{
            background: 'linear-gradient(135deg, #a855f7 0%, #ec4899 100%)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            color: 'transparent',
            fontSize: 72,
            fontWeight: 'bold',
            marginBottom: 20,
          }}
        >
          TimeBudget
        </div>
        <div style={{ fontSize: 36, color: '#9ca3af', textAlign: 'center' }}>
          Gerencie seu tempo como dinheiro
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
