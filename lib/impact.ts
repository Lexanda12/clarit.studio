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
    body: "A pooled fund that finds urgent patient needs in ICUs, verifies them with clinical staff, and mobilises support so care isn't delayed. Supported our first patient and partnered with Lagos University Teaching Hospital. Five-year target: 5,000 funded patient needs across 10+ partner ICUs.",
    links: [
      { label: 'joinpetros.org', href: 'https://joinpetros.org' },
      { label: 'watch the film', href: 'https://youtu.be/5ayJZN_pP0M' },
      { label: 'launch', href: 'https://youtu.be/efwtAW3Kv7U' },
    ],
    tags: ['health', 'community'],
  },
  {
    id: 'peoples-praxis',
    name: 'peoples-praxis',
    title: 'Peoples-Praxis',
    meta: 'Design Engineer (Volunteer) · UK public health charity (No. 1197471) · 2026 — now',
    body: 'A remote mentoring programme pairing experienced public health professionals with early-career researchers, mostly in the Global South. Reaches 30+ countries with 100+ mentoring relationships. I co-built its new website with one other engineer, replacing a site nobody could maintain, and have led the technical work since it went live in August 2026: verifiable QR certificates for three courses, course application capture, hosting migration and secure website email.',
    links: [{ label: 'peoples-praxis.org', href: 'https://www.peoples-praxis.org' }],
    tags: ['health', 'education', 'community'],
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
    meta: 'Design Manager, Local Organising Committee · Aug 2025 – Jan 2026',
    body: 'The first continental gathering of genomics students and young researchers in Africa, with 200+ scientists and experts advancing genomics and bioinformatics. Led branding and assets for the inaugural summit.',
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
    meta: 'Campus Lead · Google Developer Student Clubs and Ingressive for Good · College of Medicine, UNILAG · 2022–2023',
    body: 'Grew the campus tech community to 700+ medical students and hosted 3 events with 1,000+ attendees, bringing health and technology together.',
    links: [],
    tags: ['education', 'community'],
  },
  {
    id: 'student-leadership',
    name: 'student-leadership',
    title: 'Student leadership',
    meta: 'Public Relations Officer, NIPSA National · Co-Design Lead, COMPSSA Editorial Board, UNILAG · 2021–2024',
    body: "Wrote and distributed 15+ announcements and designed event materials for the national pharmacology students' association. Created the COMPSSA Editorial Board's visual identity: logo, flyer templates and publication layouts across three editions.",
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
