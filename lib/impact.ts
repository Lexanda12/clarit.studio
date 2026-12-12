export interface ImpactFile {
  /** Used as the URL hash. */
  id: string
  name: string
  title: string
  meta: string
  body: string
  links: { label: string; href: string }[]
  tags: string[]
}

// Pile order, top first.
const files: ImpactFile[] = [
  {
    id: 'petros',
    name: 'petros',
    title: 'Petros',
    meta: 'Founder · Dec 2025 — now',
    body: 'An initiative that shows up for ICU patients and their families: gifts and care for families, physiotherapy sponsorship, equipment and volunteers.',
    links: [
      { label: 'joinpetros.org', href: 'https://joinpetros.org' },
      { label: 'watch the film', href: 'https://youtu.be/5ayJZN_pP0M' },
      { label: 'launch', href: 'https://youtu.be/efwtAW3Kv7U' },
    ],
    tags: ['health', 'community'],
  },
  {
    id: 'bloom',
    name: 'project-bloom',
    title: 'Project Bloom',
    meta: 'Founder, design engineer · 2026 · V1 live',
    body: 'Breast health navigation for Nigerian women: from knowing your risk to finding where to get screened.',
    links: [{ label: 'projectbloom.vercel.app', href: 'https://projectbloom.vercel.app' }],
    tags: ['health'],
  },
  {
    id: 'home-connect',
    name: 'home-connect',
    title: 'Home Connect',
    meta: 'Founder · now building',
    body: 'Extends Sunday school into the week, so children and parents keep learning at home. Pitched at the Fusion Hack.',
    links: [{ label: 'watch the pitch', href: 'https://drive.google.com/file/d/1IbP1HDFkGoBofQhyXf4TUZKLdBCbYRBt/view' }],
    tags: ['faith', 'education'],
  },
  {
    id: 'cogsayr-summit',
    name: 'cogsayr-summit',
    title: 'CoGSAYR Africa Summit 2026',
    meta: 'Design Manager, Local Organising Committee · Lagos',
    body: 'The first continental gathering of genomics students and young researchers in Africa, with 200+ scientists and experts advancing genomics and bioinformatics.',
    links: [
      {
        label: 'read about it',
        href: 'https://bioinformaticsinstitute.africa/2026/01/31/strengthening-africas-genomics-ecosystem-abi-at-the-cogsayr-africa-summit-2026/',
      },
    ],
    tags: ['genomics', 'community'],
  },
  {
    id: 'communities',
    name: 'communities',
    title: 'Tech communities',
    meta: 'Campus lead · Ingressive for Good (I4G) and Google Developer Student Clubs · DevFest 2022, 2023',
    body: 'Started and led campus tech communities for 700+ medical students: events, workshops and mentoring that brought health and technology together.',
    links: [],
    tags: ['education', 'community'],
  },
]

export const impact = {
  label: 'Impact',
  status: 'Touching lives',
  vision: 'Showing up for people where care falls short.',
  branch: { lead: 'starting with ', focus: 'ICU families', status: 'now' },
  why: "2016, months in ICU. I know what families need when care isn't enough.",
  areas: 'health · community · faith · education',
  getInvolved: { label: 'joinpetros.org', href: 'https://joinpetros.org' },
  files,
}
