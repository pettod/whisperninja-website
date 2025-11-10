import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'WhisperNinja - AI voice-to-text tool',
  description: 'Write 4x faster, without a keyboard. AI powered voice-to-text in any app. 100% private, 100 languages.',
  keywords: 'app, software, voice-to-text, dictation, transcription, speech-to-text, AI, privacy, language, productivity',
  openGraph: {
    title: 'WhisperNinja',
    description: 'Write 4x faster, without a keyboard. AI powered voice-to-text in any app. 100% private, 100 languages.',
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
      <head>
        <meta
          name="description"
          content="Write 4x faster, without a keyboard. AI powered voice-to-text in any app. 100% private, 100 languages."
        />
        <link rel="canonical" href="https://whisperninja.app/" />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  )
}

