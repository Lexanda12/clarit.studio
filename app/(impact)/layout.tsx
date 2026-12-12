import '../globals.css'
import ShellClient from '@/components/layout/ShellClient'
import ThemeProvider from '@/components/layout/ThemeProvider'
import { impact } from '@/lib/impact'
import { visionSentence, worldMetadata } from '@/lib/metadata'

export const metadata = worldMetadata('impact', 'Impact · Eniola Alex', visionSentence(impact.vision, impact.branch))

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
