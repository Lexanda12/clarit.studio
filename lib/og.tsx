import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'
import { getWorld } from '@/lib/site'
import type { World } from '@/lib/site'

export const ogSize = { width: 1200, height: 630 }

// next/og cannot read CSS variables, so these mirror the dark theme tokens in app/globals.css.
const c = {
  bg: '#0c0c0c',
  border: '#1e1e1e',
  primary: '#ededed',
  secondary: '#a0a0a0',
  muted: '#7c7c7c',
  status: '#22c55e',
}

const fonts = join(process.cwd(), 'node_modules/geist/dist/fonts')

interface ShareImage {
  world: World['key']
  /** Short line beside the green dot. Hidden when null. */
  status: string | null
  headline: string
  line: string
}

/** The share image every world uses. Only the text differs. */
export async function shareImage({ world, status, headline, line }: ShareImage) {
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
          {status && (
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
          {status ?? ''}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* A name fits on one line at 88px. Sentences need a smaller size to sit on two. */}
          <div
            style={{
              fontSize: headline.length > 20 ? 76 : 88,
              fontWeight: 600,
              letterSpacing: '-0.03em',
              lineHeight: headline.length > 20 ? 1.1 : 1,
            }}
          >
            {headline}
          </div>
          <div style={{ fontSize: 40, color: c.secondary, letterSpacing: '-0.01em' }}>{line}</div>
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
          <div>{getWorld(world).host}</div>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: 'Geist', data: regular, weight: 400, style: 'normal' },
        { name: 'Geist', data: semibold, weight: 600, style: 'normal' },
        { name: 'Geist Mono', data: mono, weight: 400, style: 'normal' },
      ],
    },
  )
}
