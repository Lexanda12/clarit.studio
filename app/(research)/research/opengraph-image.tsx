import { research } from '@/lib/research'
import { site } from '@/lib/site'
import { ogSize, shareImage } from '@/lib/og'

export const alt = `${site.name}. ${research.vision}`
export const size = ogSize
export const contentType = 'image/png'

export default function OpengraphImage() {
  return shareImage({
    world: 'research',
    status: research.status,
    headline: research.vision,
    line: `↳ ${research.branch.now.lead}${research.branch.now.focus}`,
  })
}
