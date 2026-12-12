'use client'

import { useState } from 'react'
import type { CSSProperties, MouseEvent, ReactNode } from 'react'
import ThemeToggle from '@/components/layout/ThemeToggle'
import { lensFilters, research } from '@/lib/research'
import type { LensFilter } from '@/lib/research'
import { site } from '@/lib/site'
import styles from './Desk.module.css'

type CardId = 'lenses' | 'question' | 'roadmap' | 'notes' | 'data' | 'origin' | 'people' | 'contact'

// Pile order, top first. tilt is in degrees; x runs from 0 (left edge) to 1 (right edge).
const cards: { id: CardId; label: string; tilt: number; x: number }[] = [
  { id: 'lenses', label: 'Lenses', tilt: -0.8, x: 0 },
  { id: 'question', label: 'Question', tilt: 1.8, x: 1 },
  { id: 'roadmap', label: 'Roadmap', tilt: -1.6, x: 0.04 },
  { id: 'notes', label: 'Notes', tilt: 1.2, x: 0.97 },
  { id: 'data', label: 'Data', tilt: -2.2, x: 0 },
  { id: 'origin', label: 'Origin', tilt: 2, x: 1 },
  { id: 'people', label: 'People', tilt: -1.4, x: 0.05 },
  { id: 'contact', label: 'Contact', tilt: 2.4, x: 0.96 },
]

function TitleLink({ title, link }: { title: string; link?: string }) {
  if (!link) return <>{title}</>
  return (
    <a href={link} target="_blank" rel="noopener noreferrer">
      {title} ↗
    </a>
  )
}

export default function Desk() {
  const [order, setOrder] = useState<CardId[]>(cards.map((c) => c.id))
  const [front, setFront] = useState<CardId | null>(null)
  const [lens, setLens] = useState<LensFilter>('all')

  const works = lens === 'all' ? research.works : research.works.filter((w) => w.lenses.includes(lens))

  function bringToFront(id: CardId) {
    setOrder((prev) => [id, ...prev.filter((c) => c !== id)])
    setFront(id)
  }

  function handleCardClick(e: MouseEvent<HTMLElement>, id: CardId) {
    if (e.target instanceof Element && e.target.closest('a')) return
    bringToFront(id)
  }

  const content: Record<CardId, { count: number; body: ReactNode }> = {
    lenses: {
      count: works.length,
      body: (
        <>
          <div className={styles.lenses} role="group" aria-label="Lens">
            {lensFilters.map((l) => (
              <button
                key={l}
                type="button"
                className={styles.lens}
                aria-pressed={lens === l}
                onClick={() => setLens(l)}
              >
                {l}
              </button>
            ))}
          </div>
          <p className={styles.query} aria-live="polite">{`query: lens = ${lens}`}</p>
          <ul className={styles.rows}>
            {works.map((w) => (
              <li key={w.title}>
                <p className={styles.title}><TitleLink title={w.title} link={w.link} /></p>
                <p className={styles.muted}>{w.meta}</p>
              </li>
            ))}
          </ul>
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
    contact: {
      count: 1,
      body: <a href={`mailto:${site.email}`} className={styles.title}>{site.email}</a>,
    },
  }

  return (
    <div className={styles.page}>
      <header className={styles.left}>
        <div>
          <p className={styles.name}>{research.name}</p>
          <p className={styles.muted}>{research.label}</p>
        </div>
        <h1 className={styles.mission}>{research.mission}</h1>
        <ul className={styles.formula}>
          {research.formula.map((line) => <li key={line}>{line}</li>)}
        </ul>
        <p className={styles.status}>
          <span className={styles.dot} aria-hidden="true" />
          {research.status}
        </p>
        <nav aria-label="Files" className={styles.nav}>
          {cards.map((c) => (
            <a key={c.id} href={`#${c.id}`} onClick={() => bringToFront(c.id)}>{c.label}</a>
          ))}
        </nav>
        <div className={styles.theme}><ThemeToggle /></div>
      </header>

      <main className={styles.desk}>
        {cards.map((c) => {
          const { count, body } = content[c.id]
          const vars = {
            '--tilt': `${c.tilt}deg`,
            '--x': c.x,
            '--z': cards.length - order.indexOf(c.id),
          } as CSSProperties
          return (
            <section
              key={c.id}
              id={c.id}
              className={styles.card}
              data-front={front === c.id}
              style={vars}
              onClick={(e) => handleCardClick(e, c.id)}
            >
              <div className={styles.bar}>
                <span className={styles.barDots} aria-hidden="true"><i /><i /></span>
                <h2>
                  <button type="button" className={styles.path} title="Bring to front">{`research/${c.id}`}</button>
                </h2>
              </div>
              <div className={styles.body}>{body}</div>
              <p className={styles.footer}>{`${count} ${count === 1 ? 'item' : 'items'} returned`}</p>
            </section>
          )
        })}
      </main>
    </div>
  )
}
