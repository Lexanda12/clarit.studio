import s from './Vision.module.css'

interface VisionProps {
  vision: string
  branch: { lead: string; focus: string; status: string }
  /** Further branches, drawn as a small tree under the first. */
  lines?: string[]
}

export default function Vision({ vision, branch, lines = [] }: VisionProps) {
  return (
    <header className={s.vision}>
      <h1 className={s.headline}>{vision}</h1>
      <p className={s.now}>
        <span aria-hidden="true">↳ </span>
        {branch.lead}
        <span className={s.focus}>
          {branch.focus}
          <svg className={s.underline} viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true">
            <path d="M1 6 C 25 2, 50 9, 99 4" pathLength={1} />
          </svg>
        </span>{' '}
        <span className={s.dot} aria-hidden="true" />
        <span className={s.when}>{branch.status}</span>
      </p>
      {lines.map((line, i) => (
        <p key={line} className={s.line}>
          <span aria-hidden="true">{i === lines.length - 1 ? '└─ ' : '├─ '}</span>
          {line}
        </p>
      ))}
    </header>
  )
}
