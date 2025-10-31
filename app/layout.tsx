import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'WhisperNinja - Your App Tagline',
  description: 'Description of your app that appears in search results and social sharing',
  keywords: 'app, software, license, purchase',
  openGraph: {
    title: 'WhisperNinja - Your App Tagline',
    description: 'Description of your app',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}

