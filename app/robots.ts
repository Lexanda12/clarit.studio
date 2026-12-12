import type { MetadataRoute } from 'next'
import { worldUrl } from '@/lib/site'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${worldUrl('home')}/sitemap.xml`,
  }
}
