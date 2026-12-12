'use client'

import { homePanel, homeRole, homeStatus } from '@/lib/home'
import { impact } from '@/lib/impact'
import { deskCards, research } from '@/lib/research'
import { site } from '@/lib/site'
import Sidebar from './Sidebar'
import type { SidebarProps } from './Sidebar'
import RightPanel from './RightPanel'
import type { PanelItem } from './RightPanel'
import AskMe from './AskMe'

type ShellWorld = 'home' | 'design' | 'research' | 'impact'

const sidebars: Record<ShellWorld, SidebarProps> = {
  home: {
    world: 'home',
    role: homeRole,
    status: site.available ? homeStatus : null,
    nav: [],
  },
  design: {
    world: 'design',
    role: site.role,
    status: site.available ? 'Available for work' : null,
    nav: [
      { href: '/', label: 'Index' },
      { href: '/about', label: 'About' },
    ],
  },
  research: {
    world: 'research',
    role: research.label,
    status: research.status,
    navLabel: 'notebook',
    nav: deskCards.map((c) => ({ href: `#${c.id}`, label: c.label })),
  },
  impact: {
    world: 'impact',
    role: impact.label,
    status: impact.status,
    navLabel: 'files',
    nav: impact.files.map((f) => ({ href: `#${f.id}`, label: f.name })),
  },
}

const panels: Record<ShellWorld, PanelItem[]> = {
  home: [
    { label: 'now', value: homePanel.now },
    { label: 'location', value: homePanel.location },
    { label: 'contact', value: site.email, isLink: true, href: `mailto:${site.email}` },
    {
      label: 'elsewhere',
      links: [
        { label: 'GitHub', href: site.links.github },
        { label: 'LinkedIn', href: site.links.linkedin },
        { label: 'X', href: site.links.x },
        { label: 'Medium', href: site.links.medium },
      ],
    },
  ],
  design: [
    { label: 'Availability', value: site.available ? 'Open to remote roles' : 'Not available' },
    { label: 'Location', value: 'Lagos, Nigeria · Remote worldwide' },
    { label: 'Focus', value: ['Product design', 'Front-end engineering', 'Design systems'] },
    { label: 'Contact', value: site.email, isLink: true, href: `mailto:${site.email}` },
    { label: 'GitHub', value: 'Lexanda12', isLink: true, href: site.links.github },
    { label: 'LinkedIn', value: 'eniolaalex', isLink: true, href: site.links.linkedin },
  ],
  research: [
    { label: 'formula', value: research.formula, highlightLast: true },
    { label: 'published', value: research.published },
    { label: 'focus', value: research.focus },
    { label: 'location', value: research.location },
    { label: 'contact', value: site.email, isLink: true, href: `mailto:${site.email}` },
    {
      label: 'elsewhere',
      links: [
        { label: 'Medium', href: site.links.medium },
        { label: 'LinkedIn', href: site.links.linkedin },
      ],
    },
  ],
  impact: [
    { label: 'why', value: impact.why },
    { label: 'areas', value: impact.areas },
    { label: 'get involved', value: impact.getInvolved.label, isLink: true, href: impact.getInvolved.href },
    { label: 'contact', value: site.email, isLink: true, href: `mailto:${site.email}` },
  ],
}

export default function ShellClient({ world = 'design' }: { world?: ShellWorld }) {
  return (
    <>
      <Sidebar {...sidebars[world]} />
      <RightPanel items={panels[world]} />
      {world === 'design' && <AskMe />}
    </>
  )
}
