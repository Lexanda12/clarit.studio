'use client'

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { CSSProperties, MouseEvent, PointerEvent, ReactNode } from 'react'
import { useHash } from '@/lib/useHash'
import styles from './Desk.module.css'

export interface DeskCard {
  /** Used as the URL hash. */
  id: string
  path: string
  /** Short text at the right of the folded tab. */
  tab: string
  footer: string
  body: ReactNode
}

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
  id: string
  pointer: Point
  origin: Point
  moving: boolean
}

function pileSpot(index: number): Point {
  return { x: index % 2 === 1 ? TAB_SHIFT : 0, y: index * TAB_PITCH }
}

const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

/** One open card, the rest folded into a pile of tabs. The first card is open by default. */
export default function Desk({ cards }: { cards: DeskCard[] }) {
  const hash = useHash()
  const open = (cards.find((c) => `#${c.id}` === hash) ?? cards[0])?.id
  // Tabs the visitor has dragged, oldest first: top-left corner within the desk.
  const [moved, setMoved] = useState<{ id: string; at: Point }[]>([])
  const [dragging, setDragging] = useState<string | null>(null)

  const desk = useRef<HTMLDivElement>(null)
  const tops = useRef(new Map<string, number>())
  const lastOpen = useRef(open)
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
    const sections = Array.from(desk.current.querySelectorAll<HTMLElement>(':scope > section'))
    const before = tops.current
    tops.current = new Map(sections.map((el) => [el.id, el.offsetTop]))
    if (lastOpen.current === open) return
    lastOpen.current = open

    const opened = sections.find((el) => el.id === `card-${open}`)
    if (opened) {
      const { top } = opened.getBoundingClientRect()
      const margin = parseFloat(getComputedStyle(opened).scrollMarginTop)
      if (top < margin || top > window.innerHeight * 0.7) opened.scrollIntoView({ block: 'start' })
    }

    if (!settled.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timing = { duration: 250, easing: 'ease' }
    for (const el of sections) {
      const dy = (before.get(el.id) ?? el.offsetTop) - el.offsetTop
      if (dy) el.animate([{ translate: `0 ${dy}px` }, { translate: '0 0' }], timing)
    }
    opened?.querySelector('[role="region"]')?.animate([{ opacity: 0 }, { opacity: 1 }], timing)
  })

  // Cards keep their place in the DOM; on desktop, CSS order moves the open one below the pile.
  const folded = cards.filter((c) => c.id !== open)

  function handleClick(e: MouseEvent<HTMLButtonElement>, id: string) {
    // The click that ends a drag is not a click on the tab. Keyboard clicks have detail 0.
    const endsDrag = skipClick.current && e.detail > 0
    skipClick.current = false
    if (!endsDrag && id !== open) window.location.assign(`#${id}`)
  }

  function startDrag(e: PointerEvent<HTMLButtonElement>, id: string) {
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
      {cards.map((c) => {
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
                <span>{c.path}</span>
                {!isOpen && <span className={styles.count}>{c.tab}</span>}
              </button>
            </h2>
            <div id={`panel-${c.id}`} role="region" aria-labelledby={`tab-${c.id}`} hidden={!isOpen}>
              <div className={styles.body}>{c.body}</div>
              <p className={styles.footer}>{c.footer}</p>
            </div>
          </section>
        )
      })}
    </div>
  )
}
