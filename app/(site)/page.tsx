import { site } from '@/lib/site'
import { projects } from '@/lib/projects'
import ProjectEntry from '@/components/work/ProjectEntry'
import ContributionsGraph from '@/components/work/ContributionsGraph'

const label = {
  fontFamily: 'var(--font-mono)',
  fontSize: '11px',
  color: 'var(--text-muted)',
  textTransform: 'uppercase' as const,
  letterSpacing: '0.08em',
  marginBottom: '12px',
}

export default function Home() {
  return (
    <div style={{ padding: '48px 32px', maxWidth: '720px' }}>
      <p style={{ fontSize: '20px', lineHeight: 1.5, fontWeight: 400, color: 'var(--text-secondary)', margin: '0 0 56px' }}>
        <span style={{ color: 'var(--text-primary)' }}>Design engineer.</span> From Figma to production.
        Six years designing and building products in fintech, edtech, healthtech and SaaS.
      </p>

      <div style={label}>Selected work</div>
      <div style={{ borderTop: '1px solid var(--border)' }}>
        {projects.map((p, i) => (
          <ProjectEntry key={p.slug} project={p} index={i + 1} />
        ))}
      </div>

      <ContributionsGraph login="Lexanda12" />

      <div style={{ marginTop: '56px' }}>
        <div style={label}>Find me on</div>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <a className="pill" href={site.links.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          <a className="pill" href={site.links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          <a className="pill" href={site.links.x} target="_blank" rel="noopener noreferrer">X ↗</a>
          <a className="pill" href={site.links.instagram} target="_blank" rel="noopener noreferrer">Instagram ↗</a>
        </div>
      </div>

      <div style={{ marginTop: '40px' }}>
        <div style={label}>Tools I use</div>
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {site.tools.map((t) => (
            <span
              key={t}
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '11px',
                color: 'var(--text-secondary)',
                background: 'var(--bg-hover)',
                border: '1px solid var(--border)',
                borderRadius: '4px',
                padding: '3px 8px',
              }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
