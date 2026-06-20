import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Library Stack Skeleton',
  description: 'Full stack Next.js & Spring Boot skeleton project',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <header>
          <div className="logo">
            <span className="logo-icon" />
            Library Stack
          </div>
          <div className="tech-tags">
            <span className="tech-tag">Spring Boot 3</span>
            <span className="tech-tag">Next.js 14</span>
            <span className="tech-tag">Docker</span>
          </div>
        </header>
        {children}
        <footer>
          <p>© {new Date().getFullYear()} Library Stack Skeleton. Open source template.</p>
        </footer>
      </body>
    </html>
  )
}
