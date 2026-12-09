export interface Stat {
  value: string
  label: string
}

export interface Project {
  slug: string
  title: string
  descriptor: string
  metric?: string
  live_now?: boolean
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
  extraLinks?: { label: string; href: string }[]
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
      'Top 20, TechCabal Battlefield at Moonshot 2025',
      'First Runner-Up, Nithub Innovation Fair 2026',
      '2nd Runner-Up of 10 teams, Nithub × Meta Hack for Health 2025',
      'Paystack SMB Launchpad, Cohort 1',
    ],
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Neon', 'Claude + Gemini vision', 'Paystack', 'IndexedDB', 'Inngest', 'Termii', 'Resend', 'Vercel'],
    live: 'https://app.tryprecisioncare.com',
    github: 'https://github.com/Lexanda12/Precision-PWA',
    codeOnRequest: true,
  },
  {
    slug: 'petros',
    title: 'Petros',
    descriptor: 'ICU patient support platform',
    metric: 'Launched Nov 2026',
    role: 'Founder · design and engineering',
    year: '2026 — now',
    problem:
      'ICU families run out of money before patients run out of fight. One injection can cost ₦580,000, and one piece of ICU equipment up to ₦25 million. Help often arrives too late.',
    built:
      'The platform behind the project: the website and story, a branded support form that writes straight to Google Sheets, and a multi-brand gift page where purchases from partner brands send part of each order to urgent ICU care. Designed and built solo.',
    challenge:
      'Making giving specific. Instead of "support ICU care", people pick one clear way to help: donate equipment, sponsor a month of care, give, volunteer or partner. Partner links carry UTM tags, so each brand can see the orders Petros sends them. The goal: 10 partner ICUs and 5,000 patients in five years.',
    stack: ['Next.js', 'TypeScript', 'Vercel', 'Google Sheets + Apps Script', 'Vercel Analytics', 'Figma'],
    live: 'https://joinpetros.org',
    github: 'https://github.com/Lexanda12/therockicu.org',
    extraLinks: [
      { label: 'film', href: 'https://youtu.be/5ayJZN_pP0M' },
      { label: 'launch', href: 'https://youtu.be/efwtAW3Kv7U' },
    ],
  },
  {
    slug: 'bloom',
    title: 'Project Bloom',
    descriptor: 'Breast screening navigation PWA',
    metric: 'V1 live',
    role: 'Product design and engineering',
    year: '2026',
    problem:
      'Many Nigerian women know they should get a breast screening and still don\'t go. The barrier usually isn\'t awareness. It\'s not knowing what will happen when they walk in.',
    built:
      'A mobile-first PWA that turns that fear into a plan: a plain-language walkthrough of what happens at a screening, a clinic finder by state, and a referral summary she can save to her phone and bring along. No sign-up, and her information stays on her phone.',
    challenge:
      'Designing for a 55-year-old woman in Ibadan on a budget Android and patchy data. One action per screen, large type, and a page that names her fear before asking her for anything. I ran six product-framing questions before any design work, and they set the V1 scope at three screens.',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PWA', 'Vercel'],
    live: 'https://projectbloom.vercel.app',
    github: 'https://github.com/Lexanda12/project-bloom',
  },
  {
    slug: 'hdverse',
    title: 'HD Verse',
    descriptor: 'Creative IP platform for African music',
    metric: 'Part-time CTO',
    role: 'Part-time CTO · architecture and build',
    year: '2025 — 2026',
    problem:
      'Nigerian producers send beats over WhatsApp and get them stolen, with no fast way to prove they made them. Copyright registration is slow and manual, and AI training on scraped music makes it worse.',
    built:
      'A platform where a creator uploads a track and gets a timestamped ownership certificate in minutes: a SHA-256 hash, a trusted RFC 3161 timestamp, an ISRC code and a shareable PDF with a public verification page. Around it: identity checks, payments, split sheets for collaborators and distribution to streaming platforms.',
    challenge:
      'Making the proof hold up. Every upload runs through a queue of background jobs: hash, timestamp, ISRC, certificate, then ACRCloud audio fingerprinting, so the same track can\'t be registered twice and reused copies can be flagged.',
    stack: ['TypeScript', 'React + Vite', 'Node.js + Express', 'PostgreSQL + Prisma', 'Redis + BullMQ', 'AWS S3', 'ACRCloud', 'Flutterwave', 'Smile Identity', 'Railway', 'Vercel'],
    github: 'https://github.com/Lexanda12/hdverse',
  },
  {
    slug: 'amc',
    title: 'AMC',
    descriptor: 'Website for an aesthetic medicine clinic',
    metric: 'Client work',
    role: 'Design and front-end build',
    year: '2026',
    problem:
      'The Aesthetic Medicine Central, a doctor-led skin clinic in Lagos, needed a site that feels as considered as the care: clear services, an easy way to book, and room for products and education.',
    built:
      'A fast, hand-coded clinic site: services, a product catalogue, an about page, a blog and an appointment request flow, with a mobile nav and scroll reveals that switch off for reduced-motion users.',
    challenge:
      'Trust before booking. The page walks patients through what happens, from request to consultation, plan and follow-up, so the first visit feels known before they ask for it.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Vercel'],
    live: 'https://amc-clinic.vercel.app',
    github: 'https://github.com/Lexanda12/AMC-',
  },
  {
    slug: 'home-connect',
    title: 'Home Connect',
    descriptor: 'Sunday school, carried into the week',
    metric: 'Now building',
    live_now: true,
    role: 'Product design and engineering',
    year: '2026 — now',
    problem:
      'Children get a memory verse or a small task at Sunday school, then nothing for six days. They forget, and parents often do not know what was asked.',
    built:
      'In progress: a mobile-first PWA where teachers set up to three weekly activities, parents get reminders on WhatsApp and web push, children tick off what they did, and teachers see progress before next Sunday. Pilot: one church in Nigeria, 2–3 classes, 8 weeks. Pitched at the Fusion Hack.',
    challenge:
      'Using AI safely around children. An assistant drafts the week\'s verse, reading and task from the lesson topic, a teacher approves every word, and AI never talks to children or sees child data.',
    stack: ['Next.js', 'TypeScript', 'Supabase', 'Claude API', 'WhatsApp Cloud API', 'PWA', 'Vercel'],
    github: 'https://github.com/Lexanda12/home-connect',
    extraLinks: [
      { label: 'watch the pitch', href: 'https://drive.google.com/file/d/1IbP1HDFkGoBofQhyXf4TUZKLdBCbYRBt/view' },
    ],
  },
]
