import type { Metadata } from 'next'
import './globals.css'
import { Providers } from './providers'

export const metadata: Metadata = {
  title: 'FlowAI Journal - Trading Journal',
  description: 'Track and analyze your trading performance with FlowAI',
  icons: {
    icon: '/favicon.ico',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-primary-50 text-primary-900">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}
