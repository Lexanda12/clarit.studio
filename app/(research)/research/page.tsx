import Desk from '@/components/research/Desk'
import { research } from '@/lib/research'
import s from './research.module.css'

export default function ResearchPage() {
  const { now, next, later } = research.branch

  return (
    <div style={{ padding: '48px 32px', maxWidth: '720px' }}>
      <header className={s.vision}>
        <h1 className={s.headline}>{research.vision}</h1>
        <p className={s.now}>
          <span aria-hidden="true">↳ </span>
          {now.lead}
          <span className={s.focus}>
            {now.focus}
            <svg className={s.underline} viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true">
              <path d="M1 6 C 25 2, 50 9, 99 4" pathLength={1} />
            </svg>
          </span>{' '}
          <span className={s.dot} aria-hidden="true" />
          <span className={s.when}>now</span>
        </p>
        <p className={s.next}><span aria-hidden="true">├─ </span>{next} · next</p>
        <p className={s.later}><span aria-hidden="true">└─ </span>{later} · later</p>
      </header>
      <Desk />
    </div>
  )
}
