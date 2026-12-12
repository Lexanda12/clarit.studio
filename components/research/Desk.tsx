'use client'

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { deskCards, lensFilters, research } from '@/lib/research'
import type { CardId, LensFilter } from '@/lib/research'
import { useHash } from '@/lib/useHash'
import styles from './Desk.module.css'

const PREVIEW = 6

// Degrees. Neighbours stay within 1deg of each other so a tab never covers the next one's text.
const tilts: Record<CardId, number> = {
  lenses: -0.5,
  question: 0.4,
  roadmap: -0.6,
  notes: 0.3,
  data: -0.4,
  origin: 0.5,
  people: -0.3,
}

const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

function items(n: number) {
  return `${n} ${n === 1 ? 'item' : 'items'}`
}

function TitleLink({ title, link }: { title: string; link?: string }) {
  if (!link) return <>{title}</>
  return (
    <a href={link} target="_blank" rel="noopener noreferrer">
      {title} ↗
    </a>
  )
}

export default function Desk() {
  const hash = useHash()
  const open: CardId = deskCards.find((c) => `#${c.id}` === hash)?.id ?? 'lenses'
  const [lens, setLens] = useState<LensFilter>('all')
  const [showAll, setShowAll] = useState(false)

  const desk = useRef<HTMLDivElement>(null)
  const tops = useRef(new Map<string, number>())
  const lastOpen = useRef<CardId>(open)
  const settled = useRef(false)

  useEffect(() => {
    const id = requestAnimationFrame(() => { settled.current = true })
    return () => cancelAnimationFrame(id)
  }, [])

  // When the open card changes, slide every card from its old place to its new one.
  useIsomorphicLayoutEffect(() => {
    if (!desk.current) return
    const cards = Array.from(desk.current.children).filter((el): el is HTMLElement => el instanceof HTMLElement)
    const before = tops.current
    tops.current = new Map(cards.map((el) => [el.id, el.offsetTop]))
    if (lastOpen.current === open) return
    lastOpen.current = open

    const opened = cards.find((el) => el.id === `card-${open}`)
    if (opened) {
      const { top } = opened.getBoundingClientRect()
      const margin = parseFloat(getComputedStyle(opened).scrollMarginTop)
      if (top < margin || top > window.innerHeight * 0.7) opened.scrollIntoView({ block: 'start' })
    }

    if (!settled.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timing = { duration: 250, easing: 'ease' }
    for (const el of cards) {
      const dy = (before.get(el.id) ?? el.offsetTop) - el.offsetTop
      if (dy) el.animate([{ translate: `0 ${dy}px` }, { translate: '0 0' }], timing)
    }
    opened?.querySelector('[role="region"]')?.animate([{ opacity: 0 }, { opacity: 1 }], timing)
  })

  function openCard(id: CardId) {
    if (id !== open) window.location.assign(`#${id}`)
  }

  function pickLens(l: LensFilter) {
    setLens(l)
    setShowAll(false)
  }

  const works = lens === 'all' ? research.works : research.works.filter((w) => w.lenses.includes(lens))
  const shownWorks = showAll ? works : works.slice(0, PREVIEW)

  const content: Record<CardId, { count: number; body: ReactNode }> = {
    lenses: {
      count: works.length,
      body: (
        <>
          <div className={styles.lenses} role="group" aria-label="Lens">
            {lensFilters.map((l) => (
              <button key={l} type="button" className={styles.lens} aria-pressed={lens === l} onClick={() => pickLens(l)}>
                {l}
              </button>
            ))}
          </div>
          <p className={styles.query} aria-live="polite">{`query: lens = ${lens}`}</p>
          <ul className={styles.works}>
            {shownWorks.map((w) => (
              <li key={w.title} title={`${w.title} · ${w.meta}`}>
                {w.link ? (
                  <a href={w.link} target="_blank" rel="noopener noreferrer" className={styles.workTitle}>
                    <span>{w.title}</span> ↗
                  </a>
                ) : (
                  <span className={styles.workTitle}><span>{w.title}</span></span>
                )}
                <span className={styles.workMeta}>{w.meta}</span>
              </li>
            ))}
          </ul>
          {works.length > PREVIEW && (
            <button type="button" className={styles.more} aria-expanded={showAll} onClick={() => setShowAll(!showAll)}>
              {showAll ? 'show less' : `show all ${works.length}`}
            </button>
          )}
        </>
      ),
    },
    question: {
      count: 1,
      body: (
        <>
          <h3 className={styles.heading}>{research.question.title}</h3>
          <p>{research.question.body}</p>
          <p className={styles.edge}>{research.question.edge}</p>
        </>
      ),
    },
    roadmap: {
      count: research.roadmap.length,
      body: (
        <dl className={styles.rows}>
          {research.roadmap.map((r) => (
            <div key={r.when} className={styles.roadmapRow}>
              <dt className={styles.muted}>{r.when}</dt>
              <dd>
                <p className={styles.title}>{r.title}</p>
                <p>{r.body}</p>
              </dd>
            </div>
          ))}
        </dl>
      ),
    },
    notes: {
      count: research.notes.length,
      body: (
        <ul className={styles.rows}>
          {research.notes.map((n) => (
            <li key={n.title}>
              <p className={styles.muted}>{n.outlet ? `${n.date} · ${n.outlet}` : n.date}</p>
              <p className={styles.title}><TitleLink title={n.title} link={n.link} /></p>
              <p>{n.body}</p>
            </li>
          ))}
        </ul>
      ),
    },
    data: {
      count: research.data.stats.length,
      body: (
        <>
          <h3 className={styles.heading}>{research.data.title}</h3>
          <div className={styles.stats}>
            {research.data.stats.map((s) => (
              <div key={s.label} className={styles.stat}>
                <p className={styles.statValue}>{s.value}</p>
                <p className={styles.statLabel}>{s.label}</p>
              </div>
            ))}
          </div>
          <p className={styles.muted}>{research.data.note}</p>
        </>
      ),
    },
    origin: { count: 1, body: <p>{research.origin}</p> },
    people: {
      count: research.people.length,
      body: (
        <ul className={styles.rows}>
          {research.people.map((p) => (
            <li key={p.text}>
              {p.href ? <a href={p.href} className={styles.title}>{p.text}</a> : p.text}
            </li>
          ))}
        </ul>
      ),
    },
  }

  // Cards keep their place in the DOM; on desktop, CSS order moves the open one below the pile.
  const folded = deskCards.filter((c) => c.id !== open)

  return (
    <div ref={desk} className={styles.desk}>
      {deskCards.map((c) => {
        const { count, body } = content[c.id]
        const isOpen = c.id === open
        const vars = { '--tilt': `${tilts[c.id]}deg` } as CSSProperties
        return (
          <section
            key={c.id}
            id={`card-${c.id}`}
            className={styles.card}
            data-open={isOpen}
            data-shifted={folded.indexOf(c) % 2 === 1}
            style={vars}
          >
            <h2>
              <button
                type="button"
                id={`tab-${c.id}`}
                className={styles.bar}
                aria-expanded={isOpen}
                aria-disabled={isOpen}
                aria-controls={`panel-${c.id}`}
                onClick={() => openCard(c.id)}
              >
                <span className={styles.dots} aria-hidden="true"><i /><i /></span>
                <span>{`research/${c.id}`}</span>
                {!isOpen && <span className={styles.count}>{items(count)}</span>}
              </button>
            </h2>
            <div id={`panel-${c.id}`} role="region" aria-labelledby={`tab-${c.id}`} hidden={!isOpen}>
              <div className={styles.body}>{body}</div>
              <p className={styles.footer}>{`${items(count)} returned`}</p>
            </div>
          </section>
        )
      })}
    </div>
  )
}
