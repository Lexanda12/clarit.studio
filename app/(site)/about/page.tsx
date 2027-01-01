import { site } from '@/lib/site'
import s from './about.module.css'

export const metadata = {
  title: 'About — Eniola Alex',
}

const jobs = [
  {
    role: 'Founder & Design Engineer',
    org: 'Precision Health',
    dates: '2024 — now',
    note: 'Designed and built the platform end to end: patient portal, clinic dashboard, Paystack payments and an AI skin scan with Gemini and Claude vision models. 500+ users, 15+ partner dermatologists and clinics across 9 cities.',
  },
  {
    role: 'Founder & Design Engineer',
    org: 'Clarit Studio',
    dates: '',
    note: 'Brand and product design and builds for founders, including Spiralync and The Partnership Lab.',
  },
  {
    role: 'Part-time CTO',
    org: 'HD Verse',
    dates: '2025 — 2026',
    note: 'Built an audio-fingerprinting certificate pipeline that catches duplicate uploads on a music-rights platform.',
  },
  {
    role: 'AI Design Consultant',
    org: 'Taste Lab · Remote',
    dates: '2026',
    note: '1,000+ design-quality annotations for AI training, with a 95%+ QA pass rate, and 20+ high-fidelity screens.',
  },
  {
    role: 'AI Creative',
    org: 'Project Dawn, Mercor · Remote',
    dates: '2026',
    note: 'Recorded expert UI/UX and 3D design workflows on macOS to train AI models on real creative work.',
  },
  {
    role: 'Senior Product Designer',
    org: 'Nbari',
    dates: '2024 — 2025',
    note: 'Brand and UI/UX for Afri-Kan. Designed Moonlight by Nbari, a creative education platform partnered with OAU, LAUTECH and 20+ industry leaders.',
  },
  {
    role: 'Product Designer',
    org: 'The Temple Company',
    dates: '2022 — 2024',
    note: 'Redesigned Amaze Africa: 40% better retention and 1,000+ signups in its first year.',
  },
]

const recognition = [
  '$3,000+ raised in equity-free funding for Precision, from Meta, Nithub, TechCabal Moonshot, Brave and OFO',
  'Top 20, TechCabal Battlefield at Moonshot 2025',
  'First Runner-Up, Nithub Innovation Fair 2026',
  '2nd Runner-Up of 10 teams, Nithub × Meta Hack for Health 2025',
  "Plenary speaker, CoGSAYR Africa Summit 2026: 'The science of genomics: the one-way ticket to taking the guesswork out of your skincare routine'",
  'Selected for Paystack SMB Launchpad (Cohort 1), Nithub Accelerator, Brave Fellowship, TechCabal Moonshot and OFO Founder Fellowship',
  '25 under 25, SME 100 Nigeria — Health & Skincare',
  'Africa Healthcare Innovation Fellow, Innovate Health Africa, 2025',
  'Top 5 Innovator, Futurize Africa, 2023',
  'Outstanding Panelist Award, 10th Nigerian Society of Pharmacology Conference',
]

const press = [
  { label: 'TechCabal', href: 'https://techcabal.com/2025/06/12/student-startups-solving-real-problems/' },
  { label: 'Techsoma', href: 'https://techsoma.africa/6-locally-built-digital-tools-solving-real-nigerian-problems/' },
  { label: 'Zikoko', href: 'https://www.zikoko.com/her/talk-true-how-much-sunscreen-do-we-really-need/' },
  { label: 'UNILAG', href: 'https://unilag.edu.ng/project-theia-wins-nithub-x-meta-hack-for-health-hackathon/' },
]

const speaking = [
  { title: 'TEDx CMUL', date: '2025', href: 'https://www.instagram.com/p/DI4JnftsUn_/' },
  { title: 'Design Token', date: 'Apr 2025', href: 'https://youtu.be/nb-XrrN5Awc' },
  { title: 'Live Design with me II', date: 'Apr 2025', href: 'https://youtu.be/Gtl9Q5S6PDE' },
  { title: 'Live Design with me I', date: 'Apr 2025', href: 'https://youtu.be/y-C087A5fiM' },
  { title: 'Design Excellence: My Journey as an Nbari Kinsman', date: 'Jan 2025' },
  { title: 'User Stories & Project Scoping — XRI Mentorship', date: 'Sep 2024' },
  { title: 'How to Excel in school while learning a skill or working', date: 'Oct 2023', href: 'https://drive.google.com/file/d/1K-R2i5bVwysfInhaNm-j5RLByDHyjYds/view?usp=sharing' },
  { title: 'Effective Time Management for Medical Students', date: 'Sep 2023', href: 'https://drive.google.com/file/d/17V9S153wuSzjltTsiO8WHTXYpsbwsvcg/view?usp=sharing' },
  { title: 'Advancing Medicine through XR — AR/VR Africa', date: 'May 2023' },
  { title: 'Health Solutions at Futurize Fuel Africa Hackathon', date: 'Apr 2018' },
]

const spotlight = [
  { label: 'instagram', href: 'https://www.instagram.com/eniola_alex4' },
  { label: 'x', href: 'https://x.com/alex_eniola4' },
  { label: 'linkedin', href: 'https://linkedin.com/in/eniolaalex' },
]

export default function AboutPage() {
  return (
    <div className={s.page}>
      <div className={s.intro}>
        <p>
          I&apos;m a design engineer in Lagos. I design products in Figma and build them
          in code, so what ships is what was designed.
        </p>
        <p>
          Six years across fintech, edtech, healthtech and SaaS. I&apos;ve designed
          products at The Temple Company and Nbari, led engineering as part-time CTO at
          HD Verse, and now design and build Precision, a dermatology platform with
          500+ users.
        </p>
        <p>
          I care about clear flows, honest copy, and interfaces that hold up on a cheap
          phone and a bad connection.
        </p>
      </div>

      <dl className={s.kv}>
        <div className={s.row}>
          <dt>experience</dt>
          <dd>
            <ul className={s.jobs}>
              {jobs.map((j) => (
                <li key={j.org}>
                  <div className={s.jobHead}>
                    <span className={s.jobRole}>
                      {j.role} <span className={s.jobOrg}>· {j.org}</span>
                    </span>
                    {j.dates && <span className={s.dates}>{j.dates}</span>}
                  </div>
                  <p className={s.note}>{j.note}</p>
                </li>
              ))}
            </ul>
          </dd>
        </div>

        <div className={s.row}>
          <dt>recognition</dt>
          <dd>
            <ul className={s.list}>
              {recognition.map((r) => <li key={r}>{r}</li>)}
            </ul>
          </dd>
        </div>

        <div className={s.row}>
          <dt>press</dt>
          <dd className={s.links}>
            {press.map((p) => (
              <a key={p.href} className="pill" href={p.href} target="_blank" rel="noopener noreferrer">
                {p.label} ↗
              </a>
            ))}
          </dd>
        </div>

        <div className={s.row}>
          <dt>speaking &amp; sessions</dt>
          <dd>
            <ul className={s.list}>
              {speaking.map((session) => (
                <li key={`${session.title}-${session.date}`}>
                  {session.href ? (
                    <a href={session.href} target="_blank" rel="noopener noreferrer">
                      {session.title} ↗
                    </a>
                  ) : (
                    session.title
                  )}{' '}
                  · {session.date}
                </li>
              ))}
            </ul>
          </dd>
        </div>

        <div className={s.row}>
          <dt>social media spotlight</dt>
          <dd className={s.links}>
            {spotlight.map((item) => (
              <a key={item.href} className="pill" href={item.href} target="_blank" rel="noopener noreferrer">
                {item.label} ↗
              </a>
            ))}
          </dd>
        </div>

        <div className={s.row}>
          <dt>education</dt>
          <dd>
            <ul className={s.list}>
              <li><b>Sutardja Center for Entrepreneurship & Technology (SCET)</b>, UC Berkeley · Jan – Mar 2026</li>
              <li><b>B.Sc. Pharmacology</b> · University of Lagos</li>
            </ul>
          </dd>
        </div>

        <div className={s.row}>
          <dt>contact</dt>
          <dd className={s.links}>
            <a className="pill" href={`mailto:${site.email}`}>email ↗</a>
            <a className="pill" href={site.links.github} target="_blank" rel="noopener noreferrer">github ↗</a>
            <a className="pill" href={site.links.linkedin} target="_blank" rel="noopener noreferrer">linkedin ↗</a>
          </dd>
        </div>
      </dl>
    </div>
  )
}
