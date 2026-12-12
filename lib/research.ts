import type { World } from './site'

export type Lens = 'pharmacology' | 'genomics' | 'skin health' | 'technology'
export type LensFilter = 'all' | Lens

export interface Work {
  title: string
  meta: string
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

export const lensFilters: LensFilter[] = ['all', 'pharmacology', 'genomics', 'skin health', 'technology']

const works: Work[] = [
  {
    title: 'Adverse drug reaction reporting among nurses in Southwestern Nigeria',
    meta: 'B.Sc. thesis · under review',
    lenses: ['pharmacology'],
  },
  {
    title: 'Drug analysis with HPLC',
    meta: 'Central Research Lab, University of Lagos',
    lenses: ['pharmacology'],
  },
  {
    title: 'CYP450 skin pilot study',
    meta: 'in progress',
    lenses: ['pharmacology', 'genomics'],
  },
  {
    title: 'CoGSAYR Africa',
    meta: 'Design Manager, LOC · spotlight talk, CoGSAYR Africa Summit 2026',
    lenses: ['genomics'],
    link: 'https://bioinformaticsinstitute.africa/2026/01/31/strengthening-africas-genomics-ecosystem-abi-at-the-cogsayr-africa-summit-2026/',
  },
  {
    title: "Africa's first precision dermatology lab",
    meta: 'long-term vision · African populations are under 3% of global genomic data',
    lenses: ['genomics', 'skin health'],
  },
  {
    title: 'Skin outcomes initiative',
    meta: '2026 · this notebook',
    lenses: ['skin health'],
  },
  {
    title: 'Precision',
    meta: 'dermatology care platform · 500+ users · 15+ dermatologists and clinics in 9 cities',
    lenses: ['skin health', 'technology'],
  },
  {
    title: 'Precision skin health data model',
    meta: 'proposal to collect 2,000 skin data sets · Oxford Africa Conference ISF 2025',
    lenses: ['skin health', 'technology'],
  },
  {
    title: 'Smart Biliwrapper',
    meta: 'Rice360 Global Health · neonatal phototherapy · co-author',
    lenses: ['technology'],
  },
  {
    title: 'Neowel',
    meta: 'smart phototherapy device · co-founder and CMO',
    lenses: ['technology'],
  },
  {
    title: 'Ultinatals',
    meta: 'prenatal monitoring app · biodesign project, University of Lagos',
    lenses: ['technology'],
  },
  {
    title: 'How digital wearables will improve precision in medicine',
    meta: 'essay · Medium · 2021',
    lenses: ['technology'],
    link: 'https://alex-eniola4.medium.com/digital-wearables-307819d3d671',
  },
  {
    title: 'Health-tech',
    meta: 'essay · Medium · 2021',
    lenses: ['technology'],
    link: 'https://alex-eniola4.medium.com/health-tech-9b6c878d0e3',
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
