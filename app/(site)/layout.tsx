import type { Metadata } from 'next'
import '../globals.css'
import ShellClient from '@/components/layout/ShellClient'
import ThemeProvider from '@/components/layout/ThemeProvider'
import { worldUrl } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Eniola Alex — Design Engineer',
  description: 'Design engineer in Lagos. From Figma to production. Six years designing and building products in fintech, edtech, healthtech and SaaS.',
  metadataBase: new URL(worldUrl('design')),
  // Relative to the current page, so /about gets its own canonical URL.
  alternates: { canonical: './' },
  openGraph: {
    title: 'Eniola Alex — Design Engineer',
    description: 'Design engineer in Lagos. From Figma to production.',
    url: worldUrl('design'),
    siteName: 'Eniola Alex',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Eniola Alex — Design Engineer',
    description: 'Design engineer in Lagos. From Figma to production.',
  },
}

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="site-body">
        <ThemeProvider>
          <ShellClient />
          <main className="site-main">
            {children}
          </main>
        </ThemeProvider>
      </body>
    </html>
  )
}
