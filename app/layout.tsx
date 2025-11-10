import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'WhisperNinja - AI voice-to-text tool',
  description: 'Dictation app. Speak and your voice will be dictated on any app.',
  keywords: 'app, software, license, purchase',
  openGraph: {
    title: 'WhisperNinja',
    description: 'Dictation app. Speak and your voice will be dictated on any app.',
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

