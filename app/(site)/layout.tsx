import type { Metadata } from 'next'
import '../globals.css'
import ShellClient from '@/components/layout/ShellClient'
import ThemeProvider from '@/components/layout/ThemeProvider'

export const metadata: Metadata = {
  title: 'Eniola Alex — Design Engineer',
  description: 'Design engineer. I build products that look considered and ship complete.',
  metadataBase: new URL('https://clarit.studio'),
  openGraph: {
    title: 'Eniola Alex — Design Engineer',
    description: 'Design engineer. I build products that look considered and ship complete.',
    url: 'https://clarit.studio',
    siteName: 'Clarit Studio',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Eniola Alex — Design Engineer',
    description: 'Design engineer. I build products that look considered and ship complete.',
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
