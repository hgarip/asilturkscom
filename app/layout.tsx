
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { LanguageProvider } from '@/lib/language-context'

const inter = Inter({ subsets: ['latin'] })

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: 'AslanTurks - Technical Analysis & Strategy Development Specialist',
  description: 'Professional technical analysis consulting for investors and corporate clients. Expert guidance in Forex, cryptocurrency, and stock markets.',
  metadataBase: new URL(process.env.NEXTAUTH_URL || 'http://localhost:3000'),
  icons: {
    icon: '/favicon.svg',
  },
  openGraph: {
    title: 'AslanTurks - Technical Analysis & Strategy Development Specialist',
    description: 'Professional technical analysis consulting for investors and corporate clients. Expert guidance in Forex, cryptocurrency, and stock markets.',
    images: ['/og-image.png'],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AslanTurks - Technical Analysis & Strategy Development Specialist',
    description: 'Professional technical analysis consulting for investors and corporate clients. Expert guidance in Forex, cryptocurrency, and stock markets.',
    images: ['/og-image.png'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className} suppressHydrationWarning>
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  )
}
