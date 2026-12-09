import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'
import { site } from '@/lib/site'

export const alt = 'Eniola Alex, Design engineer. From Figma to production.'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

// next/og cannot read CSS variables, so these mirror the dark theme tokens in app/globals.css.
const c = {
  bg: '#0c0c0c',
  border: '#1e1e1e',
  primary: '#ededed',
  secondary: '#a0a0a0',
  muted: '#7a7a7a',
  status: '#22c55e',
}

const fonts = join(process.cwd(), 'node_modules/geist/dist/fonts')

export default async function OpengraphImage() {
  const [regular, semibold, mono] = await Promise.all([
    readFile(join(fonts, 'geist-sans/Geist-Regular.ttf')),
    readFile(join(fonts, 'geist-sans/Geist-SemiBold.ttf')),
    readFile(join(fonts, 'geist-mono/GeistMono-Regular.ttf')),
  ])

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: c.bg,
          color: c.primary,
          fontFamily: 'Geist',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', fontSize: 26, color: c.secondary }}>
          {site.available && (
            <div
              style={{
                width: 14,
                height: 14,
                borderRadius: 7,
                background: c.status,
                boxShadow: `0 0 0 6px ${c.status}33`,
              }}
            />
          )}
          {site.available ? 'Available for work' : ''}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ fontSize: 88, fontWeight: 600, letterSpacing: '-0.03em', lineHeight: 1 }}>{site.name}</div>
          <div style={{ fontSize: 40, color: c.secondary, letterSpacing: '-0.01em' }}>
            Design engineer. From Figma to production.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            paddingTop: '28px',
            borderTop: `1px solid ${c.border}`,
            fontFamily: 'Geist Mono',
            fontSize: 24,
            color: c.muted,
          }}
        >
          <div>Lagos · Remote worldwide</div>
          <div>eniolaalex.vercel.app</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'Geist', data: regular, weight: 400, style: 'normal' },
        { name: 'Geist', data: semibold, weight: 600, style: 'normal' },
        { name: 'Geist Mono', data: mono, weight: 400, style: 'normal' },
      ],
    },
  )
}
