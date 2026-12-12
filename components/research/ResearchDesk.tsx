'use client'

import { useState } from 'react'
import type { ReactNode } from 'react'
import Desk from '@/components/desk/Desk'
import WorldLink from '@/components/layout/WorldLink'
import { deskCards, lensFilters, research, worksFor } from '@/lib/research'
import type { CardId, LensFilter } from '@/lib/research'
import s from './ResearchDesk.module.css'

const PREVIEW = 6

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

export default function ResearchDesk() {
  const [lens, setLens] = useState<LensFilter>('all')
  const [showAll, setShowAll] = useState(false)

  function pickLens(l: LensFilter) {
    setLens(l)
    setShowAll(false)
  }

  const works = worksFor(lens)
  const shownWorks = showAll ? works : works.slice(0, PREVIEW)

  const content: Record<CardId, { count: number; body: ReactNode }> = {
    lenses: {
      count: works.length,
      body: (
        <>
          <div className={s.lenses} role="group" aria-label="Lens">
            {lensFilters.map((l) => (
              <button key={l} type="button" className={s.lens} aria-pressed={lens === l} onClick={() => pickLens(l)}>
                {l}
              </button>
            ))}
          </div>
          <p className={s.query} aria-live="polite">{`query: lens = ${lens}`}</p>
          <ul className={s.works}>
            {shownWorks.map((w) => (
              <li key={w.title} title={[w.title, w.meta, w.status].filter(Boolean).join(' · ')}>
                {w.link ? (
                  <a href={w.link} target="_blank" rel="noopener noreferrer" className={s.workTitle}>
                    <span>{w.title}</span> ↗
                  </a>
                ) : (
                  <span className={s.workTitle}><span>{w.title}</span></span>
                )}
                <span className={s.workMeta}>
                  <span>{w.meta}</span>
                  {w.status && <>{' '}<span className={s.status}>{w.status}</span></>}
                </span>
              </li>
            ))}
          </ul>
          {works.length > PREVIEW && (
            <button type="button" className={s.more} aria-expanded={showAll} onClick={() => setShowAll(!showAll)}>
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
          <h3 className={s.heading}>{research.question.title}</h3>
          <p>{research.question.body}</p>
          <p className={s.edge}>{research.question.edge}</p>
        </>
      ),
    },
    roadmap: {
      count: research.roadmap.length,
      body: (
        <dl className={s.rows}>
          {research.roadmap.map((r) => (
            <div key={r.when} className={s.roadmapRow}>
              <dt className={s.muted}>{r.when}</dt>
              <dd>
                <p className={s.title}>{r.title}</p>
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
        <ul className={s.rows}>
          {research.notes.map((n) => (
            <li key={n.title}>
              <p className={s.muted}>{n.outlet ? `${n.date} · ${n.outlet}` : n.date}</p>
              <p className={s.title}><TitleLink title={n.title} link={n.link} /></p>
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
          <h3 className={s.heading}>{research.data.title}</h3>
          <div className={s.stats}>
            {research.data.stats.map((stat) => (
              <div key={stat.label} className={s.stat}>
                <p className={s.statValue}>{stat.value}</p>
                <p className={s.statLabel}>{stat.label}</p>
              </div>
            ))}
          </div>
          <p className={s.muted}>{research.data.note}</p>
        </>
      ),
    },
    origin: { count: 1, body: <p>{research.origin}</p> },
    people: {
      count: research.people.length,
      body: (
        <ul className={s.rows}>
          {research.people.map((p) => (
            <li key={p.text}>
              {p.world ? <WorldLink world={p.world} className={s.title}>{p.text}</WorldLink> : p.text}
            </li>
          ))}
        </ul>
      ),
    },
  }

  return (
    <Desk
      cards={deskCards.map(({ id }) => {
        const { count, body } = content[id]
        return { id, path: `research/${id}`, tab: items(count), footer: `${items(count)} returned`, body }
      })}
    />
  )
}
