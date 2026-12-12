export interface Faq {
  id: string
  question: string
  keywords: string[]
  answer: string
  starter?: boolean
}

export const FALLBACK =
  "I don't have that one yet. Ask Alex directly, he'd be happy to answer."

export const faqs: Faq[] = [
  {
    id: 'who',
    question: 'Who is Alex?',
    starter: true,
    keywords: ['who', 'about', 'alex', 'eniola', 'yourself', 'background', 'introduce', 'summary'],
    answer:
      'Eniola Alex (Alex) is a design engineer in Lagos with six years across fintech, edtech, healthtech and SaaS. He designs in Figma and builds in code, so what ships matches what was designed.',
  },
  {
    id: 'available',
    question: 'Is he open to work?',
    starter: true,
    keywords: ['open', 'available', 'availability', 'hire', 'hiring', 'job', 'role', 'roles', 'work with', 'looking', 'opportunity', 'opportunities'],
    answer:
      'Yes. Alex is open to Design Engineer roles in any industry: full-time, freelance or contract, remote or with relocation. Email is the fastest way to reach him.',
  },
  {
    id: 'freelance',
    question: 'Does he do freelance or contract work?',
    keywords: ['freelance', 'contract', 'contractor', 'part time', 'part-time', 'project basis', 'consulting', 'gig'],
    answer:
      'Yes. Alex takes freelance and contract work as well as full-time roles. Send a short brief by email and he will get back to you.',
  },
  {
    id: 'relocation',
    question: 'Is he open to relocation?',
    keywords: ['relocate', 'relocation', 'move', 'onsite', 'on-site', 'office', 'visa', 'hybrid', 'remote'],
    answer:
      'Yes. Alex works remotely today from Lagos and is also open to relocating for the right role.',
  },
  {
    id: 'stack',
    question: "What's his stack?",
    starter: true,
    keywords: ['stack', 'tech', 'technologies', 'tools', 'languages', 'framework', 'frameworks', 'react', 'next', 'nextjs', 'next.js', 'typescript', 'tailwind', 'node', 'database', 'figma'],
    answer:
      'TypeScript, React, Next.js, Tailwind and Node.js, with PostgreSQL (Neon, Supabase, Prisma), deployed on Vercel and Railway. Design in Figma. For AI features he has worked with Claude and Gemini vision models.',
  },
  {
    id: 'precision',
    question: 'Tell me about Precision',
    starter: true,
    keywords: ['precision', 'dermatology', 'skin', 'skincare', 'health', 'healthtech', 'startup', 'founder'],
    answer:
      'Precision is a dermatology care platform Alex founded, designed and built solo: a patient portal, a clinic dashboard, Paystack payments and an AI skin scan. It has 500+ users and 15+ partner dermatologists and clinics across 9 cities.',
  },
  {
    id: 'ai',
    question: 'Has he worked with AI?',
    keywords: ['ai', 'artificial intelligence', 'machine learning', 'ml', 'llm', 'claude', 'gemini', 'gpt', 'model', 'models', 'vision'],
    answer:
      'Yes. He built the AI skin scan in Precision with Claude and Gemini vision models, did 1,000+ design-quality annotations for AI training at Taste Lab (95%+ QA pass rate), and recorded expert UI/UX and 3D workflows to train AI models on Mercor\'s Project Dawn.',
  },
  {
    id: 'lead',
    question: 'Has he led engineering?',
    keywords: ['lead', 'led', 'leadership', 'cto', 'manage', 'managed', 'architecture', 'architect', 'senior', 'team'],
    answer:
      'Yes. As part-time CTO at HD Verse (2025–2026), Alex architected the ownership-certificate pipeline for a music-rights platform: file hashing, trusted timestamps, ISRC codes and audio fingerprinting through background job queues.',
  },
  {
    id: 'offline',
    question: 'Can he build for slow networks?',
    keywords: ['offline', 'slow', 'network', 'bandwidth', 'connection', 'performance', 'pwa', 'mobile', 'low-end', 'emerging'],
    answer:
      'Yes. Precision is offline-first, using IndexedDB and background sync so patients can submit cases on 2G. Project Bloom is designed for patchy data and budget Android phones.',
  },
  {
    id: 'experience',
    question: 'Where has he worked?',
    keywords: ['worked', 'experience', 'companies', 'company', 'previous', 'past', 'career', 'employer', 'cv', 'resume'],
    answer:
      'The Temple Company (redesigned Amaze Africa: 40% better retention, 1,000+ signups in year one), Nbari, HD Verse, Taste Lab, Mercor, and his own studio, Clarit, alongside founding Precision.',
  },
  {
    id: 'recognition',
    question: 'Any recognition?',
    keywords: ['award', 'awards', 'recognition', 'won', 'win', 'funding', 'raised', 'press', 'featured', 'achievements'],
    answer:
      '$3,000+ in equity-free funding for Precision, Top 20 at TechCabal Battlefield 2025, First Runner-Up at the Nithub Innovation Fair 2026, and features in TechCabal, Techsoma and Zikoko.',
  },
  {
    id: 'education',
    question: 'What did he study?',
    keywords: ['education', 'study', 'studied', 'degree', 'university', 'school', 'pharmacology', 'berkeley', 'unilag'],
    answer:
      'A B.Sc. in Pharmacology from the University of Lagos, and the Sutardja Center for Entrepreneurship & Technology (SCET) programme at UC Berkeley.',
  },
  {
    id: 'timezone',
    question: 'What time zone is he in?',
    keywords: ['time zone', 'timezone', 'location', 'based', 'where', 'lagos', 'nigeria', 'overlap', 'hours'],
    answer:
      'Lagos, Nigeria: WAT (UTC+1). That gives a full working-day overlap with Europe and the mornings with the US East Coast.',
  },
  {
    id: 'code',
    question: 'Can I see his code?',
    keywords: ['code', 'github', 'repo', 'repos', 'repository', 'source', 'open source'],
    answer:
      'His GitHub is github.com/Lexanda12. Project Bloom, Petros and HD Verse are linked from the home page, and Precision\'s code can be shared on request.',
  },
  {
    id: 'petros',
    question: "What's Petros?",
    keywords: ['petros', 'icu', 'charity', 'nonprofit', 'impact', 'social'],
    answer:
      'Petros is an ICU support platform Alex founded after his own long stay in an ICU. It helps patients get urgent equipment, medication and care on time.',
  },
  {
    id: 'rates',
    question: 'What are his rates?',
    keywords: ['rate', 'rates', 'salary', 'pay', 'price', 'pricing', 'cost', 'budget', 'compensation', 'charge'],
    answer:
      "That's best discussed directly. Send Alex a short note about the role or project by email.",
  },
]

function normalize(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9+#.\s-]/g, ' ').replace(/\s+/g, ' ').trim()
}

export function findAnswer(input: string): Faq | null {
  const text = ` ${normalize(input)} `
  let best: Faq | null = null
  let bestScore = 0
  for (const f of faqs) {
    let score = 0
    for (const k of f.keywords) {
      if (text.includes(` ${k} `)) score += k.includes(' ') ? 2 : 1
    }
    if (score > bestScore) {
      best = f
      bestScore = score
    }
  }
  return bestScore > 0 ? best : null
}
