'use client'

import { useSyncExternalStore } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { isLiveHost, worldHref } from '@/lib/site'
import type { World } from '@/lib/site'

const noSubscription = () => () => {}

// The same static HTML is served on every host, so it is built with the live links
// and the browser switches to relative ones on localhost and vercel.app.
function useIsLive() {
  return useSyncExternalStore(
    noSubscription,
    () => isLiveHost(window.location.hostname),
    () => process.env.NODE_ENV === 'production',
  )
}

interface WorldLinkProps {
  world: World['key']
  className?: string
  style?: CSSProperties
  children: ReactNode
}

/** A plain link, because each world has its own root layout and subdomain. */
export default function WorldLink({ world, className, style, children }: WorldLinkProps) {
  return <a href={worldHref(world, useIsLive())} className={className} style={style}>{children}</a>
}
