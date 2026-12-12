'use client'

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { CSSProperties, MouseEvent, PointerEvent, ReactNode } from 'react'
import { deskCards, lensFilters, research } from '@/lib/research'
import type { CardId, LensFilter } from '@/lib/research'
import { useHash } from '@/lib/useHash'
import styles from './Desk.module.css'

const PREVIEW = 6

// Folded tabs, in px. Each one overlaps the tab above by TAB_HEIGHT - TAB_PITCH.
// The pitch leaves room for the tilt, so the next tab never reaches a label.
const TAB_HEIGHT = 43
const TAB_PITCH = 39
const TAB_SHIFT = 18
// Degrees, by place in the pile.
const TILTS = [-1.2, 0.9, -1.4, 1.1, -0.9, 1.3]

const DRAG_THRESHOLD = 4
const CAN_DRAG = '(min-width: 1100px) and (prefers-reduced-motion: no-preference)'

interface Point {
  x: number
  y: number
}

interface Drag {
  id: CardId
  pointer: Point
  origin: Point
  moving: boolean
}

function pileSpot(index: number): Point {
  return { x: index % 2 === 1 ? TAB_SHIFT : 0, y: index * TAB_PITCH }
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
  // Tabs the visitor has dragged, oldest first: top-left corner within the desk.
  const [moved, setMoved] = useState<{ id: CardId; at: Point }[]>([])
  const [dragging, setDragging] = useState<CardId | null>(null)

  const desk = useRef<HTMLDivElement>(null)
  const tops = useRef(new Map<string, number>())
  const lastOpen = useRef<CardId>(open)
  const settled = useRef(false)
  const drag = useRef<Drag | null>(null)
  const skipClick = useRef(false)

  useEffect(() => {
    const id = requestAnimationFrame(() => { settled.current = true })
    return () => cancelAnimationFrame(id)
  }, [])

  // When the open card changes, slide every card from its old place to its new one.
  useIsomorphicLayoutEffect(() => {
    if (!desk.current) return
    const cards = Array.from(desk.current.querySelectorAll<HTMLElement>(':scope > section'))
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

  // Cards keep their place in the DOM; on desktop, CSS order moves the open one below the pile.
  const folded = deskCards.filter((c) => c.id !== open)

  function handleClick(e: MouseEvent<HTMLButtonElement>, id: CardId) {
    // The click that ends a drag is not a click on the tab. Keyboard clicks have detail 0.
    const endsDrag = skipClick.current && e.detail > 0
    skipClick.current = false
    if (!endsDrag && id !== open) window.location.assign(`#${id}`)
  }

  function startDrag(e: PointerEvent<HTMLButtonElement>, id: CardId) {
    skipClick.current = false
    if (id === open || e.button !== 0 || !e.isPrimary || !window.matchMedia(CAN_DRAG).matches) return
    drag.current = {
      id,
      pointer: { x: e.clientX, y: e.clientY },
      origin: moved.find((m) => m.id === id)?.at ?? pileSpot(folded.findIndex((c) => c.id === id)),
      moving: false,
    }
  }

  function moveDrag(e: PointerEvent<HTMLButtonElement>) {
    const d = drag.current
    if (!d || !desk.current) return
    const dx = e.clientX - d.pointer.x
    const dy = e.clientY - d.pointer.y
    if (!d.moving) {
      if (Math.hypot(dx, dy) <= DRAG_THRESHOLD) return
      d.moving = true
      skipClick.current = true
      e.currentTarget.setPointerCapture(e.pointerId)
      setDragging(d.id)
    }
    const maxX = desk.current.clientWidth - (e.currentTarget.offsetWidth + 2)
    const maxY = desk.current.clientHeight - TAB_HEIGHT
    const at = {
      x: Math.min(Math.max(d.origin.x + dx, 0), maxX),
      y: Math.min(Math.max(d.origin.y + dy, 0), maxY),
    }
    setMoved((prev) => [...prev.filter((m) => m.id !== d.id), { id: d.id, at }])
  }

  function endDrag() {
    drag.current = null
    setDragging(null)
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

  const deskVars = {
    '--tab-height': `${TAB_HEIGHT}px`,
    '--tab-overlap': `${TAB_HEIGHT - TAB_PITCH}px`,
    '--tab-shift': `${TAB_SHIFT}px`,
    // Keeps a dragged tab on the desk when a shorter card opens.
    '--reach': `${Math.max(0, ...moved.map((m) => m.at.y + TAB_HEIGHT))}px`,
  } as CSSProperties

  return (
    <div ref={desk} className={styles.desk} style={deskVars}>
      {moved.length > 0 && (
        <button type="button" className={styles.tidy} onClick={() => setMoved([])}>tidy desk</button>
      )}
      {deskCards.map((c) => {
        const { count, body } = content[c.id]
        const isOpen = c.id === open
        const place = folded.indexOf(c)
        const spot = pileSpot(place)
        const movedIndex = isOpen ? -1 : moved.findIndex((m) => m.id === c.id)
        const at = moved[movedIndex]?.at ?? spot
        const vars = {
          '--tilt': `${TILTS[place] ?? 0}deg`,
          '--dx': `${at.x - spot.x}px`,
          '--dy': `${at.y - spot.y}px`,
          '--z': isOpen ? 10 : movedIndex >= 0 ? 20 + movedIndex : place + 1,
        } as CSSProperties
        return (
          <section
            key={c.id}
            id={`card-${c.id}`}
            className={styles.card}
            data-open={isOpen}
            data-shifted={place % 2 === 1}
            data-dragging={dragging === c.id}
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
                onClick={(e) => handleClick(e, c.id)}
                onPointerDown={(e) => startDrag(e, c.id)}
                onPointerMove={moveDrag}
                onPointerUp={endDrag}
                onPointerCancel={endDrag}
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
