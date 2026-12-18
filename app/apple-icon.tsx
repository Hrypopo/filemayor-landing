/* iOS home-screen icon (180×180) — the same mark as the favicon. */
import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          background: '#0d0b0a',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 22,
        }}
      >
        <div style={{ width: 101, height: 14, background: '#d4af37', borderRadius: 7 }} />
        <div style={{ width: 56, height: 14, background: '#d4af37', borderRadius: 7 }} />
        <div style={{ width: 101, height: 14, background: '#d4af37', borderRadius: 7 }} />
      </div>
    ),
    { ...size },
  );
}
