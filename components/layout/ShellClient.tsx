'use client'

import { site } from '@/lib/site'
import Sidebar from './Sidebar'
import RightPanel from './RightPanel'
import AskMe from './AskMe'

const homeRightPanel = [
  { label: 'Availability', value: site.available ? 'Open to remote roles' : 'Not available' },
  { label: 'Location', value: 'Lagos, Nigeria · Remote worldwide' },
  { label: 'Focus', value: ['Product design', 'Front-end engineering', 'Design systems'] },
  { label: 'Contact', value: site.email, isLink: true, href: `mailto:${site.email}` },
  { label: 'GitHub', value: 'Lexanda12', isLink: true, href: site.links.github },
  { label: 'LinkedIn', value: 'eniolaalex', isLink: true, href: site.links.linkedin },
]

export default function ShellClient() {
  return (
    <>
      <Sidebar />
      <RightPanel items={homeRightPanel} />
      <AskMe />
    </>
  )
}
