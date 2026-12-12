import { impact } from './impact'
import { projects } from './projects'
import { research } from './research'
import type { World } from './site'

export interface Door {
  /** Path and link come from the matching entry in site.worlds. */
  world: World['key']
  line: string
  meta?: string
  /** Shows the research branch line ("starting with skin health · now") as the meta. */
  branch?: { lead: string; focus: string }
  footerLeft: string
  footerRight: string
}

export const homeRole = 'Design engineer, founder, researcher'
export const homeStatus = 'Open to work'

export const homePanel = {
  now: 'Building Precision · open to design engineer roles',
  location: 'Lagos · remote worldwide',
}

export const home = {
  headline: 'I design, build and research care that fits people.',
  intro: 'Design engineer, founder and researcher in Lagos. Three worlds, one thread: making health and products work for the people using them.',
}

export const doors: Door[] = [
  {
    world: 'design',
    line: 'Design engineer. From Figma to production.',
    meta: '6 years · fintech, edtech, healthtech, SaaS',
    footerLeft: `${projects.length} projects`,
    footerRight: 'design.eniolaalex.com',
  },
  {
    world: 'research',
    line: 'Advancing precision medicine in Africa.',
    branch: research.branch.now,
    footerLeft: `${research.works.length} works`,
    footerRight: 'research.eniolaalex.com',
  },
  {
    world: 'impact',
    line: 'Petros and work for people and communities.',
    footerLeft: `${impact.files.length} files`,
    footerRight: 'impact.eniolaalex.com',
  },
]
