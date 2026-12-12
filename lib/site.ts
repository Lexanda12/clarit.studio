export const ROOT_DOMAIN = 'eniolaalex.com'

export interface World {
  key: 'home' | 'design' | 'research' | 'impact'
  label: string
  /** Path on localhost and vercel.app. */
  path: string
  /** Address on the live domain, where the world sits at "/". */
  host: string
  soon?: boolean
}

// Only worldHref() and worldUrl() below, and proxy.ts, should read path or host.
const worlds: World[] = [
  { key: 'home', label: '~/home', path: '/home', host: ROOT_DOMAIN },
  { key: 'design', label: '~/design', path: '/', host: `design.${ROOT_DOMAIN}` },
  { key: 'research', label: '~/research', path: '/research', host: `research.${ROOT_DOMAIN}` },
  { key: 'impact', label: '~/impact', path: '/impact', host: `impact.${ROOT_DOMAIN}` },
]

export const site = {
  name: 'Eniola Alex',
  role: 'Design Engineer',
  email: 'eniolaalex12@gmail.com',
  available: true,
  status: 'Available for work',
  city: 'Lagos',
  timeZone: 'Africa/Lagos',
  links: {
    github: 'https://github.com/Lexanda12',
    linkedin: 'https://linkedin.com/in/eniolaalex',
    x: 'https://x.com/alex_eniola4',
    instagram: 'https://instagram.com/eniola_alex4',
    medium: 'https://alex-eniola4.medium.com',
  },
  worlds,
  tools: ['Figma', 'Framer', 'Webflow', 'Cursor', 'Antigravity', 'Claude', 'GitHub', 'Vercel', 'Supabase', 'Sanity', 'Notion', 'Spline', 'Blender', 'Unity'],
}

export function getWorld(key: World['key']): World {
  const world = worlds.find((w) => w.key === key)
  if (!world) throw new Error(`Unknown world: ${key}`)
  return world
}

/** True on eniolaalex.com and its subdomains. False on localhost and vercel.app. */
export function isLiveHost(hostname: string) {
  return hostname === ROOT_DOMAIN || hostname.endsWith(`.${ROOT_DOMAIN}`)
}

/** Full address of a world on the live domain. */
export function worldUrl(key: World['key']) {
  return `https://${getWorld(key).host}`
}

/** Link to a world: its full address on the live domain, a relative path elsewhere. */
export function worldHref(key: World['key'], live: boolean) {
  return live ? worldUrl(key) : getWorld(key).path
}
