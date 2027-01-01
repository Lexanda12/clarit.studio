export const metadata = {
  title: 'About — Eniola Alex',
}

const speakingSessions = [
  {
    title: 'TEDx CMUL',
    date: '2025',
    href: 'https://www.instagram.com/p/DI4JnftsUn_/',
  },
  {
    title: 'Design Token',
    date: 'Apr 2025',
    href: 'https://youtu.be/nb-XrrN5Awc',
  },
  {
    title: 'Live Design with me II',
    date: 'Apr 2025',
    href: 'https://youtu.be/Gtl9Q5S6PDE',
  },
  {
    title: 'Live Design with me I',
    date: 'Apr 2025',
    href: 'https://youtu.be/y-C087A5fiM',
  },
  {
    title: 'Design Excellence: My Journey as an Nbari Kinsman',
    date: 'Jan 2025',
  },
  {
    title: 'User Stories & Project Scoping — XRI Mentorship',
    date: 'Sep 2024',
  },
  {
    title: 'How to Excel in school while learning a skill or working',
    date: 'Oct 2023',
    href: 'https://drive.google.com/file/d/1K-R2i5bVwysfInhaNm-j5RLByDHyjYds/view?usp=sharing',
  },
  {
    title: 'Effective Time Management for Medical Students',
    date: 'Sep 2023',
    href: 'https://drive.google.com/file/d/17V9S153wuSzjltTsiO8WHTXYpsbwsvcg/view?usp=sharing',
  },
  {
    title: 'Advancing Medicine through XR — AR/VR Africa',
    date: 'May 2023',
  },
  {
    title: 'Health Solutions at Futurize Fuel Africa Hackathon',
    date: 'Apr 2018',
  },
]

const spotlights = [
  {
    label: 'Instagram ↗',
    href: 'https://www.instagram.com/eniola_alex4',
  },
  {
    label: 'X ↗',
    href: 'https://x.com/alex_eniola4',
  },
  {
    label: 'LinkedIn ↗',
    href: 'https://linkedin.com/in/eniolaalex',
  },
]

function SectionHeading({ children }: { children: string }) {
  return (
    <div
      style={{
        fontSize: '11px',
        color: 'var(--text-muted)',
        textTransform: 'uppercase',
        letterSpacing: '0.08em',
        marginBottom: '12px',
      }}
    >
      {children}
    </div>
  )
}

export default function AboutPage() {
  return (
    <div style={{ padding: '40px 32px', maxWidth: '560px' }}>

      <p
        style={{
          fontSize: '14px',
          color: 'var(--text-secondary)',
          lineHeight: '1.75',
          marginBottom: '24px',
        }}
      >
        Design engineer based in Lagos, Nigeria.
      </p>

      <p
        style={{
          fontSize: '14px',
          color: 'var(--text-secondary)',
          lineHeight: '1.75',
          marginBottom: '24px',
        }}
      >
        I built Precision — a dermatology startup — from zero with no
        playbook and limited resources. I learned quickly that having the
        idea isn&apos;t enough. What actually moves the needle is making the
        product look and work so well that it attracts the right people:
        dermatologists, accelerators, investors.
      </p>

      <p
        style={{
          fontSize: '14px',
          color: 'var(--text-secondary)',
          lineHeight: '1.75',
          marginBottom: '24px',
        }}
      >
        Clarity of vision and quality of execution are compounding assets.
        A product that looks considered signals seriousness. It opens doors
        that a deck alone won&apos;t.
      </p>

      <p
        style={{
          fontSize: '14px',
          color: 'var(--text-secondary)',
          lineHeight: '1.75',
          marginBottom: '48px',
        }}
      >
        Most founders I work with have everything — the idea, the name, the
        market, the vision. What&apos;s missing is someone who can make it look
        and work like the thing they see in their head. That&apos;s the gap I close.
      </p>

      <p
        style={{
          fontSize: '14px',
          color: 'var(--text-secondary)',
          lineHeight: '1.75',
          marginBottom: '48px',
        }}
      >
        This is what I&apos;ve built Clarit Studio around.
      </p>

      <div style={{ marginBottom: '48px' }}>
        <SectionHeading>Recognition</SectionHeading>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {[
            'Moonshot by Techcabal',
            'Brave Fellowship',
            'OFO Founder Fellowship',
            'Nithub Accelerator',
          ].map((org) => (
            <div
              key={org}
              style={{ fontSize: '13px', color: 'var(--text-secondary)' }}
            >
              {org}
            </div>
          ))}
        </div>
      </div>

      <div style={{ marginBottom: '48px' }}>
        <SectionHeading>Speaking &amp; Sessions</SectionHeading>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {speakingSessions.map((session) => (
            <div
              key={`${session.title}-${session.date}`}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                gap: '16px',
                fontSize: '13px',
                color: 'var(--text-secondary)',
              }}
            >
              {session.href ? (
                <a
                  href={session.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {session.title} ↗
                </a>
              ) : (
                <span>{session.title}</span>
              )}
              <span style={{ color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                {session.date}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ marginBottom: '48px' }}>
        <SectionHeading>Social Media Spotlight</SectionHeading>
        <p
          style={{
            fontSize: '13px',
            color: 'var(--text-secondary)',
            lineHeight: '1.75',
            marginBottom: '12px',
          }}
        >
          Take a peek at what I&apos;ve been up to on social.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {spotlights.map((spotlight) => (
            <a
              key={spotlight.label}
              href={spotlight.href}
              target="_blank"
              rel="noopener noreferrer"
              style={{ fontSize: '13px', color: 'var(--text-secondary)' }}
            >
              {spotlight.label}
            </a>
          ))}
        </div>
      </div>

      <div>
        <SectionHeading>Contact</SectionHeading>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <a
            href="mailto:eniolaalex12@gmail.com"
            style={{ fontSize: '13px', color: 'var(--text-secondary)' }}
          >
            eniolaalex12@gmail.com
          </a>
          <a
            href="https://linkedin.com/in/eniolaalex"
            target="_blank"
            rel="noopener noreferrer"
            style={{ fontSize: '13px', color: 'var(--text-secondary)' }}
          >
            LinkedIn ↗
          </a>
        </div>
      </div>

    </div>
  )
}
