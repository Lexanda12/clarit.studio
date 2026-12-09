'use client'

import { useId, useState, type CSSProperties } from 'react'
import type { Project } from '@/lib/projects'
import { site } from '@/lib/site'
import s from './ProjectEntry.module.css'

export default function ProjectEntry({ project: p, index }: { project: Project; index: number }) {
  const [open, setOpen] = useState(false)
  const panelId = useId()

  let step = 0
  const delay = (): CSSProperties => ({ ['--i' as string]: step++ })

  const textRows: Array<[string, string]> = [
    ['problem', p.problem],
    ['built', p.built],
    ['challenge', p.challenge],
  ]

  return (
    <div className={s.entry} data-open={open}>
      <button
        type="button"
        className={s.summary}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
      >
        <span className={s.index}>{String(index).padStart(2, '0')}</span>
        <span className={s.titleWrap}>
          <span className={s.title}>{p.title}</span>
          <span className={s.descriptor}>{p.descriptor}</span>
        </span>
        <span className={p.live_now ? `${s.metric} ${s.metricLive}` : s.metric}>
          {p.live_now && <span className={s.liveDot} aria-hidden="true" />}
          {p.metric ?? ''}
        </span>
        <span className={s.icon} aria-hidden="true">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
            <path d="M6 1v10M1 6h10" />
          </svg>
        </span>
      </button>

      <div id={panelId} className={s.panel} role="region" aria-label={`${p.title} details`} inert={!open}>
        <div className={s.panelInner}>
          <div className={s.content}>
            <div className={`${s.meta} ${s.reveal}`} style={delay()}>
              <span>role<b>{p.role}</b></span>
              <span>year<b>{p.year}</b></span>
            </div>

            <dl className={s.kv}>
              {textRows.map(([k, v]) => (
                <div key={k} className={`${s.row} ${s.reveal}`} style={delay()}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}

              {p.traction && (
                <div className={`${s.row} ${s.reveal}`} style={delay()}>
                  <dt>traction</dt>
                  <dd>
                    <div className={s.stats}>
                      {p.traction.map((t) => (
                        <div key={t.label} className={s.stat}>
                          <div className={s.statValue}>{t.value}</div>
                          <div className={s.statLabel}>{t.label}</div>
                        </div>
                      ))}
                    </div>
                  </dd>
                </div>
              )}

              {p.recognition && (
                <div className={`${s.row} ${s.reveal}`} style={delay()}>
                  <dt>recognition</dt>
                  <dd>
                    <ul className={s.list}>
                      {p.recognition.map((r) => (
                        <li key={r}>{r}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
              )}

              <div className={`${s.row} ${s.reveal}`} style={delay()}>
                <dt>stack</dt>
                <dd>
                  <div className={s.chips}>
                    {p.stack.map((t) => (
                      <span key={t} className={s.chip}>{t}</span>
                    ))}
                  </div>
                </dd>
              </div>

              <div className={`${s.row} ${s.reveal}`} style={delay()}>
                <dt>links</dt>
                <dd>
                  <div className={s.links}>
                    {p.live && (
                      <a className="pill" href={p.live} target="_blank" rel="noopener noreferrer">live ↗</a>
                    )}
                    {p.github && (
                      <a className="pill" href={p.github} target="_blank" rel="noopener noreferrer">github ↗</a>
                    )}
                    {p.codeOnRequest && !p.github && (
                      <a
                        className="pill"
                        href={`mailto:${site.email}?subject=${encodeURIComponent(`Code access: ${p.title}`)}`}
                      >
                        code on request ↗
                      </a>
                    )}
                    {p.extraLinks?.map((l) => (
                      <a key={l.href} className="pill" href={l.href} target="_blank" rel="noopener noreferrer">
                        {l.label} ↗
                      </a>
                    ))}
                  </div>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </div>
  )
}
