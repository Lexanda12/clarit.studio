import type { CSSProperties } from 'react'
import { doors, home } from '@/lib/home'
import type { Door } from '@/lib/home'
import WorldLink from '@/components/layout/WorldLink'
import { getWorld } from '@/lib/site'
import s from './home.module.css'

// Degrees, top door first.
const TILTS = [-1, 1, -0.8]

function DoorContent({ door }: { door: Door }) {
  const world = getWorld(door.world)

  return (
    <>
      <div className={s.bar}>
        <span className={s.dots} aria-hidden="true"><i /><i /></span>
        <h2>{world.label}</h2>
        <span className={s.arrow} aria-hidden="true">→</span>
      </div>
      <div className={s.body}>
        <p className={s.line}>{door.line}</p>
        {door.meta && <p className={s.meta}>{door.meta}</p>}
        {door.branch && (
          <p className={s.branch}>
            <span aria-hidden="true">↳ </span>
            {door.branch.lead}
            <span className={s.focus}>
              {door.branch.focus}
              <svg className={s.underline} viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true">
                <path d="M1 6 C 25 2, 50 9, 99 4" />
              </svg>
            </span>{' '}
            <span className={s.pulse} aria-hidden="true" />
            <span className={s.when}>now</span>
          </p>
        )}
      </div>
      <div className={s.footer}>
        <span>{door.footerLeft}</span>
        <span>{world.host}</span>
      </div>
    </>
  )
}

export default function HomePage() {
  return (
    <div style={{ padding: '48px 32px', maxWidth: '720px' }}>
      <h1 className={s.headline}>{home.headline}</h1>
      <p className={s.intro}>{home.intro}</p>
      <div className={s.doors}>
        {doors.map((door, i) => (
          <WorldLink
            key={door.world}
            world={door.world}
            className={`plain-link ${s.door}`}
            style={{ '--tilt': `${TILTS[i] ?? 0}deg` } as CSSProperties}
          >
            <DoorContent door={door} />
          </WorldLink>
        ))}
      </div>
    </div>
  )
}
