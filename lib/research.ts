import type { World } from './site'

export type Lens = 'pharmacology' | 'genomics' | 'skin health' | 'technology'
export type LensFilter = 'all' | 'publications' | Lens
export type WorkStatus =
  | 'published' | 'preprint' | 'in progress' | 'completed' | 'project'
  | 'live' | 'proposal' | 'role' | 'vision' | 'venture' | 'essay' | 'talk'

export interface Work {
  title: string
  meta: string
  status: WorkStatus
  lenses: Lens[]
  link?: string
}

export interface RoadmapItem {
  when: 'now' | 'next' | 'later'
  title: string
  body: string
}

export interface Note {
  date: string
  outlet?: string
  title: string
  body: string
  link?: string
}

export interface ResearchStat {
  value: string
  label: string
}

export interface Person {
  text: string
  world?: World['key']
}

export const lensFilters: LensFilter[] = ['all', 'publications', 'pharmacology', 'genomics', 'skin health', 'technology']

const works: Work[] = [
  {
    title: 'Evolutionary insight into global multidrug-resistant S. aureus strains isolated from blood',
    meta: '16S rRNA comparative study · IRE Journals, vol. 9 (7), 2026 · second author',
    status: 'published',
    lenses: ['genomics', 'pharmacology'],
    link: 'https://www.irejournals.com/paper-details/1713894',
  },
  {
    title: 'In-silico evaluation of matrix gene RT-PCR primer and probe binding site stability in Influenza A (H5N1)',
    meta: 'Preprint, Research Square · under review',
    status: 'preprint',
    lenses: ['genomics'],
    link: 'https://doi.org/10.21203/rs.3.rs-10809207/v1',
  },
  {
    title: 'Smart Bili-wrapper: a low-cost phototherapy device for low-resource settings',
    meta: 'CMBES Proceedings, vol. 46, 2024 · BMES 2023 poster I-331 · last author',
    status: 'published',
    lenses: ['technology'],
    link: 'https://proceedings.cmbes.ca/index.php/proceedings/article/view/1062',
  },
  {
    title: 'Cytochrome P450 enzymes: genetic variability and drug metabolism in Nigerian populations',
    meta: 'Study',
    status: 'in progress',
    lenses: ['pharmacology', 'genomics'],
  },
  {
    title: 'Knowledge, attitude and practice of nurses in South West Nigeria towards adverse drug reaction reporting',
    meta: 'B.Sc. dissertation, University of Lagos, 2024 · with Prof. I. Oreagba',
    status: 'completed',
    lenses: ['pharmacology'],
  },
  {
    title: 'Drug analysis with HPLC',
    meta: 'Central Research Lab, University of Lagos · 20+ pharmaceutical samples',
    status: 'project',
    lenses: ['pharmacology'],
  },
  {
    title: 'CoGSAYR Africa',
    meta: 'Design Manager, Local Organising Committee · plenary speaker · CoGSAYR Africa Summit 2026',
    status: 'role',
    lenses: ['genomics'],
    link: 'https://bioinformaticsinstitute.africa/2026/01/31/strengthening-africas-genomics-ecosystem-abi-at-the-cogsayr-africa-summit-2026/',
  },
  {
    title: "Africa's first precision dermatology lab",
    meta: 'long-term vision · African populations are under 3% of global genomic data',
    status: 'vision',
    lenses: ['genomics', 'skin health'],
  },
  {
    title: 'Skin outcomes initiative',
    meta: '2026 · this notebook',
    status: 'in progress',
    lenses: ['skin health'],
  },
  {
    title: 'Precision',
    meta: 'dermatology care platform · 500+ users · 15+ dermatologists and clinics in 9 cities',
    status: 'live',
    lenses: ['skin health', 'technology'],
    link: 'https://tryprecisioncare.com',
  },
  {
    title: 'Precision skin health data model',
    meta: 'proposal to collect 2,000 skin data sets · Oxford Africa Conference ISF 2025',
    status: 'proposal',
    lenses: ['skin health', 'technology'],
  },
  {
    title: 'Neowel',
    meta: 'smart phototherapy device · co-founder and CMO',
    status: 'venture',
    lenses: ['technology'],
  },
  {
    title: 'Ultinatals',
    meta: 'prenatal monitoring app · biodesign project, University of Lagos',
    status: 'project',
    lenses: ['technology'],
  },
  {
    title: 'How digital wearables will improve precision in medicine',
    meta: 'essay · Medium · 2021',
    status: 'essay',
    lenses: ['technology'],
    link: 'https://alex-eniola4.medium.com/digital-wearables-307819d3d671',
  },
  {
    title: 'Health-tech',
    meta: 'essay · Medium · 2021',
    status: 'essay',
    lenses: ['technology'],
    link: 'https://alex-eniola4.medium.com/health-tech-9b6c878d0e3',
  },
  {
    title: 'The science of genomics: the one-way ticket to taking the guesswork out of your skincare routine',
    meta: 'Plenary talk · CoGSAYR Africa Summit 2026, Lagos',
    status: 'talk',
    lenses: ['genomics', 'skin health'],
    link: 'https://bioinformaticsinstitute.africa/2026/01/31/strengthening-africas-genomics-ecosystem-abi-at-the-cogsayr-africa-summit-2026/',
  },
  {
    title: 'Panelist, 10th Nigerian Society of Pharmacology Conference',
    meta: 'University of Lagos, 2025 · Outstanding Panelist Award',
    status: 'talk',
    lenses: ['pharmacology'],
  },
]

const roadmap: RoadmapItem[] = [
  {
    when: 'now',
    title: 'Measure outcomes',
    body: 'What getting better looks like, per condition, week by week.',
  },
  {
    when: 'next',
    title: 'Build the clinical dataset',
    body: 'Biology, lifestyle and environment, plus certified dermatologist insight.',
  },
  {
    when: 'later',
    title: 'Genomics',
    body: "Genetic testing to formulate skincare made for each skin's DNA: more effective, less harmful. Then biomarkers and devices for real-time health data.",
  },
]

// Newest first.
const notes: Note[] = [
  {
    date: '2026-12',
    title: 'Starting the outcomes initiative',
    body: 'Opening this notebook. First focus: define outcome markers per condition and subtype, then build a network of dermatologists and clinics to review them. Acne first, many conditions next.',
  },
  {
    date: '2021-07',
    outlet: 'Medium',
    title: 'How digital wearables will improve precision in medicine',
    body: "Early essay: wearables as digital biomarkers, so care doesn't depend on what patients remember between visits.",
    link: 'https://alex-eniola4.medium.com/digital-wearables-307819d3d671',
  },
  {
    date: '2021-07',
    outlet: 'Medium',
    title: 'Health-tech',
    body: 'Early essay: why healthcare lags in adopting technology, and how personalising care makes it work better.',
    link: 'https://alex-eniola4.medium.com/health-tech-9b6c878d0e3',
  },
]

const stats: ResearchStat[] = [
  { value: '500+', label: 'users' },
  { value: '300+', label: 'AI skin scans' },
  { value: '25+', label: 'consultations' },
  { value: '15+', label: 'dermatologists and clinics in 9 cities' },
]

const people: Person[] = [
  { text: 'Dr Isima Sobande: dermatologist, co-founder and CMO, Precision' },
  { text: '15+ partner dermatologists and clinics' },
  { text: 'B.Sc. Pharmacology, Therapeutics and Toxicology, University of Lagos' },
  { text: 'Design engineer → design.eniolaalex.com', world: 'design' },
]

export const research = {
  label: 'Research',
  vision: 'Advancing precision medicine in Africa.',
  branch: {
    now: { lead: 'starting with ', focus: 'skin health' },
    next: 'clinical dataset',
    later: 'genomics',
  },
  formula: ['pharmacology', '+ genomics', '+ skin health', '+ technology', '= care that fits African biology'],
  status: 'Notebook open',
  published: '2 papers · 1 preprint',
  focus: 'Skin outcomes',
  location: 'Lagos · Africa',
  works,
  question: {
    title: 'What should progress look like?',
    body: "Today, patients and doctors mostly judge skin treatment by feel. We're mapping what good outcomes should look like for each condition and subtype over time, starting with the 6–8 week mark, so progress can be measured, not guessed.",
    edge: "Every case adds to a clinical dataset of African skin that can't be copied.",
  },
  roadmap,
  notes,
  data: {
    title: 'What it draws on',
    stats,
    note: 'Totals only. No patient details are ever published.',
  },
  origin:
    "2016. Guillain-Barré syndrome. A coma, months in ICU, and a long recovery. I watched trial-and-error medicine fail patients around me. That's where the question started: why isn't medicine made for the person?",
  people,
}

export type CardId = 'lenses' | 'question' | 'roadmap' | 'notes' | 'data' | 'origin' | 'people'

// Pile order, top first.
export const deskCards: { id: CardId; label: string }[] = [
  { id: 'lenses', label: 'Lenses' },
  { id: 'question', label: 'Question' },
  { id: 'roadmap', label: 'Roadmap' },
  { id: 'notes', label: 'Notes' },
  { id: 'data', label: 'Data' },
  { id: 'origin', label: 'Origin' },
  { id: 'people', label: 'People' },
]

export function worksFor(lens: LensFilter): Work[] {
  if (lens === 'all') return works
  if (lens === 'publications') return works.filter((w) => w.status === 'published' || w.status === 'preprint')
  return works.filter((w) => w.lenses.includes(lens))
}
