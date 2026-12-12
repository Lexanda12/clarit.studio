import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { isLiveHost, ROOT_DOMAIN, site } from '@/lib/site'
import type { World } from '@/lib/site'

const design = site.worlds.find((w) => w.key === 'design')

/** The world a path belongs to, and where it sits on that world's host. */
function ownerOf(pathname: string): { world: World; path: string } | null {
  if (design && /^\/(about|writing)(\/|$)/.test(pathname)) return { world: design, path: pathname }
  const world = site.worlds.find((w) => w.path !== '/' && w.path === pathname)
  return world ? { world, path: '/' } : null
}

// On eniolaalex.com each world is served at "/" of its own host.
// localhost and vercel.app are left alone and use the plain paths.
export function proxy(request: NextRequest) {
  const hostname = (request.headers.get('host') ?? '').toLowerCase().replace(/:\d+$/, '')
  if (!isLiveHost(hostname)) return NextResponse.next()

  // www is the home page too. It isn't redirected here, so it can't fight a redirect set in Vercel.
  const host = hostname === `www.${ROOT_DOMAIN}` ? ROOT_DOMAIN : hostname
  const { pathname, search } = request.nextUrl
  const current = site.worlds.find((w) => w.host === host)
  const owner = ownerOf(pathname)

  if (owner && (owner.world !== current || owner.path !== pathname)) {
    return NextResponse.redirect(`https://${owner.world.host}${owner.path}${search}`, 308)
  }
  if (current && pathname === '/' && current.path !== '/') {
    return NextResponse.rewrite(new URL(`${current.path}${search}`, request.url))
  }
  return NextResponse.next()
}

export const config = {
  // Skips Next internals, the API, Sanity Studio, every share image (/research/opengraph-image) and any file with an extension
  // (favicon.ico, robots.txt, sitemap.xml, images).
  matcher: ['/((?!_next|_vercel|api|studio|.*opengraph-image|.*\\..*).*)'],
}
