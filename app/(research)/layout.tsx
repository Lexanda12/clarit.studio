import type { Metadata } from 'next'
import '../globals.css'
import ShellClient from '@/components/layout/ShellClient'
import ThemeProvider from '@/components/layout/ThemeProvider'
import { worldUrl } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Research · Eniola Alex',
  metadataBase: new URL(worldUrl('research')),
  alternates: { canonical: '/' },
}

export default function ResearchLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="site-body">
        <ThemeProvider>
          <ShellClient world="research" />
          <main className="site-main">
            {children}
          </main>
        </ThemeProvider>
      </body>
    </html>
  )
}
