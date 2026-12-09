'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { site } from '@/lib/site'
import StatusBadge from './StatusBadge'
import LocalTime from './LocalTime'
import CopyEmail from './CopyEmail'
import ThemeToggle from './ThemeToggle'

const nav = [
  { href: '/', label: 'Index' },
  { href: '/about', label: 'About' },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside
      style={{
        width: 'var(--sidebar-width)',
        height: '100vh',
        position: 'fixed',
        top: 0,
        left: 0,
        backgroundColor: 'var(--bg-sidebar)',
        borderRight: '1px solid var(--border)',
        display: 'flex',
        flexDirection: 'column',
        padding: '24px 0',
        zIndex: 50,
      }}
    >
      <div style={{ padding: '0 20px 16px' }}>
        <Link href="/" className="plain-link" style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text-primary)' }}>
          {site.name}
        </Link>
        <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '2px' }}>
          {site.role}
        </div>
      </div>

      <div style={{ padding: '0 20px 20px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
        <StatusBadge />
        <LocalTime />
      </div>

      <nav style={{ padding: '12px 0', borderTop: '1px solid var(--border)', flex: 1 }}>
        {nav.map((item) => {
          const active = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href)
          return (
            <Link key={item.href} href={item.href} className="side-link" data-active={active}>
              {item.label}
            </Link>
          )
        })}
      </nav>

      <div style={{ padding: '16px 20px 0', borderTop: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <CopyEmail />
        <ThemeToggle />
      </div>
    </aside>
  )
}
