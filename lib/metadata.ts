import type { Metadata } from 'next'
import { site, worldUrl } from './site'
import type { World } from './site'

/** Metadata for a world that is a single page. Its share image comes from opengraph-image.tsx. */
export function worldMetadata(world: World['key'], title: string, description: string): Metadata {
  return {
    title,
    description,
    metadataBase: new URL(worldUrl(world)),
    alternates: { canonical: '/' },
    openGraph: { title, description, url: worldUrl(world), siteName: site.name, locale: 'en_US', type: 'website' },
    twitter: { card: 'summary_large_image', title, description },
  }
}

/** "Vision." + "starting with " + "focus" as one sentence: "Vision, starting with focus." */
export function visionSentence(vision: string, branch: { lead: string; focus: string }) {
  return `${vision.replace(/\.$/, '')}, ${branch.lead}${branch.focus}.`
}
