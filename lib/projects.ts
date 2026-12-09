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
  traction?: string[]
  stack: string[]
  live?: string
  github?: string
}

export const projects: Project[] = [
  {
    slug: 'precision',
    title: 'Precision',
    descriptor: 'Dermatology care platform',
    metric: '400+ patients',
    role: 'Founder · design and engineering',
    year: '2024 — now',
    problem:
      'Dermatology access in Nigeria is broken. Patients wait weeks for appointments, and dermatologists have no tools to manage consultations at scale.',
    built:
      'A two-sided PWA. Patients scan their skin with AI, book a dermatologist and pay online. Clinics manage bookings, patient pipelines, follow-ups and revenue from one dashboard. Designed and built solo.',
    challenge:
      'Unreliable internet. I built it offline-first with IndexedDB and background sync, so patients can submit cases on 2G and doctors get them when the connection returns. Follow-ups run automatically on Inngest, with SMS via Termii and email via Resend.',
    traction: ['400+ patients', '18 paid consultations', '9 partnered dermatologists', '100% satisfaction'],
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Neon', 'Claude + Gemini vision', 'Paystack', 'IndexedDB', 'Inngest', 'Termii', 'Resend', 'Vercel'],
    live: 'https://app.tryprecisioncare.com',
  },
]
