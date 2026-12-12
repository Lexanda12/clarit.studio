import { home, homeStatus } from '@/lib/home'
import { site } from '@/lib/site'
import { ogSize, shareImage } from '@/lib/og'

export const alt = `${site.name}. ${home.headline}`
export const size = ogSize
export const contentType = 'image/png'

export default function OpengraphImage() {
  return shareImage({
    world: 'home',
    status: site.available ? homeStatus : null,
    headline: home.headline,
    // The intro's first sentence.
    line: home.intro.slice(0, home.intro.indexOf('.') + 1),
  })
}
