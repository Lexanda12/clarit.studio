export interface World {
  key: 'home' | 'design' | 'research' | 'impact'
  label: string
  href: string | null
  soon?: boolean
}

const worlds: World[] = [
  { key: 'home', label: '~/home', href: null, soon: true },
  { key: 'design', label: '~/design', href: '/' },
  { key: 'research', label: '~/research', href: '/research' },
  { key: 'impact', label: '~/impact', href: null, soon: true },
]

export const site = {
  name: 'Eniola Alex',
  role: 'Design Engineer',
  email: 'eniolaalex12@gmail.com',
  available: true,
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
