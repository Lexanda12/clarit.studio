import type { MetadataRoute } from 'next'
import { site, worldUrl } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...site.worlds.map((w) => ({ url: worldUrl(w.key) })),
    { url: `${worldUrl('design')}/about` },
  ]
}
