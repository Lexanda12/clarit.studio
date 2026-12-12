import { impact } from '@/lib/impact'
import { site } from '@/lib/site'
import { ogSize, shareImage } from '@/lib/og'

export const alt = `${site.name}. ${impact.vision}`
export const size = ogSize
export const contentType = 'image/png'

export default function OpengraphImage() {
  return shareImage({
    world: 'impact',
    status: impact.status,
    headline: impact.vision,
    line: `↳ ${impact.branch.lead}${impact.branch.focus}`,
  })
}
