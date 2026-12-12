import type { CSSProperties } from 'react'
import { doors, home } from '@/lib/home'
import type { Door } from '@/lib/home'
import { site } from '@/lib/site'
import s from './home.module.css'

// Degrees, top door first.
const TILTS = [-1, 1, -0.8]

function DoorContent({ door, path, open }: { door: Door; path: string; open: boolean }) {
  return (
    <>
      <div className={s.bar}>
        <span className={s.dots} aria-hidden="true"><i /><i /></span>
        <h2>{path}</h2>
        {open ? <span className={s.arrow} aria-hidden="true">→</span> : <span className={s.soon}>soon</span>}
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
        <span>{door.footerRight}</span>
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
        {doors.map((door, i) => {
          const world = site.worlds.find((w) => w.key === door.world)
          if (!world) return null
          const style = { '--tilt': `${TILTS[i] ?? 0}deg` } as CSSProperties
          // Each world has its own root layout, so doors are full page loads.
          return world.href && !world.soon ? (
            <a key={door.world} href={world.href} className={`plain-link ${s.door}`} style={style}>
              <DoorContent door={door} path={world.label} open />
            </a>
          ) : (
            <div key={door.world} className={s.door} data-soon="true" style={style}>
              <DoorContent door={door} path={world.label} open={false} />
            </div>
          )
        })}
      </div>
    </div>
  )
}
