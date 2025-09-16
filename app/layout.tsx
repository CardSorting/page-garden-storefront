import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Providers } from './providers'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'DreamBeesApps - Discover Amazing Applications',
  description: 'Discover, explore, and share amazing applications with the DreamBeesApps community.',
  keywords: ['apps', 'applications', 'discover', 'community', 'reviews'],
  authors: [{ name: 'DreamBeesApps Team' }],
  creator: 'DreamBeesApps',
  openGraph: {
    title: 'DreamBeesApps - Discover Amazing Applications',
    description: 'Discover, explore, and share amazing applications with the DreamBeesApps community.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DreamBeesApps - Discover Amazing Applications',
    description: 'Discover, explore, and share amazing applications with the DreamBeesApps community.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}
