import { site } from '@/lib/site'

export default function StatusBadge() {
  if (!site.available) return null
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: 'var(--text-secondary)' }}>
      <span
        aria-hidden="true"
        style={{
          width: '6px',
          height: '6px',
          borderRadius: '50%',
          backgroundColor: 'var(--status)',
          boxShadow: '0 0 0 3px color-mix(in srgb, var(--status) 20%, transparent)',
        }}
      />
      Available for work
    </div>
  )
}
