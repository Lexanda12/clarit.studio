export interface Stat {
  value: string
  label: string
}

export interface Project {
  slug: string
  title: string
  descriptor: string
  metric?: string
  role: string
  year: string
  problem: string
  built: string
  challenge: string
  traction?: Stat[]
  recognition?: string[]
  stack: string[]
  live?: string
  github?: string
  codeOnRequest?: boolean
}

export const projects: Project[] = [
  {
    slug: 'precision',
    title: 'Precision',
    descriptor: 'Dermatology care platform',
    metric: '500+ users',
    role: 'Founder · design and engineering',
    year: '2024 — now',
    problem:
      'Dermatology access in Nigeria is broken. Patients wait weeks for appointments, and dermatologists have no tools to manage consultations at scale.',
    built:
      'A two-sided PWA. Patients scan their skin with AI, book a dermatologist and pay online. Clinics manage bookings, patient pipelines, follow-ups and revenue from one dashboard. Designed and built solo.',
    challenge:
      'Unreliable internet. I built it offline-first with IndexedDB and background sync, so patients can submit cases on 2G and doctors get them when the connection returns. Follow-ups run automatically on Inngest, with SMS via Termii and email via Resend.',
    traction: [
      { value: '500+', label: 'users' },
      { value: '25+', label: 'consultations' },
      { value: '300+', label: 'AI skin scans' },
      { value: '15+', label: 'dermatologists and clinics, 9 cities' },
    ],
    recognition: [
      '$3,000+ equity-free funding from Meta, Nithub, TechCabal Moonshot, Brave and OFO',
      'First Runner-Up, Nithub Innovation Fair 2026',
      'One of three winning teams, Hack4Health by Meta and Nithub (2025)',
      'Paystack SMB Launchpad, Cohort 1',
      'Nithub Accelerator 2026 · Brave Fellowship 2025 · TechCabal Moonshot · OFO Founder Fellowship',
    ],
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Neon', 'Claude + Gemini vision', 'Paystack', 'IndexedDB', 'Inngest', 'Termii', 'Resend', 'Vercel'],
    live: 'https://app.tryprecisioncare.com',
    codeOnRequest: true,
  },
]
