import Vision from '@/components/desk/Vision'
import ResearchDesk from '@/components/research/ResearchDesk'
import { research } from '@/lib/research'

export default function ResearchPage() {
  const { now, next, later } = research.branch

  return (
    <div style={{ padding: '48px 32px', maxWidth: '720px' }}>
      <Vision
        vision={research.vision}
        branch={{ ...now, status: 'now' }}
        lines={[`${next} · next`, `${later} · later`]}
      />
      <ResearchDesk />
    </div>
  )
}
