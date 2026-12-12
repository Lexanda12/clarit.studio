import '../globals.css'
import ShellClient from '@/components/layout/ShellClient'
import ThemeProvider from '@/components/layout/ThemeProvider'
import { visionSentence, worldMetadata } from '@/lib/metadata'
import { research } from '@/lib/research'

export const metadata = worldMetadata('research', 'Research · Eniola Alex', visionSentence(research.vision, research.branch.now))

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
