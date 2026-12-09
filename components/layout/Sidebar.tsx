'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { site } from '@/lib/site'
import StatusBadge from './StatusBadge'
import LocalTime from './LocalTime'
import CopyEmail from './CopyEmail'
import ThemeToggle from './ThemeToggle'
import s from './Sidebar.module.css'

const nav = [
  { href: '/', label: 'Index' },
  { href: '/about', label: 'About' },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className={s.sidebar}>
      <div className={s.identity}>
        <Link href="/" className={`plain-link ${s.name}`}>
          {site.name}
        </Link>
        <div className={s.role}>
          {site.role}
        </div>
      </div>

      <div className={s.status}>
        <StatusBadge />
        <LocalTime />
      </div>

      <nav className={s.nav} aria-label="Main">
        {nav.map((item) => {
          const active = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href)
          return (
            <Link key={item.href} href={item.href} className="side-link" data-active={active}>
              {item.label}
            </Link>
          )
        })}
      </nav>

      <div className={s.footer}>
        <div className={s.copy}><CopyEmail /></div>
        <div className={s.toggle}><ThemeToggle /></div>
      </div>
    </aside>
  )
}
