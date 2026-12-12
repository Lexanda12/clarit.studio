import type { Metadata } from 'next'
import '../globals.css'
import ShellClient from '@/components/layout/ShellClient'
import ThemeProvider from '@/components/layout/ThemeProvider'
import { worldUrl } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Eniola Alex',
  metadataBase: new URL(worldUrl('home')),
  alternates: { canonical: '/' },
}

export default function HomeLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="site-body">
        <ThemeProvider>
          <ShellClient world="home" />
          <main className="site-main">
            {children}
          </main>
        </ThemeProvider>
      </body>
    </html>
  )
}
