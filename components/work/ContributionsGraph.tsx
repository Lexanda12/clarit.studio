import type { CSSProperties } from 'react'
import { getContributions } from '@/lib/github'
import s from './ContributionsGraph.module.css'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

function monthOf(date: string) {
  return new Date(`${date}T00:00:00Z`).getUTCMonth()
}

export default async function ContributionsGraph({ login }: { login: string }) {
  const data = await getContributions(login)
  if (!data) return null
  const today = data.weeks.at(-1)?.at(-1)?.date

  const monthLabels = data.weeks.map((week, i) => {
    const first = week[0]
    if (!first) return ''
    const prev = i > 0 ? data.weeks[i - 1][0] : undefined
    return !prev || monthOf(prev.date) !== monthOf(first.date) ? MONTHS[monthOf(first.date)] : ''
  })

  return (
    <section className={s.wrap}>
      <div className={s.head}>
        <span className={s.label}>Contributions</span>
        <a className={s.total} href={`https://github.com/${login}`} target="_blank" rel="noopener noreferrer">
          {data.total.toLocaleString('en-US')} in the last year ↗
        </a>
      </div>
      <div className={s.scroll}>
        <div className={s.inner}>
          <div
            className={s.months}
            style={{ gridTemplateColumns: `repeat(${data.weeks.length}, 10px)` }}
            aria-hidden="true"
          >
            {monthLabels.map((m, i) => (
              <span key={i}>{m}</span>
            ))}
          </div>
          <div className={s.grid} role="img" aria-label={`${data.total} GitHub contributions in the last year`}>
            {data.weeks.map((week, wi) =>
              week.map((d) => (
                <span
                  key={d.date}
                  className={s.cell}
                  data-level={d.level}
                  data-today={d.date === today}
                  title={d.date === today ? `Today: ${d.count} contribution${d.count === 1 ? '' : 's'}` : `${d.count} contribution${d.count === 1 ? '' : 's'} on ${d.date}`}
                  style={{
                    gridColumn: wi + 1,
                    gridRow: new Date(`${d.date}T00:00:00Z`).getUTCDay() + 1,
                    ['--d' as string]: `${wi * 8}ms`,
                  } as CSSProperties}
                />
              )),
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
