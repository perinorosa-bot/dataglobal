// src/app/api/og/route.tsx
import { NextRequest } from 'next/server'
import { ImageResponse } from 'next/og'
import { db } from '@/lib/db'

export const runtime = 'edge'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const id = searchParams.get('id')

  if (!id) {
    return new ImageResponse(
      <div style={{ display: 'flex', width: '100%', height: '100%', background: '#1B2A4A', alignItems: 'center', justifyContent: 'center' }}>
        <span style={{ color: 'white', fontSize: 48, fontWeight: 'bold' }}>Internacionalismo</span>
      </div>,
      { width: 1200, height: 630 }
    )
  }

  const infographic = await (db as any).infographic.findUnique({
    where: { id },
    include: { topic: true },
  })

  if (!infographic) {
    return new Response('Not found', { status: 404 })
  }

  return new ImageResponse(
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        height: '100%',
        background: '#FFFFFF',
        padding: '60px',
        fontFamily: 'Georgia, serif',
      }}
    >
      {/* Top bar */}
      <div style={{ display: 'flex', width: '100%', height: '6px', background: infographic.topic.color, marginBottom: '40px' }} />

      {/* Topic tag */}
      <div style={{ display: 'flex', fontSize: '14px', letterSpacing: '0.12em', textTransform: 'uppercase', color: infographic.topic.color, marginBottom: '20px', fontFamily: 'monospace' }}>
        {infographic.topic.name}
      </div>

      {/* Title */}
      <div style={{ display: 'flex', fontSize: '52px', fontWeight: 'bold', color: '#0A0A0A', lineHeight: 1.1, flex: 1 }}>
        {infographic.title}
      </div>

      {/* Footer */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #E2E2E2', paddingTop: '24px' }}>
        <div style={{ display: 'flex', fontSize: '16px', color: '#888', fontFamily: 'monospace' }}>
          Fonte: {infographic.source}
        </div>
        <div style={{ display: 'flex', fontSize: '20px', fontWeight: 'bold', color: '#C8102E' }}>
          Internacionalismo
        </div>
      </div>
    </div>,
    { width: 1200, height: 630 }
  )
}
