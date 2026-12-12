import type { Metadata } from 'next'
import '../globals.css'
import ShellClient from '@/components/layout/ShellClient'
import ThemeProvider from '@/components/layout/ThemeProvider'
import { worldUrl } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Impact · Eniola Alex',
  metadataBase: new URL(worldUrl('impact')),
  alternates: { canonical: '/' },
}

export default function ImpactLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="site-body">
        <ThemeProvider>
          <ShellClient world="impact" />
          <main className="site-main">
            {children}
          </main>
        </ThemeProvider>
      </body>
    </html>
  )
}
