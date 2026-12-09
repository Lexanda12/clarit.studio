import type { Project } from '@/lib/projects'

export default function ProjectEntry({ project: p, index }: { project: Project; index: number }) {
  const rows: Array<[string, string]> = [
    ['role', p.role],
    ['year', p.year],
    ['problem', p.problem],
    ['built', p.built],
    ['challenge', p.challenge],
  ]
  if (p.traction) rows.push(['traction', p.traction.join(' · ')])
  rows.push(['stack', p.stack.join(' · ')])

  return (
    <details className="entry" open={index === 1}>
      <summary className="entry-summary">
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--text-muted)' }}>
          {String(index).padStart(2, '0')}
        </span>
        <span style={{ display: 'flex', gap: '12px', alignItems: 'baseline', minWidth: 0 }}>
          <span style={{ fontSize: '14px', color: 'var(--text-primary)' }}>{p.title}</span>
          <span style={{ fontSize: '13px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{p.descriptor}</span>
        </span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--text-muted)' }}>{p.metric ?? ''}</span>
        <span className="entry-toggle" aria-hidden="true">+</span>
      </summary>

      <div className="entry-body">
        <dl className="kv">
          {rows.map(([k, v]) => (
            <div key={k} className="kv-row">
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {p.live && (
            <a className="pill" href={p.live} target="_blank" rel="noopener noreferrer">live ↗</a>
          )}
          {p.github && (
            <a className="pill" href={p.github} target="_blank" rel="noopener noreferrer">github ↗</a>
          )}
        </div>
      </div>
    </details>
  )
}
