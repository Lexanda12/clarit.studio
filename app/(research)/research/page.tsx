import Desk from '@/components/research/Desk'
import { research } from '@/lib/research'

export default function ResearchPage() {
  return (
    <div style={{ padding: '48px 32px', maxWidth: '720px' }}>
      <h1 style={{ fontSize: '20px', lineHeight: 1.5, fontWeight: 400, color: 'var(--text-primary)', margin: '0 0 40px' }}>
        {research.mission}
      </h1>
      <Desk />
    </div>
  )
}
