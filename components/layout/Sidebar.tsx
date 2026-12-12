'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { site } from '@/lib/site'
import type { World } from '@/lib/site'
import { useHash } from '@/lib/useHash'
import StatusBadge from './StatusBadge'
import LocalTime from './LocalTime'
import CopyEmail from './CopyEmail'
import ThemeToggle from './ThemeToggle'
import s from './Sidebar.module.css'

interface NavItem {
  /** A route ("/about") or a section of the current page ("#notes"). */
  href: string
  label: string
}

export interface SidebarProps {
  world: World['key']
  role: string
  status: string | null
  nav: NavItem[]
  navLabel?: string
}

export default function Sidebar({ world, role, status, nav, navLabel }: SidebarProps) {
  const pathname = usePathname()
  const hash = useHash()
  // With no matching hash, the first section is the open one.
  const activeHash = nav.some((item) => item.href === hash) ? hash : nav[0]?.href
  const worldHref = site.worlds.find((w) => w.key === world)?.href ?? '/'

  function isActive(href: string) {
    if (href.startsWith('#')) return href === activeHash
    return href === '/' ? pathname === '/' : pathname.startsWith(href)
  }

  return (
    <aside className={s.sidebar}>
      <div className={s.identity}>
        {nav[0]?.href.startsWith('#') ? (
          // A soft navigation would drop the hash without firing hashchange.
          <a href={worldHref} className={`plain-link ${s.name}`}>{site.name}</a>
        ) : (
          <Link href={worldHref} className={`plain-link ${s.name}`}>{site.name}</Link>
        )}
        <div className={s.role}>
          {role}
        </div>
      </div>

      <div className={s.status}>
        {status && <StatusBadge label={status} />}
        <LocalTime />
      </div>

      <nav className={s.worlds} aria-label="Worlds">
        <div className={s.label}>worlds</div>
        {site.worlds.map((w) => {
          if (w.key === world) {
            return <span key={w.key} className={s.world} aria-current="true">{w.label}</span>
          }
          if (w.soon || !w.href) {
            return <span key={w.key} className={s.world} data-soon="true">{w.label} <small>soon</small></span>
          }
          // Each world has its own root layout (later its own subdomain), so this is a full page load.
          return <a key={w.key} href={w.href} className={`plain-link ${s.world}`}>{w.label}</a>
        })}
      </nav>

      {nav.length > 0 && <nav className={s.nav} aria-label="Main">
        {navLabel && <div className={s.label}>{navLabel}</div>}
        {nav.map((item) => {
          const active = isActive(item.href)
          return item.href.startsWith('#') ? (
            <a key={item.href} href={item.href} className="side-link" data-active={active} aria-current={active ? 'true' : undefined}>
              {item.label}
            </a>
          ) : (
            <Link key={item.href} href={item.href} className="side-link" data-active={active}>
              {item.label}
            </Link>
          )
        })}
      </nav>}

      <div className={s.footer}>
        <div className={s.copy}><CopyEmail /></div>
        <div className={s.toggle}><ThemeToggle /></div>
      </div>
    </aside>
  )
}
