'use client'

import { deskCards, research } from '@/lib/research'
import { site } from '@/lib/site'
import Sidebar from './Sidebar'
import type { SidebarProps } from './Sidebar'
import RightPanel from './RightPanel'
import type { PanelItem } from './RightPanel'
import AskMe from './AskMe'

type ShellWorld = 'design' | 'research'

const sidebars: Record<ShellWorld, SidebarProps> = {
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
}

const panels: Record<ShellWorld, PanelItem[]> = {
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
