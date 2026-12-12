import { doors } from '@/lib/home'
import { site } from '@/lib/site'
import { ogSize, shareImage } from '@/lib/og'

const line = doors.find((d) => d.world === 'design')?.line ?? site.role

export const alt = `${site.name}, ${line}`
export const size = ogSize
export const contentType = 'image/png'

export default function OpengraphImage() {
  return shareImage({
    world: 'design',
    status: site.available ? site.status : null,
    headline: site.name,
    line,
  })
}
